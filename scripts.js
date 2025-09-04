let tl = gsap.timeline()

gsap.from('.nav',{
  y:-40,
  opacity:0,
  duration:0.6,
 
  
})

tl.to('.head',{
  top:"0%",
  duration:0.6,
  delay:0.3,
  stagger:0.4
})
tl.from('.third h3',{
  y:-30,
  duration:0.6,
  opacity:0
})

tl.from('.page1-footer',{
 
  opacity:0,
  duration:0.7
})