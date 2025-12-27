setCpm(32); 
stack(
  note("<[e5 d#5 e5 d#5 e5 b4 d5 c5] [a4 ~ c4 e4 a4 b4 ~ e4 g#4 b4 c5]>")
    .s("saw")
    .gain(0.35)

    .lpf(saw.range(1000, 5000).slow(8)) 
    .room(0.3)
    .delay(0.2).delayfb(0.3),


  note("<[e6 d#6 e6 d#6 e6 b5 d6 c6] [a5 ~ c5 e5 a5 b5 ~ e5 g#5 b5 c6]>")
    .s("triangle").gain(0.12).room(0.8)
    .mask("<0 0 0 0 1 1 1 1>"), 


  note("<a1*4 e1*4 a1*4 e1*4 f1*4 c1*4 d1*4 e1*4>")
    .s("sine")
    .gain("<0.2 0.9 0.4 0.9>") 
    .lpf(saw.range(200, 1200).slow(8)),


  stack(

    s("bd:2*4").gain(1).mask("<0 0 1 1 1 1 1 1>"),

    s("<~ cp [cp*4] [cp*8] [cp*16]>").gain(0.7).mask("<0 0 0 1 0 0 0 0>"),

    s("~ cp").gain(0.8).mask("<0 0 0 0 1 1 1 1>"),

    s("<hh*4 hh*8 hh*16 [hh*16]>").gain(0.2).mask("<0 1 1 1 1 1 1 1>"),

    s("cy").gain(0.6).room(1).mask("<0 0 0 0 1 0 0 0>")
  ),


  note("<[a3,c4,e4]*8 [e3,g#3,b3]*8 [f3,a3,c4]*8 [d3,f3,a3]*8>")
    .s("supersaw")
    .gain(0.15)
    .lpf(saw.range(800, 4000).slow(8))
    .jux(rev)
    .mask("<0 0 0 0 1 1 1 1>"),


  s("noise*16")
    .gain(saw.range(0, 0.3).slow(4)) 
    .lpf(saw.range(200, 6000).slow(4))
    .mask("<0 0 0 1 0 0 0 1>")

)