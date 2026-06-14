import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  // حالات التحكم في الشاشات والتنقل (Navigation State)
  const [screen, setScreen] = useState('login'); // login, admin, staff, patient
  const [adminPage, setAdminPage] = useState('a-dash');
  const [staffPage, setStaffPage] = useState('s-dash');
  const [patientPage, setPatientPage] = useState('p-dash');

  // حالات التحكم في القوائم المنبثقة (Modals)
  const [isAddStaffOpen, setIsAddStaffOpen] = useState(false);
  const [isEditStaffOpen, setIsEditStaffOpen] = useState(false);

  // حالات تسجيل الدخول
  const [roleSelection, setRoleSelection] = useState('admin');
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [loginError, setLoginError] = useState(false);
  const [qrVerified, setQrVerified] = useState(true);

  // مراجع الرسوم البيانية (Chart Refs)
  const admTrendRef = useRef(null);
  const admRegionRef = useRef(null);
  const rptChartRef = useRef(null);

  const USERS = {
    admin: { user: 'admin', pass: 'admin123', role: 'admin' },
    staff: { user: 'staff', pass: 'staff123', role: 'staff' },
    patient: { user: 'patient', pass: 'patient123', role: 'patient' }
  };

  const handleRoleSelect = (role) => {
    setRoleSelection(role);
    setUsername(role);
    setPassword(role + '123');
  };

  const handleDemoLogin = (role) => {
    setRoleSelection(role);
    setUsername(role);
    setPassword(role + '123');
    // تسجيل دخول مباشر للبيانات التجريبية
    setLoginError(false);
    setScreen(role);
  };

  const doLogin = () => {
    const u = username.trim();
    const p = password.trim();
    let found = null;
    for (let k in USERS) {
      if (USERS[k].user === u && USERS[k].pass === p) {
        found = USERS[k];
        break;
      }
    }
    if (!found) {
      setLoginError(true);
      return;
    }
    setLoginError(false);
    setScreen(found.role);
  };

  const logout = () => {
    setScreen('login');
  };

  // تشغيل الرسوم البيانية لشاشة المدير عند تفعيلها
  useEffect(() => {
    if (screen === 'admin' && adminPage === 'a-dash' && window.Chart) {
      let chart1, chart2;
      const ctx1 = document.getElementById('admTrend');
      const ctx2 = document.getElementById('admRegion');

      if (ctx1) {
        chart1 = new window.Chart(ctx1, {
          type: 'line',
          data: {
            labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
            datasets: [{
              label: 'تطعيمات',
              data: [58, 62, 71, 69, 74, 80, 72, 80, 77, 83, 88, 92],
              borderColor: '#2e86c1',
              backgroundColor: 'rgba(46,134,193,0.1)',
              fill: true,
              tension: 0.4,
              pointRadius: 2
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
        });
      }

      if (ctx2) {
        chart2 = new window.Chart(ctx2, {
          type: 'bar',
          data: {
            labels: ['الشمال', 'الوسط', 'الجنوب', 'الشرق', 'الغرب'],
            datasets: [{
              label: '%',
              data: [97, 94, 90, 85, 79],
              backgroundColor: ['#1e8449', '#1e8449', '#2e86c1', '#e67e22', '#c0392b'],
              borderRadius: 5
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
        });
      }

      return () => {
        if (chart1) chart1.destroy();
        if (chart2) chart2.destroy();
      };
    }
  }, [screen, adminPage]);

  // تشغيل رسم بياني لصفحة التقارير
  useEffect(() => {
    if (screen === 'admin' && adminPage === 'a-reports' && window.Chart) {
      const ctxRpt = document.getElementById('rptChart');
      let rptChart;
      if (ctxRpt) {
        rptChart = new window.Chart(ctxRpt, {
          type: 'bar',
          data: {
            labels: ['الشمال', 'الوسط', 'الجنوب', 'الشرق', 'الغرب'],
            datasets: [{
              label: 'التغطية %',
              data: [97, 94, 90, 85, 79],
              backgroundColor: ['#1e8449', '#1e8449', '#2e86c1', '#e67e22', '#c0392b'],
              borderRadius: 5
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
        });
      }
      return () => {
        if (rptChart) rptChart.destroy();
      };
    }
  }, [screen, adminPage]);

  return (
    <div style={{ minHeight: '100vh' }}>
      <h2 className="sr-only">النظام الوطني لإدارة التطعيم — فلسطين</h2>

      {/* ========== LOGIN SCREEN ========== */}
      {screen === 'login' && (
        <div className="screen active" id="screen-login">
          <div className="login-wrap">
            <div className="login-left">
              <div style={{ position: 'relative', width: '90px', height: '58px', marginBottom: '22px', borderRadius: '6px', overflow: 'hidden', boxShadow: '0 4px 16px rgba(0,0,0,0.35)' }}>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ flex: 1, background: '#000' }}></div>
                  <div style={{ flex: 1, background: '#fff' }}></div>
                  <div style={{ flex: 1, background: '#009736' }}></div>
                </div>
                <div style={{ position: 'absolute', left: 0, top: 0, width: 0, height: 0, borderStyle: 'solid', borderWidth: '29px 0 29px 36px', borderColor: 'transparent transparent transparent #ce1126' }}></div>
              </div>

              <div className="login-brand">
                <div className="ar">النظام الوطني للتطعيم</div>
                <h1>NIIS Platform</h1>
                <p>National Immunization<br />Information System</p>
                <div className="ministry">وزارة الصحة الفلسطينية<br />Palestinian Ministry of Health</div>
              </div>

              <div className="role-cards">
                <div className="role-card"><i className="ti ti-shield-lock" aria-hidden="true"></i><div><div className="role-card-title">مدير النظام</div><div className="role-card-sub">Admin Account</div></div></div>
                <div className="role-card"><i className="ti ti-stethoscope" aria-hidden="true"></i><div><div className="role-card-title">الطاقم الصحي</div><div className="role-card-sub">Healthcare Staff</div></div></div>
                <div className="role-card"><i className="ti ti-home-heart" aria-hidden="true"></i><div><div className="role-card-title">ولي الأمر / المريض</div><div className="role-card-sub">Patient / Parent</div></div></div>
              </div>
            </div>

            <div className="login-right">
              <div className="login-form-wrap">
                <h2>تسجيل الدخول</h2>
                <p>Sign in to NIIS — اختر نوع الحساب</p>

                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '11px', fontWeight: 500, color: 'var(--text-muted)', marginBottom: '8px' }}>نوع الحساب / Account Type</div>
                  <div className="role-select">
                    <div className={`role-opt ${roleSelection === 'admin' ? 'selected' : ''}`} onClick={() => handleRoleSelect('admin')}>
                      <i className="ti ti-shield-lock" aria-hidden="true"></i>
                      <div className="rl">أدمن</div>
                      <div className="rls">Admin</div>
                    </div>
                    <div className={`role-opt ${roleSelection === 'staff' ? 'selected' : ''}`} onClick={() => handleRoleSelect('staff')}>
                      <i className="ti ti-stethoscope" aria-hidden="true"></i>
                      <div className="rl">موظف</div>
                      <div className="rls">Staff</div>
                    </div>
                    <div className={`role-opt ${roleSelection === 'patient' ? 'selected' : ''}`} onClick={() => handleRoleSelect('patient')}>
                      <i className="ti ti-home-heart" aria-hidden="true"></i>
                      <div className="rl">مريض</div>
                      <div className="rls">Patient</div>
                    </div>
                  </div>
                </div>

                {loginError && (
                  <div id="err-msg" className="error-msg" style={{ display: 'flex' }}>
                    <i className="ti ti-alert-circle" aria-hidden="true"></i> اسم المستخدم أو كلمة المرور غير صحيحة
                  </div>
                )}

                <div className="form-group">
                  <label>اسم المستخدم / Username</label>
                  <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="أدخل اسم المستخدم" />
                </div>
                <div className="form-group">
                  <label>كلمة المرور / Password</label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', cursor: 'pointer' }}>
                    <input type="checkbox" defaultChecked /> تذكرني
                  </label>
                  <span style={{ fontSize: '12px', color: 'var(--primary-light)', cursor: 'pointer' }}>نسيت كلمة المرور؟</span>
                </div>

                <button className="btn-login" onClick={doLogin}>
                  <i className="ti ti-login" aria-hidden="true"></i>
                  <span>دخول / Sign In</span>
                </button>

                <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 500 }}>بيانات تجريبية / Demo Credentials:</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <div onClick={() => handleDemoLogin('admin')} style={{ padding: '6px 10px', background: '#f5f7fa', borderRadius: '6px', cursor: 'pointer', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '6px', border: '0.5px solid var(--border)' }}><span className="badge bi">أدمن</span> admin / admin123</div>
                    <div onClick={() => handleDemoLogin('staff')} style={{ padding: '6px 10px', background: '#f5f7fa', borderRadius: '6px', cursor: 'pointer', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '6px', border: '0.5px solid var(--border)' }}><span className="badge bs">موظف</span> staff / staff123</div>
                    <div onClick={() => handleDemoLogin('patient')} style={{ padding: '6px 10px', background: '#f5f7fa', borderRadius: '6px', cursor: 'pointer', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '6px', border: '0.5px solid var(--border)' }}><span className="badge bg_">مريض</span> patient / patient123</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========== ADMIN SCREEN ========== */}
      {screen === 'admin' && (
        <div className="screen active" id="screen-admin">
          <div className="topnav">
            <div className="topnav-brand">
              <div style={{ position: 'relative', width: '36px', height: '24px', borderRadius: '3px', overflow: 'hidden', flexShrink: 0 }}>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ flex: 1, background: '#000' }}></div>
                  <div style={{ flex: 1, background: '#fff' }}></div>
                  <div style={{ flex: 1, background: '#009736' }}></div>
                </div>
                <div style={{ position: 'absolute', left: 0, top: 0, width: 0, height: 0, borderStyle: 'solid', borderWidth: '12px 0 12px 14px', borderColor: 'transparent transparent transparent #ce1126' }}></div>
              </div>
              <div>
                <div className="brand-text">NIIS — النظام الوطني للتطعيم</div>
                <div className="brand-sub">وزارة الصحة الفلسطينية</div>
              </div>
            </div>
            <div className="topnav-right">
              <button className="lang-btn active">عربي</button>
              <button className="lang-btn">EN</button>
              <div className="user-chip">
                <div className="user-avatar avatar-admin">AD</div>
                <div><div className="user-name">مدير النظام</div><div className="user-role">Super Admin</div></div>
              </div>
              <button className="btn-logout" onClick={logout}><i className="ti ti-logout" aria-hidden="true"></i> خروج</button>
            </div>
          </div>
          <div className="app-layout">
            <div className="sidebar" id="sidebar-admin">
              <div className="sidebar-section">الرئيسية</div>
              <div className={`sidebar-item ${adminPage === 'a-dash' ? 'active' : ''}`} onClick={() => setAdminPage('a-dash')}><i className="ti ti-dashboard" aria-hidden="true"></i> لوحة التحكم</div>
              <div className="sidebar-section">إدارة الحسابات</div>
              <div className={`sidebar-item ${adminPage === 'a-staff' ? 'active' : ''}`} onClick={() => setAdminPage('a-staff')}><i className="ti ti-users" aria-hidden="true"></i> حسابات الموظفين</div>
              <div className={`sidebar-item ${adminPage === 'a-patients' ? 'active' : ''}`} onClick={() => setAdminPage('a-patients')}><i className="ti ti-heart-rate-monitor" aria-hidden="true"></i> حسابات المرضى</div>
              <div className={`sidebar-item ${adminPage === 'a-roles' ? 'active' : ''}`} onClick={() => setAdminPage('a-roles')}><i className="ti ti-shield-check" aria-hidden="true"></i> الأدوار والصلاحيات</div>
              <div className="sidebar-section">التطعيم</div>
              <div className={`sidebar-item ${adminPage === 'a-schedule' ? 'active' : ''}`} onClick={() => setAdminPage('a-schedule')}><i className="ti ti-calendar-stats" aria-hidden="true"></i> جدول التطعيم</div>
              <div className={`sidebar-item ${adminPage === 'a-centers' ? 'active' : ''}`} onClick={() => setAdminPage('a-centers')}><i className="ti ti-building-hospital" aria-hidden="true"></i> المراكز الصحية</div>
              <div className="sidebar-section">التقارير</div>
              <div className={`sidebar-item ${adminPage === 'a-reports' ? 'active' : ''}`} onClick={() => setAdminPage('a-reports')}><i className="ti ti-chart-bar" aria-hidden="true"></i> التقارير والإحصاءات</div>
              <div className={`sidebar-item ${adminPage === 'a-audit' ? 'active' : ''}`} onClick={() => setAdminPage('a-audit')}><i className="ti ti-list-details" aria-hidden="true"></i> سجلات المراجعة</div>
            </div>
            <div className="main">
              {adminPage === 'a-dash' && (
                <div className="page active">
                  <div className="page-title">لوحة تحكم المدير</div>
                  <div className="page-sub">نظرة شاملة على النظام الوطني للتطعيم — فلسطين</div>
                  <div className="alert a-s"><i className="ti ti-trending-up" aria-hidden="true"></i> التغطية الوطنية وصلت 94.2% هذا الشهر، متجاوزةً هدف منظمة الصحة العالمية.</div>
                  <div className="metrics">
                    <div className="metric s"><div className="metric-val">847,291</div><div className="metric-label">طفل مسجل</div></div>
                    <div className="metric s"><div className="metric-val">94.2%</div><div className="metric-label">نسبة التغطية</div></div>
                    <div className="metric d"><div className="metric-val">48,203</div><div className="metric-label">تطعيمات فائتة</div></div>
                    <div className="metric w"><div className="metric-val">12,844</div><div className="metric-label">مستحقة هذا الأسبوع</div></div>
                    <div className="metric"><div className="metric-val">6,218</div><div className="metric-label">حسابات موظفين</div></div>
                    <div className="metric"><div className="metric-val">1,204</div><div className="metric-label">مراكز صحية</div></div>
                  </div>
                  <div className="grid2">
                    <div className="card">
                      <div className="card-title"><i className="ti ti-chart-line" aria-hidden="true"></i> اتجاه التطعيم الشهري</div>
                      <div style={{ position: 'relative', height: '180px' }}><canvas id="admTrend"></canvas></div>
                    </div>
                    <div className="card">
                      <div className="card-title"><i className="ti ti-map-pin" aria-hidden="true"></i> التغطية الإقليمية</div>
                      <div style={{ position: 'relative', height: '180px' }}><canvas id="admRegion"></canvas></div>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-title"><i className="ti ti-clock" aria-hidden="true"></i> آخر الأنشطة</div>
                    <table>
                      <thead><tr><th>الوقت</th><th>المستخدم</th><th>الإجراء</th><th>الحالة</th></tr></thead>
                      <tbody>
                        <tr><td style={{ fontFamily: 'monospace', fontSize: '11px' }}>09:12:44</td><td>ممرضة / Nurse</td><td>تسجيل تطعيم</td><td><span className="badge bs">✓ نجاح</span></td></tr>
                        <tr><td style={{ fontFamily: 'monospace', fontSize: '11px' }}>09:08:22</td><td>طبيب / Doctor</td><td>إصدار شهادة</td><td><span className="badge bs">✓ نجاح</span></td></tr>
                        <tr><td style={{ fontFamily: 'monospace', fontSize: '11px' }}>08:55:01</td><td>Admin</td><td>إنشاء حساب موظف</td><td><span className="badge bs">✓ نجاح</span></td></tr>
                        <tr><td style={{ fontFamily: 'monospace', fontSize: '11px' }}>08:30:15</td><td>غير معروف</td><td>محاولة دخول فاشلة</td><td><span className="badge bd">✗ فشل</span></td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {adminPage === 'a-staff' && (
                <div className="page active">
                  <div className="page-title">إدارة حسابات الموظفين</div>
                  <div className="page-sub">إنشاء وتعديل وحذف حسابات الطاقم الصحي</div>
                  <div className="alert a-i"><i className="ti ti-info-circle" aria-hidden="true"></i> المدير فقط يملك صلاحية إنشاء حسابات الموظفين وتحديد أدوارهم.</div>
                  <div className="toolbar">
                    <input className="si" type="text" placeholder="بحث بالاسم أو البريد أو المركز..." />
                    <select style={{ padding: '8px 10px', border: '1px solid var(--border)', borderRadius: '7px', fontSize: '12px' }}><option>كل الأدوار</option><option>طبيب</option><option>ممرض</option><option>مدير مركز</option></select>
                    <button className="btn btn-p" onClick={() => setIsAddStaffOpen(true)}><i className="ti ti-plus" aria-hidden="true"></i> إضافة موظف</button>
                  </div>
                  <div className="card">
                    <div className="tbl-wrap">
                      <table>
                        <thead><tr><th>الاسم</th><th>البريد الإلكتروني</th><th>الدور</th><th>المركز الصحي</th><th>تاريخ الإنشاء</th><th>الحالة</th><th>إجراءات</th></tr></thead>
                        <tbody>
                          <tr><td><strong>د. سارة حامد</strong></td><td>sara.h@moh.ps</td><td><span className="badge bi">مدير مركز</span></td><td>مركز الشفاء</td><td>10-01-2025</td><td><span class="badge bs">نشط</span></td><td className="bgrp"><button className="btn btn-sm btn-o" onClick={() => setIsEditStaffOpen(true)}>تعديل</button><button className="btn btn-sm btn-d">تعطيل</button></td></tr>
                          <tr><td><strong>ممرضة حنان أمير</strong></td><td>hanan.a@moh.ps</td><td><span className="badge bg_">ممرض/ة</span></td><td>مركز الشفاء</td><td>15-01-2025</td><td><span class="badge bs">نشط</span></td><td className="bgrp"><button className="btn btn-sm btn-o" onClick={() => setIsEditStaffOpen(true)}>تعديل</button><button className="btn btn-sm btn-d">تعطيل</button></td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {adminPage === 'a-patients' && (
                <div className="page active">
                  <div className="page-title">حسابات المرضى / الأطفال</div>
                  <div className="page-sub">جميع الأطفال المسجلين في النظام مع بياناتهم</div>
                  <div className="toolbar">
                    <input className="si" type="text" placeholder="بحث..." />
                    <button className="btn btn-p">تصدير</button>
                  </div>
                  <div className="card">
                    <div className="tbl-wrap">
                      <table>
                        <thead><tr><th>الطفل</th><th>رقم الملف</th><th>تاريخ الميلاد</th><th>ولي الأمر</th><th>الحالة</th></tr></thead>
                        <tbody>
                          <tr><td><strong>م. ط.</strong></td><td>FILE-0001</td><td>15-03-2022</td><td>ط. م.</td><td><span className="badge bs">مكتمل</span></td></tr>
                          <tr><td><strong>ل. خ.</strong></td><td>FILE-0002</td><td>10-08-2023</td><td>خ. م.</td><td><span className="badge bi">جارٍ</span></td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {adminPage === 'a-roles' && (
                <div className="page active">
                  <div className="page-title">الأدوار والصلاحيات</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '10px' }}>
                    <div style={{ padding: '14px', background: '#fff', borderRadius: '10px', border: '0.5px solid var(--border)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}><i className="ti ti-shield-lock" style={{ fontSize: '18px', color: '#f39c12' }}></i><strong>أدمن النظام</strong></div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>وصول كامل لكل الوظائف والصلاحيات</div>
                    </div>
                  </div>
                </div>
              )}

              {adminPage === 'a-schedule' && (
                <div className="page active">
                  <div className="page-title">جدول التطعيم الوطني</div>
                  <div className="card">
                    <div className="sch-row"><div className="sch-age">عند الولادة</div><div className="sch-vax"><span className="vp vp-done">✓ التهاب الكبدي B</span></div></div>
                    <div className="sch-row" style={{ marginTop: '3px' }}><div className="sch-age">شهران</div><div className="sch-vax"><span className="vp vp-done">✓ روتا</span><span className="vp vp-done">✓ سداسي</span></div></div>
                  </div>
                </div>
              )}

              {adminPage === 'a-reports' && (
                <div className="page active">
                  <div className="page-title">التقارير والإحصاءات</div>
                  <div className="card">
                    <div style={{ position: 'relative', height: '200px' }}><canvas id="rptChart"></canvas></div>
                  </div>
                </div>
              )}

              {adminPage === 'a-audit' && (
                <div className="page active">
                  <div className="page-title">سجلات المراجعة</div>
                  <div className="card">
                    <p>جميع العمليات مشفرة ومحفوظة للنظام الصِّحّي.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========== STAFF SCREEN ========== */}
      {screen === 'staff' && (
        <div className="screen active" id="screen-staff">
          <div className="topnav">
            <div className="topnav-brand">
              <div style={{ position: 'relative', width: '36px', height: '24px', borderRadius: '3px', overflow: 'hidden', flexShrink: 0 }}>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ flex: 1, background: '#000' }}></div><div style={{ flex: 1, background: '#fff' }}></div><div style={{ flex: 1, background: '#009736' }}></div>
                </div>
                <div style={{ position: 'absolute', left: 0, top: 0, width: 0, height: 0, borderStyle: 'solid', borderWidth: '12px 0 12px 14px', borderColor: 'transparent transparent transparent #ce1126' }}></div>
              </div>
              <div><div className="brand-text">NIIS — النظام الوطني للتطعيم</div><div className="brand-sub">بوابة الطاقم الصحي</div></div>
            </div>
            <div className="topnav-right">
              <div className="user-chip">
                <div className="user-avatar avatar-staff">طب</div>
                <div><div className="user-name">د. سارة حامد</div><div className="user-role">مركز الشفاء</div></div>
              </div>
              <button className="btn-logout" onClick={logout}><i className="ti ti-logout" aria-hidden="true"></i> خروج</button>
            </div>
          </div>
          <div className="app-layout">
            <div className="sidebar">
              <div className="sidebar-section">الرئيسية</div>
              <div className={`sidebar-item ${staffPage === 's-dash' ? 'active' : ''}`} onClick={() => setStaffPage('s-dash')}><i className="ti ti-dashboard" aria-hidden="true"></i> لوحة التحكم</div>
              <div className="sidebar-section">المرضى</div>
              <div className={`sidebar-item ${staffPage === 's-new-patient' ? 'active' : ''}`} onClick={() => setStaffPage('s-new-patient')}><i className="ti ti-user-plus" aria-hidden="true"></i> تسجيل جديد</div>
              <div className={`sidebar-item ${staffPage === 's-patients' ? 'active' : ''}`} onClick={() => setStaffPage('s-patients')}><i className="ti ti-users" aria-hidden="true"></i> قائمة المرضى</div>
              <div className={`sidebar-item ${staffPage === 's-vaccinate' ? 'active' : ''}`} onClick={() => setStaffPage('s-vaccinate')}><i className="ti ti-needle" aria-hidden="true"></i> تسجيل تطعيم</div>
              <div className={`sidebar-item ${staffPage === 's-cert' ? 'active' : ''}`} onClick={() => setStaffPage('s-cert')}><i className="ti ti-certificate" aria-hidden="true"></i> الشهادات</div>
            </div>
            <div className="main">
              {staffPage === 's-dash' && (
                <div className="page active">
                  <div className="page-title">لوحة الطاقم الصحي</div>
                  <div className="metrics">
                    <div className="metric"><div className="metric-val">42</div><div className="metric-label">مواعيد اليوم</div></div>
                    <div className="metric w"><div className="metric-val">18</div><div className="metric-label">تطعيمات معلقة</div></div>
                  </div>
                </div>
              )}
              {staffPage === 's-new-patient' && (
                <div className="page active">
                  <div className="page-title">تسجيل طفل جديد</div>
                  <div className="card">
                    <div className="fg"><label>رقم الهوية الوطنية *</label><input type="text" /></div>
                    <button className="btn btn-p" onClick={() => setStaffPage('s-patients')}>حفظ وإنشاء الملف</button>
                  </div>
                </div>
              )}
              {staffPage === 's-patients' && (
                <div className="page active">
                  <div className="page-title">قائمة أطفال المركز</div>
                  <div className="card"><p>عرض وإدارة سجلات أطفال مركز الشفاء الموثقة.</p></div>
                </div>
              )}
              {staffPage === 's-vaccinate' && (
                <div className="page active">
                  <div className="page-title">تسجيل جرعة لقاح</div>
                  <div className="card">
                    <div className="fg"><label>رقم الملف الرسمي</label><input type="text" defaultValue="FILE-0002" /></div>
                    <button className="btn btn-s">حفظ وتوثيق في الملف الرقمي</button>
                  </div>
                </div>
              )}
              {staffPage === 's-cert' && (
                <div className="page active">
                  <div className="page-title">شهادة التطعيم الإلكترونية</div>
                  <div className="cert-wrap">
                    <div className="cert-hdr" style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <h2>Vaccination Certificate</h2>
                      <div>CERT-PS-001-2026</div>
                    </div>
                    <div className="cert-body">
                      <p>مستند رقمي رسمي صادر عن وزارة الصحة الفلسطينية - قطاع الطب الوقائي.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========== PATIENT SCREEN ========== */}
      {screen === 'patient' && (
        <div className="screen active" id="screen-patient">
          <div className="topnav">
            <div className="topnav-brand">
              <div style={{ position: 'relative', width: '36px', height: '24px', borderRadius: '3px', overflow: 'hidden', flexShrink: 0 }}>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ flex: 1, background: '#000' }}></div><div style={{ flex: 1, background: '#fff' }}></div><div style={{ flex: 1, background: '#009736' }}></div>
                </div>
                <div style={{ position: 'absolute', left: 0, top: 0, width: 0, height: 0, borderStyle: 'solid', borderWidth: '12px 0 12px 14px', borderColor: 'transparent transparent transparent #ce1126' }}></div>
              </div>
              <div><div className="brand-text">NIIS — بوابة المريض وولي الأمر</div></div>
            </div>
            <div className="topnav-right">
              <button className="btn-logout" onClick={logout}><i className="ti ti-logout" aria-hidden="true"></i> خروج</button>
            </div>
          </div>
          <div className="app-layout">
            <div className="sidebar">
              <div className={`sidebar-item ${patientPage === 'p-dash' ? 'active' : ''}`} onClick={() => setPatientPage('p-dash')}><i className="ti ti-dashboard" aria-hidden="true"></i> ملف الطفل</div>
              <div className={`sidebar-item ${patientPage === 'p-cert' ? 'active' : ''}`} onClick={() => setPatientPage('p-cert')}><i className="ti ti-certificate" aria-hidden="true"></i> الشهادة الرقمية</div>
            </div>
            <div className="main">
              {patientPage === 'p-dash' && (
                <div className="page active">
                  <div className="page-title">سجل طفلي الرقمي</div>
                  <div className="alert a-w">تذكير: يرجى متابعة جدول التطعيمات في الموعد المحدد.</div>
                </div>
              )}
              {patientPage === 'p-cert' && (
                <div className="page active">
                  <div className="page-title">شهادة التطعيم الرسمية</div>
                  <div className="card">تحميل وعرض وثيقة التطعيم المعتمدة لطفلك كـ QR Code قابل للتحقق.</div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL: ADD STAFF */}
      {isAddStaffOpen && (
        <div className="modal-bg open" id="modal-add-staff">
          <div className="modal">
            <button className="close-btn" onClick={() => setIsAddStaffOpen(false)}><i className="ti ti-x" aria-hidden="true"></i></button>
            <div className="modal-title"><i className="ti ti-user-plus" aria-hidden="true"></i> إضافة موظف جديد لوزارة الصحة</div>
            <div className="fg"><label>الاسم الوظيفي</label><input type="text" placeholder="مثال: د. أحمد ناصر" /></div>
            <button className="btn btn-p" onClick={() => setIsAddStaffOpen(false)}>إنشاء الحساب وتفعيل الصلاحية</button>
          </div>
        </div>
      )}

      {/* MODAL: EDIT STAFF */}
      {isEditStaffOpen && (
        <div className="modal-bg open" id="modal-edit-staff">
          <div className="modal">
            <button className="close-btn" onClick={() => setIsEditStaffOpen(false)}><i className="ti ti-x" aria-hidden="true"></i></button>
            <div className="modal-title"><i className="ti ti-edit" aria-hidden="true"></i> تعديل صلاحيات الموظف</div>
            <button className="btn btn-p" onClick={() => setIsEditStaffOpen(false)}>حفظ التعديلات</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;