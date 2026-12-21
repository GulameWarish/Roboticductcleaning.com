import React, { useState, useEffect } from 'react';
import {
  X,
  Lock,
  Unlock,
  KeyRound,
  Upload,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Trash2,
  PlusCircle,
  Eye,
  EyeOff,
  Building,
  MapPin,
  Wrench,
  Award,
  DollarSign,
  TrendingUp,
  TrendingDown,
  FileText,
  Edit3,
  ShieldCheck,
  Calendar,
  Layers,
  FileCheck,
  Download,
  Percent,
} from 'lucide-react';
import { printProjectReport } from '../../utils/generateProjectReport';

const AddProjectModal = ({
  isOpen,
  onClose,
  onProjectAdded,
  customProjects = [],
  onDeleteProject,
}) => {
  // Authentication State
  const [adminEmail, setAdminEmail] = useState(
    localStorage.getItem('rdc_admin_email') || 'admin@shuklaenterprises.in'
  );
  const [adminPassword, setAdminPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Tabs: 'upload' (Add/Edit) | 'vault' (All projects & P&L) | 'security' (Password & Credentials)
  const [activeTab, setActiveTab] = useState('upload');

  // Edit Mode tracking
  const [editingProjectId, setEditingProjectId] = useState(null);

  // Form Fields
  const [formData, setFormData] = useState({
    name: '',
    shortName: '',
    clientName: '',
    location: '',
    category: 'Hotels & Luxury Resorts',
    serviceType: 'Commercial Kitchen Exhaust Cleaning',
    keyResult: '100% grease removed to bare metal; certified zero fire hazard.',
    scope: 'Comprehensive on-site chemical degreasing and robotic duct inspection.',
    completionDate: new Date().toISOString().split('T')[0],
    contractValue: '',
    executionCost: '',
  });

  const [beforeFile, setBeforeFile] = useState(null);
  const [beforePreview, setBeforePreview] = useState('');
  const [afterFile, setAfterFile] = useState(null);
  const [afterPreview, setAfterPreview] = useState('');
  const [certFile, setCertFile] = useState(null);
  const [certPreview, setCertPreview] = useState('');
  const [certFileName, setCertFileName] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  // Change Credentials State
  const [credOldPassword, setCredOldPassword] = useState('');
  const [credNewEmail, setCredNewEmail] = useState('');
  const [credNewPassword, setCredNewPassword] = useState('');
  const [credConfirmPassword, setCredConfirmPassword] = useState('');
  const [credMsg, setCredMsg] = useState({ type: '', text: '' });
  const [credLoading, setCredLoading] = useState(false);

  // Get current stored master password (default: rdc2026)
  const getStoredPassword = () => {
    return localStorage.getItem('rdc_admin_password') || 'rdc2026';
  };

  const getStoredEmail = () => {
    return localStorage.getItem('rdc_admin_email') || 'admin@shuklaenterprises.in';
  };

  useEffect(() => {
    if (isOpen) {
      const sessionAuth = sessionStorage.getItem('rdc_session_authenticated');
      if (sessionAuth === 'true') {
        setIsAuthenticated(true);
      }
    } else {
      setAuthError('');
      setFormError('');
      setFormSuccess(false);
      setCredMsg({ type: '', text: '' });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Real-time calculation of Profit and Margin
  const cVal = parseFloat(formData.contractValue) || 0;
  const eCost = parseFloat(formData.executionCost) || 0;
  const liveNetProfit = cVal - eCost;
  const liveProfitMargin = cVal > 0 ? ((liveNetProfit / cVal) * 100).toFixed(1) : 0;

  // Aggregate KPI Calculations
  const totalCompletedCount = 1500 + customProjects.length;
  const totalContractBilling = customProjects.reduce(
    (sum, p) => sum + (parseFloat(p.contractValue) || 0),
    0
  );
  const totalExecutionExpenses = customProjects.reduce(
    (sum, p) => sum + (parseFloat(p.executionCost) || 0),
    0
  );
  const totalNetProfit = totalContractBilling - totalExecutionExpenses;

  // Handle Login & Verification
  const handleVerifyLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);

    const savedPass = getStoredPassword();
    const savedEmail = getStoredEmail().toLowerCase().trim();
    const enteredEmail = adminEmail.toLowerCase().trim();

    // Direct check with local stored credentials
    if (adminPassword === savedPass) {
      setIsAuthenticated(true);
      sessionStorage.setItem('rdc_session_authenticated', 'true');
      localStorage.setItem('rdc_admin_email', enteredEmail || savedEmail);
      setAuthLoading(false);
      return;
    }

    // Server verification via BigRock PHP API
    try {
      const res = await fetch('/api/projects.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'verify',
          email: enteredEmail,
          password: adminPassword,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setIsAuthenticated(true);
        sessionStorage.setItem('rdc_session_authenticated', 'true');
        localStorage.setItem('rdc_admin_password', adminPassword);
        if (enteredEmail) localStorage.setItem('rdc_admin_email', enteredEmail);
        setAuthLoading(false);
        return;
      }
    } catch (_) {}

    setAuthLoading(false);
    setAuthError('Invalid Admin Email or Password. Default Password is: rdc2026');
  };

  // Canvas Image Compression to guarantee zero crash and fast local preview
  const compressImage = (file, maxWidth = 1200, quality = 0.75) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL('image/jpeg', quality));
          } else {
            resolve(event.target.result);
          }
        };
        img.onerror = () => resolve(event.target.result);
      };
      reader.onerror = () => resolve('');
    });
  };

  const handleBeforeChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setBeforeFile(file);
      const b64 = await compressImage(file, 1200, 0.75);
      setBeforePreview(b64);
    }
  };

  const handleAfterChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setAfterFile(file);
      const b64 = await compressImage(file, 1200, 0.75);
      setAfterPreview(b64);
    }
  };

  const handleCertificateChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCertFile(file);
      setCertFileName(file.name);
      if (file.type.startsWith('image/')) {
        compressImage(file, 1200, 0.8).then(setCertPreview);
      } else {
        const reader = new FileReader();
        reader.onload = (event) => setCertPreview(event.target.result);
        reader.readAsDataURL(file);
      }
    }
  };

  // Populate form for Editing
  const handleStartEdit = (proj) => {
    setEditingProjectId(proj.id);
    setFormData({
      name: proj.name || '',
      shortName: proj.shortName || proj.name || '',
      clientName: proj.clientName || proj.name || '',
      location: proj.location || '',
      category: proj.category || 'Hotels & Luxury Resorts',
      serviceType: proj.serviceType || 'Commercial Kitchen Exhaust Cleaning',
      keyResult: proj.keyResult || '',
      scope: proj.scope || '',
      completionDate: proj.completionDate || new Date().toISOString().split('T')[0],
      contractValue: proj.contractValue !== undefined ? String(proj.contractValue) : '',
      executionCost: proj.executionCost !== undefined ? String(proj.executionCost) : '',
    });
    setBeforePreview(proj.beforeImage || '');
    setAfterPreview(proj.afterImage || '');
    setCertPreview(proj.certificateUrl || '');
    setCertFileName(proj.certificateUrl ? 'Existing Certificate Attached' : '');
    setActiveTab('upload');
  };

  const handleCancelEdit = () => {
    setEditingProjectId(null);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      shortName: '',
      clientName: '',
      location: '',
      category: 'Hotels & Luxury Resorts',
      serviceType: 'Commercial Kitchen Exhaust Cleaning',
      keyResult: '100% grease removed to bare metal; certified zero fire hazard.',
      scope: 'Comprehensive on-site chemical degreasing and robotic duct inspection.',
      completionDate: new Date().toISOString().split('T')[0],
      contractValue: '',
      executionCost: '',
    });
    setBeforeFile(null);
    setBeforePreview('');
    setAfterFile(null);
    setAfterPreview('');
    setCertFile(null);
    setCertPreview('');
    setCertFileName('');
    setEditingProjectId(null);
  };

  // Submit Add or Update Project
  const handleSaveProject = async (e) => {
    e.preventDefault();
    if (!beforePreview || !afterPreview) {
      setFormError('Please select both Before and After project verification images.');
      return;
    }

    setSubmitting(true);
    setFormError('');

    const projectId = editingProjectId || 'proj_' + Date.now();
    const contractValNum = parseFloat(formData.contractValue) || 0;
    const executionCostNum = parseFloat(formData.executionCost) || 0;
    const netProf = contractValNum - executionCostNum;
    const margin = contractValNum > 0 ? parseFloat(((netProf / contractValNum) * 100).toFixed(1)) : 0;

    const projectPayload = {
      id: projectId,
      name: formData.name,
      shortName: formData.shortName || formData.name,
      clientName: formData.clientName || formData.name,
      location: formData.location || 'Pan-India',
      category: formData.category,
      serviceType: formData.serviceType,
      keyResult: formData.keyResult,
      scope: formData.scope,
      completionDate: formData.completionDate,
      contractValue: contractValNum,
      executionCost: executionCostNum,
      netProfit: netProf,
      profitMargin: margin,
      beforeImage: beforePreview,
      afterImage: afterPreview,
      overviewImage: afterPreview,
      certificateUrl: certPreview,
      updatedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };

    // Try synchronizing with BigRock PHP API
    try {
      const postForm = new FormData();
      postForm.append('action', editingProjectId ? 'update_project' : 'add_project');
      postForm.append('email', getStoredEmail());
      postForm.append('password', getStoredPassword());
      postForm.append('id', projectId);
      postForm.append('name', formData.name);
      postForm.append('shortName', formData.shortName || formData.name);
      postForm.append('clientName', formData.clientName || formData.name);
      postForm.append('location', formData.location);
      postForm.append('category', formData.category);
      postForm.append('serviceType', formData.serviceType);
      postForm.append('keyResult', formData.keyResult);
      postForm.append('scope', formData.scope);
      postForm.append('completionDate', formData.completionDate);
      postForm.append('contractValue', contractValNum);
      postForm.append('executionCost', executionCostNum);

      if (beforeFile) postForm.append('beforeImage', beforeFile);
      if (afterFile) postForm.append('afterImage', afterFile);
      if (certFile) postForm.append('certificateFile', certFile);

      postForm.append('beforeImageBase64', beforePreview);
      postForm.append('afterImageBase64', afterPreview);
      if (certPreview) postForm.append('certificateBase64', certPreview);

      const res = await fetch('/api/projects.php', {
        method: 'POST',
        body: postForm,
      });
      const data = await res.json();
      if (data.success && data.project) {
        if (data.project.beforeImage) projectPayload.beforeImage = data.project.beforeImage;
        if (data.project.afterImage) projectPayload.afterImage = data.project.afterImage;
        if (data.project.certificateUrl) projectPayload.certificateUrl = data.project.certificateUrl;
      }
    } catch (err) {
      console.log('Server sync bypassed, persisting to local store:', err);
    }

    // Save to persistent browser storage
    try {
      const currentList = JSON.parse(localStorage.getItem('rdc_custom_projects') || '[]');
      let updatedList = [];
      const index = currentList.findIndex((p) => p.id === projectId);
      if (index >= 0) {
        updatedList = [...currentList];
        updatedList[index] = { ...updatedList[index], ...projectPayload };
      } else {
        updatedList = [projectPayload, ...currentList.slice(0, 15)];
      }
      localStorage.setItem('rdc_custom_projects', JSON.stringify(updatedList));
    } catch (storageErr) {
      console.warn('Storage quota safeguard triggered:', storageErr);
    }

    if (onProjectAdded) {
      onProjectAdded(projectPayload);
    }

    setSubmitting(false);
    setFormSuccess(true);
    resetForm();
  };

  // Change Admin Credentials (with old password check)
  const handleChangeCredentials = async (e) => {
    e.preventDefault();
    setCredMsg({ type: '', text: '' });

    const currentPass = getStoredPassword();
    if (credOldPassword !== currentPass) {
      setCredMsg({ type: 'error', text: 'Old/Current Password is incorrect.' });
      return;
    }

    if (credNewPassword && credNewPassword.length < 4) {
      setCredMsg({ type: 'error', text: 'New password must be at least 4 characters long.' });
      return;
    }

    if (credNewPassword && credNewPassword !== credConfirmPassword) {
      setCredMsg({ type: 'error', text: 'New passwords do not match.' });
      return;
    }

    setCredLoading(true);

    try {
      const res = await fetch('/api/projects.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'change_credentials',
          email: getStoredEmail(),
          password: credOldPassword,
          oldPassword: credOldPassword,
          newPassword: credNewPassword || credOldPassword,
          newEmail: credNewEmail || getStoredEmail(),
        }),
      });
      const data = await res.json();
      if (!data.success) {
        setCredMsg({ type: 'error', text: data.message || 'Failed to update credentials on server.' });
        setCredLoading(false);
        return;
      }
    } catch (_) {}

    // Update local storage
    if (credNewPassword) localStorage.setItem('rdc_admin_password', credNewPassword);
    if (credNewEmail) {
      localStorage.setItem('rdc_admin_email', credNewEmail);
      setAdminEmail(credNewEmail);
    }

    setCredLoading(false);
    setCredMsg({
      type: 'success',
      text: 'Admin credentials updated successfully! Please note your new credentials for future logins.',
    });
    setCredOldPassword('');
    setCredNewPassword('');
    setCredConfirmPassword('');
    setCredNewEmail('');
  };

  const handleLogout = () => {
    sessionStorage.removeItem('rdc_session_authenticated');
    setIsAuthenticated(false);
    setAdminPassword('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden my-4 sm:my-8 flex flex-col max-h-[92vh]">
        {/* Top Header */}
        <div className="bg-slate-900 text-white px-5 sm:px-6 py-4 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-600 flex items-center justify-center text-white shadow-lg shadow-rose-600/30">
              {isAuthenticated ? <ShieldCheck className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded">
                  Executive Suite
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  {isAuthenticated ? 'Authenticated: ' + getStoredEmail() : 'Restricted Access'}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-heading font-black tracking-tight text-white">
                {isAuthenticated ? 'Admin Project, P&L & Certificate Desk' : 'Executive Admin Login Gate'}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-xl bg-slate-800 hover:bg-slate-700 transition"
            title="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
          {!isAuthenticated ? (
            /* ==================================================
               SCREEN 1: EMAIL & PASSWORD LOGIN GATE
               ================================================== */
            <form onSubmit={handleVerifyLogin} className="space-y-5 py-6 max-w-md mx-auto">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto border border-rose-200 shadow-sm">
                  <KeyRound className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-heading font-black text-slate-900">
                  Admin Sign In
                </h4>
                <p className="text-slate-500 text-xs">
                  Enter your Administrator credentials to add completed projects, view financial profit/loss records, and issue customer handover certificates.
                </p>
              </div>

              {authError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3.5 rounded-xl text-xs flex items-center gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Admin Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="admin@shuklaenterprises.in"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm focus:border-rose-600 focus:bg-white focus:outline-none transition font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Admin Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="Enter admin password"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 pr-10 text-sm focus:border-rose-600 focus:bg-white focus:outline-none transition font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1.5">
                    <span>Default master password: <strong className="text-slate-700 font-mono">rdc2026</strong></span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl shadow-lg shadow-rose-600/30 transition flex items-center justify-center gap-2"
              >
                {authLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Verifying Admin Credentials...</span>
                  </>
                ) : (
                  <>
                    <Unlock className="w-4 h-4" />
                    <span>Sign In to Admin Console</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            /* ==================================================
               SCREEN 2: AUTHENTICATED EXECUTIVE ADMIN CONSOLE
               ================================================== */
            <div className="space-y-6">
              {/* Executive Metrics Overview Bar */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between text-slate-400 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider">Completed Projects</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="text-xl sm:text-2xl font-heading font-black text-slate-900">
                    {totalCompletedCount.toLocaleString('en-IN')}+
                  </div>
                  <p className="text-[10px] text-slate-500">1,500 baseline + {customProjects.length} live</p>
                </div>

                <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between text-slate-400 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider">Contract Billing</span>
                    <DollarSign className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="text-xl sm:text-2xl font-heading font-black text-slate-900">
                    ₹{totalContractBilling.toLocaleString('en-IN')}
                  </div>
                  <p className="text-[10px] text-slate-500">Recorded contract revenue</p>
                </div>

                <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between text-slate-400 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider">Execution Cost</span>
                    <Wrench className="w-4 h-4 text-amber-600" />
                  </div>
                  <div className="text-xl sm:text-2xl font-heading font-black text-slate-900">
                    ₹{totalExecutionExpenses.toLocaleString('en-IN')}
                  </div>
                  <p className="text-[10px] text-slate-500">Labor, chemicals & travel</p>
                </div>

                <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between text-slate-400 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider">Net Profit / Margin</span>
                    {totalNetProfit >= 0 ? (
                      <TrendingUp className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-rose-600" />
                    )}
                  </div>
                  <div className={`text-xl sm:text-2xl font-heading font-black ${totalNetProfit >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                    ₹{totalNetProfit.toLocaleString('en-IN')}
                  </div>
                  <p className="text-[10px] text-slate-500">
                    {totalContractBilling > 0
                      ? `${((totalNetProfit / totalContractBilling) * 100).toFixed(1)}% margin`
                      : 'Commercial tracking'}
                  </p>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setActiveTab('upload');
                      setFormSuccess(false);
                    }}
                    className={`text-xs font-bold px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
                      activeTab === 'upload'
                        ? 'bg-rose-600 text-white shadow'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>{editingProjectId ? 'Edit Project' : '+ Add Project'}</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('vault')}
                    className={`text-xs font-bold px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
                      activeTab === 'vault'
                        ? 'bg-rose-600 text-white shadow'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Project Vault & P&L ({customProjects.length})</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('security')}
                    className={`text-xs font-bold px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
                      activeTab === 'security'
                        ? 'bg-rose-600 text-white shadow'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>Security & Credentials</span>
                  </button>
                </div>

                <button
                  onClick={handleLogout}
                  className="text-xs text-rose-600 hover:text-rose-800 font-bold px-3 py-1.5 rounded-lg hover:bg-rose-50 transition flex items-center gap-1"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Lock & Sign Out</span>
                </button>
              </div>

              {/* TAB 1: ADD / EDIT PROJECT */}
              {activeTab === 'upload' && (
                <div>
                  {editingProjectId && (
                    <div className="mb-4 bg-amber-50 border border-amber-200 text-amber-800 p-3 rounded-xl text-xs flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Edit3 className="w-4 h-4 text-amber-600" />
                        <span><strong>Editing Project Mode:</strong> Updating information for project ID: {editingProjectId}</span>
                      </div>
                      <button
                        onClick={handleCancelEdit}
                        className="text-rose-600 hover:underline font-bold text-xs"
                      >
                        Cancel Edit
                      </button>
                    </div>
                  )}

                  {formSuccess ? (
                    <div className="text-center py-10 space-y-4">
                      <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                        <CheckCircle2 className="w-9 h-9" />
                      </div>
                      <h4 className="text-2xl font-heading font-black text-slate-900">
                        Project Successfully Published!
                      </h4>
                      <p className="text-slate-600 text-xs sm:text-sm max-w-lg mx-auto">
                        The project has been registered with Before & After verification photos, Shukla Enterprises clearance certificate, and commercial P&L metrics.
                      </p>
                      <div className="pt-3 flex items-center justify-center gap-3">
                        <button
                          onClick={() => {
                            setFormSuccess(false);
                            setActiveTab('vault');
                          }}
                          className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow transition"
                        >
                          View in Project Vault & P&L
                        </button>
                        <button
                          onClick={() => setFormSuccess(false)}
                          className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow transition"
                        >
                          + Add Another Project
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSaveProject} className="space-y-4">
                      {formError && (
                        <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3 rounded-xl text-xs flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{formError}</span>
                        </div>
                      )}

                      {/* Primary Info */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Project / Site Full Title *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Radisson Blu Resort Hatgad"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs focus:bg-white focus:border-rose-600 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Client Organization / PO Issued By *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Neelkanth Leisure LLP"
                            value={formData.clientName}
                            onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs focus:bg-white focus:border-rose-600 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Short Tab Name *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Radisson Resort"
                            value={formData.shortName}
                            onChange={(e) => setFormData({ ...formData, shortName: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs focus:bg-white focus:border-rose-600 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Facility City & State *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Nashik, Maharashtra"
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs focus:bg-white focus:border-rose-600 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Completion Date *
                          </label>
                          <input
                            type="date"
                            required
                            value={formData.completionDate}
                            onChange={(e) => setFormData({ ...formData, completionDate: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs focus:bg-white focus:border-rose-600 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Industry / Facility Category *
                          </label>
                          <select
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs focus:bg-white focus:border-rose-600 focus:outline-none"
                          >
                            <option>Hotels & Luxury Resorts</option>
                            <option>Hospitals & Healthcare</option>
                            <option>Pharmaceutical Plants</option>
                            <option>Industrial Plants & Factories</option>
                            <option>Commercial Kitchens & Food Chains</option>
                            <option>Government & Defense Establishments</option>
                            <option>Corporate Towers & IT Parks</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Service Executed *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Commercial Kitchen Exhaust Hood & Duct Degreasing"
                            value={formData.serviceType}
                            onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs focus:bg-white focus:border-rose-600 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Key Outcome / Result *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. 100% grease removed; airflow boosted by 35%"
                            value={formData.keyResult}
                            onChange={(e) => setFormData({ ...formData, keyResult: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs focus:bg-white focus:border-rose-600 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Scope of Work & Methodology *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Chemical degreasing, CCTV crawler inspection, HEPA containment"
                            value={formData.scope}
                            onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs focus:bg-white focus:border-rose-600 focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Financial Commercials (Profit & Loss) Box */}
                      <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <DollarSign className="w-4 h-4 text-emerald-600" />
                            <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                              Commercials & Profit / Loss Calculation
                            </h5>
                          </div>
                          <span className="text-[10px] text-slate-500 font-medium">
                            Internal Financial Tracking
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">
                              Contract Billing Value (₹)
                            </label>
                            <input
                              type="number"
                              min="0"
                              placeholder="e.g. 350000"
                              value={formData.contractValue}
                              onChange={(e) => setFormData({ ...formData, contractValue: e.target.value })}
                              className="w-full bg-white border border-slate-300 rounded-xl p-2 text-xs focus:border-rose-600 focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">
                              Execution Expenses (₹)
                            </label>
                            <input
                              type="number"
                              min="0"
                              placeholder="e.g. 180000"
                              value={formData.executionCost}
                              onChange={(e) => setFormData({ ...formData, executionCost: e.target.value })}
                              className="w-full bg-white border border-slate-300 rounded-xl p-2 text-xs focus:border-rose-600 focus:outline-none"
                            />
                          </div>

                          <div className="p-2.5 bg-white rounded-xl border border-slate-200 flex flex-col justify-center">
                            <span className="text-[10px] font-bold text-slate-400 uppercase">
                              Project Net Profit (Margin)
                            </span>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span
                                className={`text-sm font-heading font-black ${
                                  liveNetProfit >= 0 ? 'text-emerald-700' : 'text-rose-700'
                                }`}
                              >
                                {liveNetProfit >= 0 ? '+' : ''}₹{liveNetProfit.toLocaleString('en-IN')}
                              </span>
                              <span
                                className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                  liveNetProfit >= 0
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                    : 'bg-rose-50 text-rose-700 border border-rose-200'
                                }`}
                              >
                                {liveProfitMargin}%
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Photo Uploads: Before & After */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* BEFORE Image */}
                        <div className="border-2 border-dashed border-rose-300 rounded-2xl p-4 text-center bg-rose-50/20">
                          <span className="inline-block text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-rose-600 text-white mb-2">
                            BEFORE Image *
                          </span>
                          {beforePreview ? (
                            <div className="space-y-2">
                              <img
                                src={beforePreview}
                                alt="Before Preview"
                                className="w-full h-32 object-cover rounded-xl border border-slate-300"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  setBeforeFile(null);
                                  setBeforePreview('');
                                }}
                                className="text-[11px] text-rose-600 font-bold hover:underline"
                              >
                                Change Image
                              </button>
                            </div>
                          ) : (
                            <label className="cursor-pointer block py-4">
                              <Upload className="w-7 h-7 text-rose-500 mx-auto mb-1 animate-bounce" />
                              <span className="text-xs font-bold text-slate-800 block">
                                Choose BEFORE Photo
                              </span>
                              <span className="text-[10px] text-slate-500 block">
                                Dirty duct / grease accumulation
                              </span>
                              <input
                                type="file"
                                accept="image/*"
                                required={!editingProjectId}
                                onChange={handleBeforeChange}
                                className="hidden"
                              />
                            </label>
                          )}
                        </div>

                        {/* AFTER Image */}
                        <div className="border-2 border-dashed border-emerald-300 rounded-2xl p-4 text-center bg-emerald-50/20">
                          <span className="inline-block text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-emerald-600 text-white mb-2">
                            AFTER Image *
                          </span>
                          {afterPreview ? (
                            <div className="space-y-2">
                              <img
                                src={afterPreview}
                                alt="After Preview"
                                className="w-full h-32 object-cover rounded-xl border border-slate-300"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  setAfterFile(null);
                                  setAfterPreview('');
                                }}
                                className="text-[11px] text-emerald-600 font-bold hover:underline"
                              >
                                Change Image
                              </button>
                            </div>
                          ) : (
                            <label className="cursor-pointer block py-4">
                              <Upload className="w-7 h-7 text-emerald-500 mx-auto mb-1 animate-bounce" />
                              <span className="text-xs font-bold text-slate-800 block">
                                Choose AFTER Photo
                              </span>
                              <span className="text-[10px] text-slate-500 block">
                                Clean bare metal restored
                              </span>
                              <input
                                type="file"
                                accept="image/*"
                                required={!editingProjectId}
                                onChange={handleAfterChange}
                                className="hidden"
                              />
                            </label>
                          )}
                        </div>
                      </div>

                      {/* Official Shukla Enterprises Certificate Upload */}
                      <div className="border-2 border-dashed border-blue-300 rounded-2xl p-4 bg-blue-50/20">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Award className="w-4 h-4 text-blue-600" />
                            <span className="text-xs font-bold text-slate-900">
                              Shukla Enterprises Clearance / Fire NOC / NABH Certificate
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-500">
                            (Optional PDF or Scan Image)
                          </span>
                        </div>

                        {certPreview ? (
                          <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200">
                            <div className="flex items-center gap-2">
                              <FileCheck className="w-5 h-5 text-emerald-600" />
                              <div>
                                <span className="text-xs font-bold text-slate-900 block">
                                  {certFileName || 'Certificate Attached'}
                                </span>
                                <span className="text-[10px] text-slate-500">
                                  Ready to embed in client Handover PDF
                                </span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setCertFile(null);
                                setCertPreview('');
                                setCertFileName('');
                              }}
                              className="text-rose-600 text-xs font-bold hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                        ) : (
                          <label className="cursor-pointer block py-3 text-center">
                            <Upload className="w-6 h-6 text-blue-500 mx-auto mb-1" />
                            <span className="text-xs font-bold text-slate-800 block">
                              Upload Completion Certificate (PDF / JPG / PNG)
                            </span>
                            <span className="text-[10px] text-slate-500 block">
                              Signed completion certificate from Shukla Enterprises
                            </span>
                            <input
                              type="file"
                              accept="image/*,application/pdf"
                              onChange={handleCertificateChange}
                              className="hidden"
                            />
                          </label>
                        )}
                      </div>

                      {/* Action Button */}
                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={submitting}
                          className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl shadow-lg shadow-rose-600/30 transition flex items-center justify-center gap-2"
                        >
                          {submitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>Saving Project & Updating Records...</span>
                            </>
                          ) : (
                            <>
                              <Upload className="w-4 h-4" />
                              <span>
                                {editingProjectId ? 'Update Project Information' : 'Publish New Project Live'}
                              </span>
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* TAB 2: PROJECT VAULT & P&L TABLE */}
              {activeTab === 'vault' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        Project Repository & Profit / Loss Overview
                      </h4>
                      <p className="text-slate-500 text-xs">
                        Audit completion records, inspect Before/After images, and download official handover PDF reports.
                      </p>
                    </div>
                    <span className="text-xs font-bold bg-slate-100 text-slate-700 px-3 py-1 rounded-full">
                      {customProjects.length} Projects Recorded
                    </span>
                  </div>

                  {customProjects.length === 0 ? (
                    <div className="text-center py-12 text-slate-400 text-xs border border-dashed border-slate-300 rounded-2xl space-y-2">
                      <Layers className="w-8 h-8 mx-auto text-slate-300" />
                      <p>No custom projects added yet.</p>
                      <button
                        onClick={() => setActiveTab('upload')}
                        className="text-rose-600 font-bold hover:underline"
                      >
                        + Add your first completed project
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {customProjects.map((p) => {
                        const cVal = parseFloat(p.contractValue) || 0;
                        const eCost = parseFloat(p.executionCost) || 0;
                        const profit = cVal - eCost;
                        const margin = cVal > 0 ? ((profit / cVal) * 100).toFixed(1) : 0;

                        return (
                          <div
                            key={p.id}
                            className="p-4 bg-slate-50 hover:bg-slate-100/70 rounded-2xl border border-slate-200 transition space-y-3"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div className="flex items-start gap-3">
                                <div className="flex -space-x-4 shrink-0">
                                  <img
                                    src={p.beforeImage}
                                    alt="Before"
                                    title="Before"
                                    className="w-12 h-12 rounded-xl object-cover border-2 border-white shadow-sm"
                                  />
                                  <img
                                    src={p.afterImage}
                                    alt="After"
                                    title="After"
                                    className="w-12 h-12 rounded-xl object-cover border-2 border-white shadow-sm"
                                  />
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <h5 className="text-xs sm:text-sm font-bold text-slate-900">
                                      {p.name}
                                    </h5>
                                    {p.certificateUrl && (
                                      <span className="inline-flex items-center gap-1 text-[9px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                                        <Award className="w-3 h-3" /> Certificate
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[11px] text-slate-500">
                                    {p.location} • {p.category}
                                  </p>
                                  <p className="text-[10px] text-slate-400 mt-0.5">
                                    Date: {p.completionDate || 'Recent'} | Client: {p.clientName || p.name}
                                  </p>
                                </div>
                              </div>

                              {/* Commercials Badge */}
                              <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-slate-200 self-start sm:self-auto">
                                <div className="text-right">
                                  <div className="text-[9px] text-slate-400 font-bold uppercase">
                                    P&L Result
                                  </div>
                                  <div
                                    className={`text-xs font-extrabold ${
                                      profit >= 0 ? 'text-emerald-700' : 'text-rose-700'
                                    }`}
                                  >
                                    {profit >= 0 ? '+' : ''}₹{profit.toLocaleString('en-IN')} ({margin}%)
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Actions Row */}
                            <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                              <div className="text-[11px] text-slate-500 truncate max-w-sm">
                                <span className="font-semibold text-slate-700">Scope:</span> {p.scope}
                              </div>

                              <div className="flex items-center gap-2">
                                {/* Download PDF Report Button */}
                                <button
                                  type="button"
                                  onClick={() => printProjectReport(p)}
                                  className="inline-flex items-center gap-1 bg-slate-900 hover:bg-slate-800 text-white font-bold text-[11px] px-3 py-1.5 rounded-lg shadow-sm transition"
                                  title="Download Official Client Handover Report PDF"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                  <span>Download PDF</span>
                                </button>

                                {/* Edit Button */}
                                <button
                                  type="button"
                                  onClick={() => handleStartEdit(p)}
                                  className="inline-flex items-center gap-1 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-[11px] px-3 py-1.5 rounded-lg transition"
                                  title="Edit Project Details"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                  <span>Edit</span>
                                </button>

                                {/* Delete Button */}
                                <button
                                  type="button"
                                  onClick={() => onDeleteProject(p.id)}
                                  className="inline-flex items-center gap-1 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-[11px] px-3 py-1.5 rounded-lg border border-rose-200 transition"
                                  title="Delete Project"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>Delete</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: SECURITY & ADMIN CREDENTIALS */}
              {activeTab === 'security' && (
                <form onSubmit={handleChangeCredentials} className="space-y-4 max-w-lg mx-auto py-2">
                  <div className="text-center space-y-1">
                    <h4 className="text-lg font-heading font-bold text-slate-900">
                      Update Admin Login Credentials
                    </h4>
                    <p className="text-slate-500 text-xs">
                      Update your administrator email address and master password. Old password verification is strictly required for security.
                    </p>
                  </div>

                  {credMsg.text && (
                    <div
                      className={`p-3.5 rounded-xl text-xs flex items-center gap-2 ${
                        credMsg.type === 'success'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}
                    >
                      {credMsg.type === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                      ) : (
                        <AlertCircle className="w-4 h-4 shrink-0" />
                      )}
                      <span>{credMsg.text}</span>
                    </div>
                  )}

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Current Admin Email
                      </label>
                      <input
                        type="email"
                        placeholder="New email (leave blank to keep current)"
                        value={credNewEmail}
                        onChange={(e) => setCredNewEmail(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:border-rose-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Current / Old Password * (Mandatory for verification)
                      </label>
                      <input
                        type="password"
                        required
                        placeholder="Enter your current password"
                        value={credOldPassword}
                        onChange={(e) => setCredOldPassword(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:border-rose-600 focus:outline-none font-mono"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          New Password *
                        </label>
                        <input
                          type="password"
                          required
                          placeholder="Min 4 characters"
                          value={credNewPassword}
                          onChange={(e) => setCredNewPassword(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:border-rose-600 focus:outline-none font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Confirm New Password *
                        </label>
                        <input
                          type="password"
                          required
                          placeholder="Re-enter new password"
                          value={credConfirmPassword}
                          onChange={(e) => setCredConfirmPassword(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:border-rose-600 focus:outline-none font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={credLoading}
                    className="w-full bg-slate-900 hover:bg-rose-600 text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl shadow transition flex items-center justify-center gap-2 mt-4"
                  >
                    {credLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Updating Credentials...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        <span>Save & Update Admin Credentials</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddProjectModal;