<script lang="ts">
    /*
    // Glitters generator
    // This code is only for generating random glitters until a satisfying config can be saved.

    const CONTAINER_SCALE = 1.5;
    const STAR_COUNT = 20;
    const SQUARE_COUNT = 15;

    function getAngle(index: number, count: number) {
        const section = 360 / count;
        return (index + Math.random()) * section;
    }

    function getRandomStar(index: number) {
        return {
            angle: getAngle(index, STAR_COUNT),
            distance: Math.random() * CONTAINER_SCALE * 1.15,
            scale: Math.random() / 2 + 0.5,
            opacity: Math.random() / 2 + 0.5,
            hue: Math.floor(Math.random() * 360),
            twinkleDuration: Math.random() + 0.5,
            fadeDuration: Math.random() + 0.5,
            fadeDelay: Math.random() + 0.5,
        };
    }

    function getRandomSquare(index: number) {
        // Test6
        return {
            angle: getAngle(index, SQUARE_COUNT),
            distance: Math.random() * (CONTAINER_SCALE - 1) + 1,
            scale: Math.random() / 2 + 0.5,
            rotationX: Math.random() * 180,
            rotationY: Math.random() * 180,
            rotationZ: Math.random() * 180,
            rotationXDelta: (Math.random() * 2 - 1) * 180,
            rotationYDelta: (Math.random() * 2 - 1) * 180,
            rotationZDelta: (Math.random() * 2 - 1) * 180,
            burstDuration: Math.random(),
            burstDelay: Math.random(),
        };
    }

    const stars = Array.from(new Array(STAR_COUNT).fill(0), (_, index) => getRandomStar(index));
    const squares = Array.from(new Array(SQUARE_COUNT).fill(0), (_, index) =>
        getRandomSquare(index),
    );
    */

    const STARS = [
        {
            angle: 8.694308851716704,
            distance: 1.0405759545262796,
            scale: 0.8557507710307954,
            opacity: 0.7970434780878837,
            hue: 102,
            twinkleDuration: 0.7805139148185252,
            fadeDuration: 0.6518508547003459,
            fadeDelay: 1.087818398081802,
        },
        {
            angle: 21.249862531765697,
            distance: 1.2181320893468837,
            scale: 0.6187587028345727,
            opacity: 0.7851167613246315,
            hue: 18,
            twinkleDuration: 0.5398608696783821,
            fadeDuration: 0.7135279465880554,
            fadeDelay: 0.9642786008940983,
        },
        {
            angle: 36.045665264856105,
            distance: 0.6207272794774783,
            scale: 0.9271107618485591,
            opacity: 0.7980299874935043,
            hue: 91,
            twinkleDuration: 0.6931246232490338,
            fadeDuration: 0.6698336755433606,
            fadeDelay: 0.749202826239082,
        },
        {
            angle: 62.19709735575619,
            distance: 0.8970497896797478,
            scale: 0.9072027007887833,
            opacity: 0.9380030733827545,
            hue: 321,
            twinkleDuration: 0.8124046561798749,
            fadeDuration: 0.5617849752056859,
            fadeDelay: 1.1709726775867428,
        },
        {
            angle: 81.84989663219332,
            distance: 0.25135073156654025,
            scale: 0.5305205708480066,
            opacity: 0.8534104335812494,
            hue: 177,
            twinkleDuration: 1.101399365569582,
            fadeDuration: 1.036990818028921,
            fadeDelay: 0.9685318598679963,
        },
        {
            angle: 97.46688563548635,
            distance: 0.25482496227652757,
            scale: 0.5778230423260182,
            opacity: 0.6850289403302168,
            hue: 84,
            twinkleDuration: 0.9170402038791173,
            fadeDuration: 1.2998409649429563,
            fadeDelay: 0.556478225555007,
        },
        {
            angle: 109.2328880161088,
            distance: 0.9901549541530629,
            scale: 0.9793555263074409,
            opacity: 0.6040682329724363,
            hue: 165,
            twinkleDuration: 1.477620218120002,
            fadeDuration: 0.5119379941799821,
            fadeDelay: 0.7617679395877295,
        },
        {
            angle: 136.85596426934634,
            distance: 0.7875414648503773,
            scale: 0.8895036817495791,
            opacity: 0.9441371213925527,
            hue: 163,
            twinkleDuration: 1.4290387277136039,
            fadeDuration: 0.997969268897671,
            fadeDelay: 1.3933780057210534,
        },
        {
            angle: 151.2360173278562,
            distance: 0.5359564240827709,
            scale: 0.7044953876942364,
            opacity: 0.939100097625427,
            hue: 62,
            twinkleDuration: 0.8673999113328571,
            fadeDuration: 0.9799564786226661,
            fadeDelay: 0.7075964311453321,
        },
        {
            angle: 170.61484178183645,
            distance: 0.28451387775119,
            scale: 0.5028010776922265,
            opacity: 0.9523973030646938,
            hue: 245,
            twinkleDuration: 0.5303936777699501,
            fadeDuration: 0.9356624045645172,
            fadeDelay: 0.6259981799487238,
        },
        {
            angle: 194.22423617023316,
            distance: 1.6291572480084304,
            scale: 0.8362085432639338,
            opacity: 0.5741987612296229,
            hue: 299,
            twinkleDuration: 1.3326721429491117,
            fadeDuration: 0.9282193412397493,
            fadeDelay: 0.8547347486378216,
        },
        {
            angle: 215.9670946444677,
            distance: 1.537578691742096,
            scale: 0.9451903774277985,
            opacity: 0.6441822151482292,
            hue: 4,
            twinkleDuration: 1.3767990515010733,
            fadeDuration: 0.6331358731049703,
            fadeDelay: 1.042957904269417,
        },
        {
            angle: 216.03958566213913,
            distance: 0.7654899962284567,
            scale: 0.8468193039274916,
            opacity: 0.6995465141589563,
            hue: 28,
            twinkleDuration: 0.6030414943046057,
            fadeDuration: 0.8491665520866356,
            fadeDelay: 1.3285816891667226,
        },
        {
            angle: 247.68723204417552,
            distance: 1.5915794829390915,
            scale: 0.8508910406034742,
            opacity: 0.998645561108142,
            hue: 184,
            twinkleDuration: 0.7302284978195364,
            fadeDuration: 1.294908974984963,
            fadeDelay: 1.4468707774919471,
        },
        {
            angle: 260.5669932119023,
            distance: 1.3905153311248002,
            scale: 0.7527057256740771,
            opacity: 0.8105892577460578,
            hue: 113,
            twinkleDuration: 0.5040659559865265,
            fadeDuration: 0.9166683785632022,
            fadeDelay: 1.3726151271403944,
        },
        {
            angle: 270.2741927558372,
            distance: 1.5136054264063885,
            scale: 0.5145088818881423,
            opacity: 0.8784272783815507,
            hue: 223,
            twinkleDuration: 1.162355090110177,
            fadeDuration: 0.5244387829285309,
            fadeDelay: 0.7172041859000137,
        },
        {
            angle: 302.5008947459914,
            distance: 0.5586872322280941,
            scale: 0.6322995838608219,
            opacity: 0.7490470274716201,
            hue: 189,
            twinkleDuration: 0.6748814072946417,
            fadeDuration: 1.0057531601637353,
            fadeDelay: 1.2600499657670499,
        },
        {
            angle: 310.36454507451174,
            distance: 1.3231720016962587,
            scale: 0.53865364085383,
            opacity: 0.5700233155118333,
            hue: 212,
            twinkleDuration: 0.7562787627579213,
            fadeDuration: 0.5790400294736612,
            fadeDelay: 1.2214464059096417,
        },
        {
            angle: 341.36518118742566,
            distance: 0.5778950198697848,
            scale: 0.6862738029078645,
            opacity: 0.6292223254215492,
            hue: 206,
            twinkleDuration: 0.8608003706542152,
            fadeDuration: 0.918833352022561,
            fadeDelay: 0.6858185046251286,
        },
        {
            angle: 348.19634924853716,
            distance: 1.2949889628337057,
            scale: 0.683193856896742,
            opacity: 0.8157888501768255,
            hue: 222,
            twinkleDuration: 0.7418796589833756,
            fadeDuration: 1.409419496403867,
            fadeDelay: 1.3393033335082363,
        },
    ];
    const SQUARES = [
        {
            angle: 21.42832870511659,
            distance: 1.0122395151004373,
            scale: 0.7104416169342342,
            rotationX: 70.83240406937101,
            rotationY: 104.4118201241005,
            rotationZ: 171.44536461844626,
            rotationXDelta: 131.246520705422,
            rotationYDelta: 22.392428465336383,
            rotationZDelta: -56.01428930767915,
            burstDuration: 0.19594211062947442,
            burstDelay: 0.363002005956228,
        },
        {
            angle: 38.47734152409977,
            distance: 1.3487842693758145,
            scale: 0.9749759516182195,
            rotationX: 25.029282018424233,
            rotationY: 13.309353815444961,
            rotationZ: 6.240128961682885,
            rotationXDelta: -160.28563357558133,
            rotationYDelta: 131.36740571517723,
            rotationZDelta: 175.21260945102733,
            burstDuration: 0.6767513638323803,
            burstDelay: 0.913371523479171,
        },
        {
            angle: 51.5178894922832,
            distance: 1.4467458566665272,
            scale: 0.6191258830088768,
            rotationX: 14.665780682791482,
            rotationY: 93.29326430970127,
            rotationZ: 107.76368871387723,
            rotationXDelta: 103.17565560247925,
            rotationYDelta: -69.44893333494103,
            rotationZDelta: 14.886538188763874,
            burstDuration: 0.8066082408176166,
            burstDelay: 0.7516042958315852,
        },
        {
            angle: 74.42403528794524,
            distance: 1.02245792391779,
            scale: 0.8392037579267639,
            rotationX: 11.73139493529644,
            rotationY: 121.16330075072666,
            rotationZ: 44.28390137693563,
            rotationXDelta: 50.58486207534664,
            rotationYDelta: -73.7157130619571,
            rotationZDelta: -44.18815740399455,
            burstDuration: 0.4353045860771325,
            burstDelay: 0.39414133347341107,
        },
        {
            angle: 112.04319741743379,
            distance: 1.2090829748841547,
            scale: 0.8353127079550564,
            rotationX: 19.500719083901835,
            rotationY: 119.95179166413264,
            rotationZ: 168.882817409681,
            rotationXDelta: 90.12820071773947,
            rotationYDelta: 18.946328702280894,
            rotationZDelta: -44.18670064563046,
            burstDuration: 0.35814925075378923,
            burstDelay: 0.22928805383460338,
        },
        {
            angle: 139.32181688435782,
            distance: 1.0205562553118916,
            scale: 0.879387587204649,
            rotationX: 88.06516126576777,
            rotationY: 40.732822240008076,
            rotationZ: 130.5099644732747,
            rotationXDelta: -57.86243674810089,
            rotationYDelta: -24.86848737759345,
            rotationZDelta: 29.92801946839064,
            burstDuration: 0.8977936382281075,
            burstDelay: 0.7227582039737008,
        },
        {
            angle: 166.46997856731525,
            distance: 1.4798956169422355,
            scale: 0.6382804199935472,
            rotationX: 128.04842855512544,
            rotationY: 161.6876410685672,
            rotationZ: 174.0842505701336,
            rotationXDelta: 101.93484962688545,
            rotationYDelta: -123.36591112797254,
            rotationZDelta: -170.04057734913027,
            burstDuration: 0.07246861280828165,
            burstDelay: 0.6554211518931353,
        },
        {
            angle: 179.48149679395087,
            distance: 1.3509554269030608,
            scale: 0.6088928685619053,
            rotationX: 92.6209952189864,
            rotationY: 16.88753711823469,
            rotationZ: 61.76905795649533,
            rotationXDelta: 12.475012014966254,
            rotationYDelta: -24.3090852160211,
            rotationZDelta: -69.08807225564505,
            burstDuration: 0.1294219598558205,
            burstDelay: 0.5883052070475783,
        },
        {
            angle: 206.85930429887298,
            distance: 1.1515936922130334,
            scale: 0.9884011271899988,
            rotationX: 146.6105267201904,
            rotationY: 25.942651115762253,
            rotationZ: 50.66486552497205,
            rotationXDelta: -14.79859204002187,
            rotationYDelta: 22.43973716938877,
            rotationZDelta: -34.632727480233555,
            burstDuration: 0.6408912034536081,
            burstDelay: 0.25530037734835875,
        },
        {
            angle: 216.8552514538648,
            distance: 1.4335827839652628,
            scale: 0.509681000903804,
            rotationX: 21.677117225984006,
            rotationY: 63.95245996120932,
            rotationZ: 22.605397715548065,
            rotationXDelta: -50.02183522795288,
            rotationYDelta: -131.45061505887384,
            rotationZDelta: 0.9072632973990302,
            burstDuration: 0.6922187367977587,
            burstDelay: 0.03210803166880816,
        },
        {
            angle: 256.96074548169054,
            distance: 1.3044803647655803,
            scale: 0.8487477248978788,
            rotationX: 87.45983997412742,
            rotationY: 125.82139937808319,
            rotationZ: 45.0988616917696,
            rotationXDelta: 115.15915411289004,
            rotationYDelta: -48.34211768606009,
            rotationZDelta: 94.60410338004239,
            burstDuration: 0.33589108662748635,
            burstDelay: 0.9917205278138572,
        },
        {
            angle: 287.83919132618115,
            distance: 1.125033838631505,
            scale: 0.7328983717733502,
            rotationX: 88.7505860998838,
            rotationY: 146.4510110066039,
            rotationZ: 41.83085750604331,
            rotationXDelta: -126.90213553483095,
            rotationYDelta: -120.57749539426773,
            rotationZDelta: 149.70198764475776,
            burstDuration: 0.0652403912898194,
            burstDelay: 0.03911105646978552,
        },
        {
            angle: 289.2359258131201,
            distance: 1.4190542121790863,
            scale: 0.9599960947234919,
            rotationX: 46.166871765954546,
            rotationY: 179.0273900985756,
            rotationZ: 104.283050417584,
            rotationXDelta: 61.046304097466574,
            rotationYDelta: 22.325512109270363,
            rotationZDelta: 151.01675146212898,
            burstDuration: 0.479534033476979,
            burstDelay: 0.9601418202066275,
        },
        {
            angle: 325.95906896151354,
            distance: 1.1422756805402066,
            scale: 0.960696642621866,
            rotationX: 171.7322865810625,
            rotationY: 177.03189030214807,
            rotationZ: 71.5049517138835,
            rotationXDelta: 36.8910377809801,
            rotationYDelta: 174.9585367601714,
            rotationZDelta: 132.02768832973575,
            burstDuration: 0.5133314424016135,
            burstDelay: 0.5334785835355343,
        },
        {
            angle: 354.3718058881582,
            distance: 1.472553175181095,
            scale: 0.7548861785349829,
            rotationX: 133.1726780871488,
            rotationY: 137.33874309875532,
            rotationZ: 159.7518305209174,
            rotationXDelta: -66.94304423966064,
            rotationYDelta: -83.21520551588195,
            rotationZDelta: -179.33983719828723,
            burstDuration: 0.5500687811845587,
            burstDelay: 0.5736259919214698,
        },
    ];
</script>

{#each STARS as star}
    <div
        class="shape star absolute"
        style:--angle={star.angle}
        style:--distance={star.distance}
        style:--scale={star.scale}
        style:--opacity={star.opacity}
        style:--hue={star.hue}
        style:--twinkle-duration={star.twinkleDuration}
        style:--fade-duration={star.fadeDuration}
        style:--fade-delay={star.fadeDelay}
    ></div>
{/each}
{#each SQUARES as square}
    <div
        class="shape square absolute transform-3d"
        style:--angle={square.angle}
        style:--distance={square.distance}
        style:--scale={square.scale}
        style:--rotation-x={square.rotationX}
        style:--rotation-y={square.rotationY}
        style:--rotation-z={square.rotationZ}
        style:--rotation-x-delta={square.rotationXDelta}
        style:--rotation-y-delta={square.rotationYDelta}
        style:--rotation-z-delta={square.rotationZDelta}
        style:--burst-duration={square.burstDuration}
        style:--burst-delay={square.burstDelay}
    ></div>
{/each}

<style>
    .shape.star {
        --angle: 0;
        --distance: 1;
        --scale: 0;
        --opacity: 1;
        --hue: 0;
        --twinkle-duration: 1;
        --fade-duration: 1;
        --fade-delay: 1;
        --shape-opacity: calc(var(--opacity) * 0.75);
        left: calc((var(--distance) * cos(var(--angle) * 1deg)) * 50% + 50%);
        top: calc((var(--distance) * sin(var(--angle) * 1deg)) * 50% + 50%);
        height: calc(var(--scale) * 32px);
        width: calc(var(--scale) * 32px);
        background: hsl(calc(var(--hue) * 1deg), 50%, 50%);
        opacity: 0;
        mask: radial-gradient(#0000 71%, #000 80%) 10000% 10000%/99.5% 99.5%;
        animation:
            hue-shift 3s linear forwards 500ms,
            twinkle calc(var(--twinkle-duration) * 500ms) infinite alternate ease-in-out 500ms,
            fade-out calc(var(--fade-duration) * 500ms + 1000ms) forwards
                calc(var(--fade-duration) * 500ms + 500ms + 500ms);
    }

    .shape.square {
        --angle: 0;
        --distance: 1;
        --scale: 0;
        --rotation-x: 0;
        --rotation-y: 0;
        --rotation-z: 0;
        --rotation-x-delta: 0;
        --rotation-y-delta: 0;
        --rotation-z-delta: 0;
        --burst-duration: 1;
        --fade-duration: 1;
        --fade-delay: 1;
        --burst-animation-duration: calc(var(--burst-duration) * 200ms + 300ms);
        --burst-animation-delay: calc(var(--burst-delay) * 200ms + 250ms);
        left: 50%;
        top: 50%;
        width: 0px;
        height: 0px;
        opacity: 0.75;
        background: linear-gradient(
            in oklch 120deg,
            #d4a64c 0%,
            #fcf0b2 33%,
            #c5953b 67%,
            #f3de90 100%
        );
        transform: translate(-50%) rotateX(calc(var(--rotation-x) * 1deg))
            rotateY(calc(var(--rotation-y) * 1deg)) rotateZ(calc(var(--rotation-z) * 1deg));
        filter: brightness(calc(2 - 1.5 * (var(--rotation-y) / 180)));
        animation:
            burst var(--burst-animation-duration) ease-out forwards var(--burst-animation-delay),
            spin-3d var(--burst-animation-duration) ease-out forwards var(--burst-animation-delay),
            fade-out calc(var(--burst-animation-duration) / 2) ease-in forwards
                calc(var(--burst-animation-duration) / 2 + var(--burst-animation-delay));
    }

    @keyframes hue-shift {
        from {
            filter: hue-rotate(180deg);
        }
    }

    @keyframes fade-out {
        to {
            opacity: 0;
        }
    }

    @keyframes twinkle {
        from {
            opacity: calc(var(--shape-opacity) / 5);
        }
        to {
            opacity: var(--shape-opacity);
        }
    }

    @keyframes burst {
        to {
            left: calc((var(--distance) * cos(var(--angle) * 1deg)) * 50% + 50%);
            top: calc((var(--distance) * sin(var(--angle) * 1deg)) * 50% + 50%);
            height: calc(var(--scale) * 48px);
            width: calc(var(--scale) * 48px);
        }
    }

    @keyframes spin-3d {
        to {
            transform: translate(-50%)
                rotateX(calc((var(--rotation-x) + var(--rotation-x-delta)) * 1deg))
                rotateY(calc((var(--rotation-y) + var(--rotation-y-delta)) * 1deg))
                rotateZ(calc((var(--rotation-z) + var(--rotation-z-delta)) * 1deg));
            filter: brightness(
                calc(2 - 1.5 * ((var(--rotation-y) + var(--rotation-y-delta)) / 180 + 1) / 3)
            );
        }
    }
</style>
