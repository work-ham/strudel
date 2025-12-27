
setCpm(11);

stack(

  stack(
    note("<b4 a#4 f#4 ~>(3,8)").sub(0.05),
    note("<b4 a#4 f#4 ~>(3,8)").add(0.05)  
  )
    .s("triangle")
    .gain(0.4)
    .attack(0.5).release(1.5)
    .room(0.9).size(0.95) // Reverb katedral
    .delay(0.6).delayfb(0.4).delaytime(0.3) 
    .lpf(1500),


  note("B5*2 B5*2 B5*2 B5*2 B5*2 B5*2 B5*2 [B5 A#5]")
    .s("piano")
    .gain(0.8)
    .velocity(slow(4, "0.4 0.7 0.5 0.8"))
    .room(0.6)
    .crush(8),

 
  note("<[b2,d#3,f#3] [e2,g#2,b2] [b2,d#3,f#3] [f#2,a#2,c#3]>")
    .s("saw")
    .gain(0.3)
    .attack(1.5) 
    .lpf(slow(8, sine.range(400, 1800))) 
    .jux(rev)
    .chorus(0.5),


  note("<b1 e1 b1 f#1>")
    .s("sine")
    .gain(0.9)
    .lpf(200),


  stack(

    s("bd:4*2").gain(1),
    s("~ [sn:2,cp]").gain(0.7).room(0.8).size(0.9),
    s("hh27*8").gain(slow(4, sine.range(0.2, 0.5)))
  ).mask("<0 0 0 1>")

).slow(2)