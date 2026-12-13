const SUPABASE_URL = "https://bacbofebtvwsjefpnrvt.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_vMBCeIHqrXWKtU8B-29lIw_oe-vs-HYsb";
const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// 检查登录，未登录跳登录页
async function checkLogin(){
  const {data:{session}} = await supabase.auth.getSession();
  if(!session){
    location.href="./index.html";
  }
  return session;
}
