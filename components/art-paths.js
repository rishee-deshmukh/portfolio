// Geometry of the business-card art, shared by the page and the share image.
export const STAR = 'M0 -46C3 -30 5 -14 9 -9C14 -5 28 -3 41 0C28 3 14 5 9 9C5 14 3 30 0 46C-3 30 -5 14 -9 9C-14 5 -28 3 -41 0C-28 -3 -14 -5 -9 -9C-5 -14 -3 -30 0 -46Z'
export const LIBRA = 'M720 791H749C742 785 739 779 739 772C739 756 752 744 768 744S797 756 797 772C797 779 794 785 787 791H817M720 813H817'

// [x, y, scale] for the large stars, [x, y, radius] for the dots
export const STARS = [[790, 272, 1], [531, 464, 0.92], [993, 433, 0.95]]
export const DOTS = [
  [490, 655, 8], [922, 647, 8], [969, 730, 8],
  [652, 226, 5], [482, 308, 5], [933, 239, 5], [1025, 341, 5], [1112, 407, 5], [392, 509, 5], [1080, 561, 5], [434, 715, 5],
]

// The signature: its box in the art's coordinates, and the pen's route through it
// (traced centreline, in the box's units x5). Used to reveal the signature as if written.
export const SIG = { x: 632, y: 436, width: 254, height: 118 }
export const PEN = 'M58 540L75 500L100 455L140 397L185 337L240 270L300 207L375 146L450 103L540 72L630 62L700 72L745 100L755 140L745 180L710 225L660 265L590 300L500 330L420 353L340 370L280 374L250 370L265 361L310 362L345 375L372 400L383 430L380 465L400 462L480 438L560 416L640 398L710 389L718 395L705 418L694 434L705 444L760 440L830 437L895 436L945 440L980 453L986 475L967 505L928 523L890 524L863 509L857 488L866 463L886 438L908 418L940 406L1000 390L1100 372L1218 348'
