setCpm(28.5);

stack(

  stack(

    note("<[c3 b2 a2 g2 f2 e2 d2 g2] [c3 b2 f2 c3 f2 d2 g2 g2]>")
      .velocity(0.8),

    note("<[[e3,g3,c4] [d3,g3,b3] [c3,e3,a3] [b2,d3,g3] [a2,c3,f3] [g2,c3,e3] [f2,a2,d3] [g2,b2,d3]] [[e3,g3,c4] [d3,g3,b3] [a2,c3,f3] [g2,c3,e3] [a2,c3,f3] [f2,a2,d3] [g2,b2,d3] [g2,b2,d3]]>")
      .struct("~ 1 1")
      .velocity(0.5)
  )
    .s("piano")
    .lpf(2000)
    .room(0.2),


  note("<[g4,c5] [f4,b4] [e4,a4] [d4,g4]>")
    .s("triangle")
    .gain(0.2)
    .vibrato(5, 0.3)
    .lpf(900)
    .attack(0.2).release(0.5)
    .mask("<1 0 0 1 0 0 1 0>"),


  note("<[g4 g4 g4 g4 a4 g4 f4 e4 d4 f4 a4 c5 c5 b4 a4 g4] [e5 e5 e5 d5 c5 d5 d5 c5 b4 c5 d5 e5 d5 c5 b4 a4 g4]>")
    .s("sawtooth:3")
    .gain(0.4)
    .legato(1.1)
    .attack(0.1)
    .slow(2),


  note("<[c2 b1 a1 g1 f1 e1 d1 g1] [c2 b1 f1 c2 f1 d1 g1 g1]>")
    .s("sine")
    .gain(0.7)
    .lpf(250),


  stack(
    s("bd").gain(0.8),
    s("~ [sn:1/2] [sn:1/2]").gain(0.4),
    s("hh*3").gain(0.2)
  ).mask("<0 1>")

).slow(2)