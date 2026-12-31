/* B/C/D company admin gate and five-minute inactivity logout v1 */
(() => {
  'use strict';
  const GATE = document.querySelector('[data-auth-gate]');
  const panel = document.querySelector('[data-auth-panel]');
  const notice = document.querySelector('[data-auth-notice]');
  const STORAGE_KEY = 'sb-enxtgbyslnryxvfpjdkc-auth-token';
  const TIMEOUT = 300000;
  let client, active = false, leaving = false, lastActivity = 0, timer;
  const hide = (msg) => { active = false; clearInterval(timer); panel.hidden = true; GATE.hidden = false; notice.textContent = msg; };
  const login = (reason) => location.replace('../index.html?reason=' + reason);
  async function logout(reason) {
    if (leaving) return;
    leaving = true;
    hide(reason === 'idle' ? '5분 동안 사용하지 않아 자동 로그아웃합니다.' : '로그아웃 중입니다.');
    try {
      if (client) await Promise.race([client.auth.signOut({scope:'local'}), new Promise(resolve => setTimeout(resolve, 2500))]);
    } finally {
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      login(reason);
    }
  }
  function check() {
    if (active && Date.now() - lastActivity >= TIMEOUT) { void logout('idle'); return true; }
    return false;
  }
  function activity(e) {
    if (e.isTrusted && active && !check()) lastActivity = Date.now();
  }
  async function init() {
    try {
      client = window.supabase.createClient('https://enxtgbyslnryxvfpjdkc.supabase.co', 'sb_publishable_9w9ktk0x4D8I6QodkWOthA_4FcxzMwD', {auth:{storageKey:STORAGE_KEY,persistSession:true,autoRefreshToken:true}});
      const {data,error} = await client.auth.getUser();
      if (error || !data?.user) { hide('로그인이 필요합니다.'); login('required'); return; }
      const result = await client.from('profiles').select('is_active,login_enabled,is_system_admin,access_role').eq('user_id',data.user.id).single();
      const profile = result.data;
      if (result.error || !profile || profile.is_active !== true || profile.login_enabled !== true || profile.is_system_admin !== true || profile.access_role !== 'admin') {
        hide('통합 관리자 전용 화면입니다.'); return;
      }
      client.auth.onAuthStateChange(event => {
        if (event === 'SIGNED_OUT' && !leaving) { leaving = true; hide('로그아웃되었습니다.'); login('logout'); }
      });
      lastActivity = Date.now(); active = true;
      GATE.hidden = true; panel.hidden = false;
      timer = setInterval(check, 1000);
      for (const event of ['pointerdown','pointermove','keydown','touchstart','wheel','click','input','scroll']) document.addEventListener(event,activity,{capture:true,passive:true});
      window.addEventListener('focus',check);
      window.addEventListener('pageshow',check);
      document.addEventListener('visibilitychange',check);
      document.querySelectorAll('[data-auth-logout]').forEach(el => el.addEventListener('click', () => void logout('logout')));
    } catch (_) { hide('인증 확인에 실패했습니다. 로그인 화면에서 다시 시도해 주세요.'); }
  }
  init();
})();
