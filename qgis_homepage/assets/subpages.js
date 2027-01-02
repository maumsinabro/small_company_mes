const menu=document.querySelector('.nav');const toggle=document.querySelector('.menu-toggle');toggle?.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});menu?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{menu.classList.remove('open');toggle?.setAttribute('aria-expanded','false')}));
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(item=>item.classList.remove('active'));button.classList.add('active');const value=button.dataset.filter;document.querySelectorAll('.product-card').forEach(card=>card.classList.toggle('hidden',value!=='all'&&card.dataset.category!==value))}));
const modal=document.querySelector('.image-modal');if(modal){const image=modal.querySelector('img'),caption=modal.querySelector('p');document.querySelectorAll('[data-image]').forEach(button=>button.addEventListener('click',()=>{image.src=button.dataset.image;image.alt=button.querySelector('img')?.alt||'확대 이미지';caption.textContent=image.alt;modal.showModal()}));modal.querySelector('button').addEventListener('click',()=>modal.close());modal.addEventListener('click',event=>{if(event.target===modal)modal.close()})}
const form=document.querySelector('.form');form?.addEventListener('submit',event=>{event.preventDefault();const result=form.querySelector('.form-result');result.style.display='block';result.textContent='현재는 검토용 화면입니다. 큐지스 대표 연락처와 전송 시스템 등록 후 문의 기능이 활성화됩니다.'});

if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('pageshow',()=>{if(!location.hash)window.scrollTo({top:0,left:0,behavior:'auto'})});

const companyPage=document.querySelector('.company-page');
if(companyPage){
  const header=companyPage.querySelector('.site-header');
  const subnav=companyPage.querySelector('.subnav');
  const companyLinks=[...subnav.querySelectorAll('a[href^="#"]')];
  const updateCompanyOffset=()=>{
    const fixedHeight=header.offsetHeight+subnav.offsetHeight;
    companyPage.style.setProperty('--company-fixed-offset',`${fixedHeight}px`);
    return fixedHeight;
  };
  const centerCompanySection=(hash,behavior='smooth')=>{
    const target=document.querySelector(hash);
    if(!target)return;
    const fixedHeight=updateCompanyOffset();
    const top=target.getBoundingClientRect().top+window.scrollY-fixedHeight;
    window.scrollTo({top:Math.max(0,top),behavior});
    history.replaceState(null,'',hash);
  };
  companyLinks.forEach(link=>link.addEventListener('click',event=>{
    event.preventDefault();
    centerCompanySection(link.getAttribute('href'));
  }));
  window.addEventListener('resize',updateCompanyOffset);
  window.addEventListener('load',()=>{
    updateCompanyOffset();
    if(location.hash&&document.querySelector(location.hash))setTimeout(()=>centerCompanySection(location.hash,'auto'),50);
  });
}
