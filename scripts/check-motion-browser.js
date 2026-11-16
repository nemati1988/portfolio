async (page) => {
  const width = page.viewportSize().width;
  const label = width < 600 ? 'mobile' : 'desktop';
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('http://localhost:3000');
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForFunction(()=>!!document.querySelector('[data-motion-profile]'));
  const profile=await page.locator('[data-motion-profile]').getAttribute('data-motion-profile');
  if(profile!==(width>=1024?'desktop':'compact'))throw new Error('Wrong motion profile: '+profile);
  const candidates=[
    ['About','.about-facts > div'],['Experiences','.timeline-entry'],['Showcases','.project-card'],
    ['Services','.service-card'],
    ['Process','.process-grid > li'],['AI','.ai-card'],['Contact','.contact-card'],['Footer','.footer-brand'],
  ];
  const styles=locator=>locator.evaluate(el=>({transform:el.style.transform,clip:el.style.clipPath,filter:el.style.filter,opacity:getComputedStyle(el).opacity}));
  const initial={},initialTop={};
  for(const [name,selector] of candidates){
    const target=page.locator(selector).first();
    initial[name]=await styles(target);
    initialTop[name]=await target.evaluate(el=>el.getBoundingClientRect().top);
  }
  if(!(await page.locator('.hero-grid').getAttribute('data-pulses-active'))?.includes('true'))throw new Error('Hero pulses did not start');
  const scenes=[];
  for(const [name,selector] of candidates){
    const target=page.locator(selector).first();
    await target.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
    await page.waitForTimeout(100);
    const during=await styles(target);
    await page.waitForTimeout(850);
    const settled=await styles(target);
    if(Number(settled.opacity)<.98)throw new Error(name+' remained faded');
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
    if(overflow)throw new Error(name+' caused horizontal overflow');
    scenes.push({name,initial:initial[name],during,settled});
  }
  const viewportHeight=page.viewportSize().height;
  if(scenes.some(scene=>initialTop[scene.name]>=viewportHeight*.88&&!scene.initial.transform&&!scene.initial.clip&&!scene.initial.filter))throw new Error('A below-fold section has no entrance motion');
  if(await page.locator('.hero-grid').getAttribute('data-pulses-active')!=='false')throw new Error('Hero animation did not pause offscreen');
  if(await page.locator('.role-pill > span').evaluate(el=>getComputedStyle(el,'::before').animationPlayState)!=='paused')throw new Error('Offscreen availability ripple is still running');

  await page.evaluate(async()=>{await Promise.all([...document.images].map(image=>image.decode().catch(()=>{})));});
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.waitForTimeout(650);
  await page.screenshot({path:'test-results/motion-'+label+'.png',fullPage:true});

  // Change the preference while the page is already running: GSAP must revert
  // the old context, not leave transformed/hidden content behind.
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForFunction(()=>document.querySelector('[data-motion-profile]')?.getAttribute('data-motion-profile')==='reduced');
  for(const [,selector] of candidates){
    const state=await styles(page.locator(selector).first());
    if(state.transform||state.clip||state.filter||Number(state.opacity)!==1)throw new Error('Reduced motion did not reset '+selector+': '+JSON.stringify(state));
  }
  const reducedDecor=await page.locator('.grid-pulse').first().evaluate(el=>getComputedStyle(el).animationName);
  if(reducedDecor!=='none')throw new Error('Reduced-motion decorative animation still running');
  if(width<851){
    await page.getByRole('button',{name:'Open menu'}).click();
    if(await page.locator('#mobile-navigation').getAttribute('aria-hidden')!=='false')throw new Error('Mobile menu did not open');
    await page.keyboard.press('Escape');
    if(await page.locator('#mobile-navigation').getAttribute('aria-hidden')!=='true')throw new Error('Mobile menu did not close with Escape');
    if(await page.getByRole('button',{name:'Open menu'}).evaluate(el=>el!==document.activeElement))throw new Error('Menu focus was not restored');
    await page.getByRole('button',{name:'Open menu'}).click();
    await page.locator('.mobile-nav').getByRole('link',{name:'Experiences',exact:true}).click();
    await page.waitForURL('**/#experience');
  }else{
    await page.locator('.desktop-nav').getByRole('link',{name:'Showcases',exact:true}).click();
    await page.waitForURL('**/#work');
  }
  await page.getByRole('link',{name:'View Me Time Feature project',exact:true}).focus();
  await page.keyboard.press('Enter');
  await page.waitForURL('**/work/me-time');
  await page.getByRole('heading',{name:'Me Time Feature',level:1,exact:true}).waitFor({state:'visible'});
  await page.goBack();
  await page.locator('.portfolio-home').waitFor({state:'visible'});
  await page.waitForFunction(()=>document.querySelector('[data-motion-profile]')?.getAttribute('data-motion-profile')==='reduced');
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.waitForFunction(()=>document.querySelector('[data-motion-profile]')?.getAttribute('data-motion-profile')!=='reduced');
  if(errors.length)throw new Error('Browser errors: '+errors.join('; '));
  return {label,width,profile,sections:scenes,reducedMotionReset:true,keyboardProjectNavigation:true,returnNavigation:true,browserErrors:errors};
}
