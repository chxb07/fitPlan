import i18n, { formatLocalizedNumber } from "@/lib/i18n";
import type { AppLanguage } from "@/lib/i18n";
import type { Exercise } from "./workouts";

interface ExerciseTranslation {
  nameFr: string;
  nameAr: string;
  instructionsFr: string;
  instructionsAr: string;
}

const exerciseTranslations: ReadonlyMap<string, ExerciseTranslation> = new Map([
  [
    "Push-up",
    {
      nameFr: "Pompe",
      nameAr: "تمرين الضغط",
      instructionsFr:
        "Placez les mains un peu plus écartées que les épaules. Contractez le centre du corps, descendez la poitrine vers le sol puis repoussez. Gardez le corps aligné; posez les genoux si nécessaire.",
      instructionsAr:
        "ضع يديك أوسع قليلًا من الكتفين. شدّ عضلات الجذع، واخفض صدرك نحو الأرض ثم ادفع للأعلى. حافظ على استقامة جسمك، ويمكنك الاستناد إلى الركبتين عند الحاجة.",
    },
  ],
  [
    "Incline push-up",
    {
      nameFr: "Pompe inclinée",
      nameAr: "تمرين الضغط المائل",
      instructionsFr:
        "Posez les mains sur une surface stable et surélevée. Gardez le corps aligné, descendez la poitrine vers les mains puis repoussez.",
      instructionsAr:
        "ضع يديك على سطح ثابت ومرتفع. حافظ على استقامة جسمك، واخفض صدرك نحو يديك ثم ادفع للعودة.",
    },
  ],
  [
    "Pike push-up",
    {
      nameFr: "Pompe en V inversé",
      nameAr: "ضغط وضعية الحوض المرتفع",
      instructionsFr:
        "Levez les hanches pour former un V inversé. Pliez les coudes pour descendre la tête entre les mains, puis repoussez. Commencez avec une amplitude réduite.",
      instructionsAr:
        "ارفع الوركين لتشكيل حرف V مقلوب. اثنِ المرفقين لخفض الرأس بين اليدين ثم ادفع للأعلى. ابدأ بمدى حركة صغير.",
    },
  ],
  [
    "Dumbbell floor press",
    {
      nameFr: "Développé au sol avec haltères",
      nameAr: "ضغط الدمبل من الأرض",
      instructionsFr:
        "Allongez-vous, genoux fléchis, et tenez les haltères au-dessus de la poitrine. Descendez doucement les coudes jusqu’au sol puis poussez sans verrouiller les bras.",
      instructionsAr:
        "استلقِ مع ثني الركبتين، وامسك الدمبل فوق الصدر. اخفض المرفقين برفق حتى الأرض ثم ادفع دون قفل الذراعين.",
    },
  ],
  [
    "Dumbbell shoulder press",
    {
      nameFr: "Développé épaules avec haltères",
      nameAr: "ضغط الكتف بالدمبل",
      instructionsFr:
        "Tenez-vous droit, haltères à hauteur des épaules. Gainez le ventre et poussez au-dessus de la tête. Redescendez lentement sans cambrer le dos.",
      instructionsAr:
        "قف مستقيمًا والدمبل عند مستوى الكتفين. شدّ البطن وادفع الأوزان فوق الرأس. اخفضها ببطء دون تقويس الظهر.",
    },
  ],
  [
    "Dumbbell lateral raise",
    {
      nameFr: "Élévation latérale avec haltères",
      nameAr: "رفع جانبي بالدمبل",
      instructionsFr:
        "Tenez des haltères légers près des cuisses, coudes souples. Levez les bras jusqu’à hauteur des épaules puis redescendez lentement sans hausser les épaules.",
      instructionsAr:
        "أمسك دمبل خفيفًا بجانب الفخذين مع ثني بسيط للمرفقين. ارفع الذراعين حتى مستوى الكتفين ثم اخفضهما ببطء دون رفع الكتفين.",
    },
  ],
  [
    "Band chest press",
    {
      nameFr: "Développé poitrine avec élastique",
      nameAr: "ضغط الصدر بشريط المقاومة",
      instructionsFr:
        "Fixez l’élastique derrière vous à hauteur de poitrine. Avancez, gainez le corps et poussez les mains vers l’avant. Revenez lentement et vérifiez l’ancrage.",
      instructionsAr:
        "ثبّت الشريط خلفك عند مستوى الصدر. تقدّم للأمام، وشدّ الجذع وادفع يديك إلى الأمام. عد ببطء وتأكد من ثبات نقطة التثبيت.",
    },
  ],
  [
    "Band overhead press",
    {
      nameFr: "Développé au-dessus de la tête avec élastique",
      nameAr: "ضغط فوق الرأس بشريط المقاومة",
      instructionsFr:
        "Placez-vous sur le centre de l’élastique et tenez ses extrémités aux épaules. Poussez vers le haut en gardant le dos neutre, puis redescendez avec contrôle.",
      instructionsAr:
        "قف على منتصف الشريط وأمسك طرفيه عند الكتفين. ادفع للأعلى مع الحفاظ على وضع محايد للظهر، ثم اخفض ببطء وتحكم.",
    },
  ],
  [
    "Barbell bench press",
    {
      nameFr: "Développé couché à la barre",
      nameAr: "ضغط البنش بالبار",
      instructionsFr:
        "Allongez-vous sur le banc, pieds au sol. Avec un pareur ou des sécurités, descendez la barre vers le bas de la poitrine puis poussez. Stabilisez les omoplates.",
      instructionsAr:
        "استلقِ على المقعد وثبّت قدميك بالأرض. استخدم مساعدًا أو حواجز أمان، واخفض البار إلى أسفل الصدر ثم ادفع. ثبّت لوحي الكتف.",
    },
  ],
  [
    "Cable triceps pushdown",
    {
      nameFr: "Extension triceps à la poulie",
      nameAr: "دفع الكابل للعضلة ثلاثية الرؤوس",
      instructionsFr:
        "Gardez les coudes près du corps. Poussez la poignée vers le bas jusqu’à presque tendre les bras, puis remontez lentement sans bouger les bras supérieurs.",
      instructionsAr:
        "أبقِ المرفقين بجانب الجسم. ادفع المقبض للأسفل حتى تقترب الذراعان من الاستقامة، ثم ارفعه ببطء مع تثبيت أعلى الذراعين.",
    },
  ],
  [
    "Prone W raise",
    {
      nameFr: "Élévation en W allongé sur le ventre",
      nameAr: "رفع الذراعين بشكل W من الانبطاح",
      instructionsFr:
        "Allongez-vous sur le ventre, bras pliés en W. Soulevez légèrement les mains et les coudes en rapprochant les omoplates, puis redescendez. Gardez la nuque neutre.",
      instructionsAr:
        "استلقِ على بطنك واثنِ الذراعين على شكل W. ارفع اليدين والمرفقين قليلًا مع ضم لوحي الكتف ثم اخفضهما. حافظ على استقامة الرقبة.",
    },
  ],
  [
    "Reverse snow angel",
    {
      nameFr: "Ange inversé au sol",
      nameAr: "ملاك الثلج العكسي",
      instructionsFr:
        "Allongez-vous sur le ventre et décollez légèrement les bras. Balayez-les lentement des hanches vers le haut puis revenez, sans trop soulever la poitrine.",
      instructionsAr:
        "استلقِ على بطنك وارفع الذراعين قليلًا. حرّكهما ببطء من الوركين إلى الأعلى ثم أعدهما، مع تجنب رفع الصدر كثيرًا.",
    },
  ],
  [
    "Prone back extension",
    {
      nameFr: "Extension du dos au sol",
      nameAr: "تمديد الظهر من وضعية الانبطاح",
      instructionsFr:
        "Allongez-vous sur le ventre, mains près de la tête. Soulevez doucement la poitrine de quelques centimètres, marquez une pause puis redescendez sans douleur.",
      instructionsAr:
        "استلقِ على بطنك وضع يديك قرب الرأس. ارفع الصدر قليلًا برفق، وتوقف لحظة ثم اخفضه. تجنب أي حركة مؤلمة.",
    },
  ],
  [
    "Dumbbell bent-over row",
    {
      nameFr: "Rowing penché avec haltères",
      nameAr: "تجديف الدمبل بانحناء الجذع",
      instructionsFr:
        "Basculez les hanches en gardant le dos plat. Tirez les haltères vers les hanches, coudes près du corps, puis redescendez sans élan.",
      instructionsAr:
        "ادفع الوركين للخلف مع إبقاء الظهر مستقيمًا. اسحب الدمبل نحو الوركين والمرفقان قريبان من الجسم، ثم اخفضهما دون تأرجح.",
    },
  ],
  [
    "Dumbbell biceps curl",
    {
      nameFr: "Curl biceps avec haltères",
      nameAr: "ثني الذراع للبايسبس بالدمبل",
      instructionsFr:
        "Tenez-vous droit, coudes près du torse. Remontez les haltères vers les épaules puis redescendez lentement sans bouger les épaules ni les hanches.",
      instructionsAr:
        "قف مستقيمًا وأبقِ المرفقين قرب الجذع. ارفع الدمبل نحو الكتفين ثم اخفضه ببطء دون تحريك الكتفين أو الوركين.",
    },
  ],
  [
    "Dumbbell reverse fly",
    {
      nameFr: "Oiseau buste penché avec haltères",
      nameAr: "رفرفة خلفية بالدمبل مع انحناء الجذع",
      instructionsFr:
        "Penchez-vous en gardant le dos neutre et les coudes souples. Écartez les haltères sur les côtés, rapprochez les omoplates puis redescendez.",
      instructionsAr:
        "انحنِ مع إبقاء الظهر محايدًا والمرفقين مثنيين قليلًا. ارفع الدمبل إلى الجانبين، وضم لوحي الكتف ثم اخفضهما.",
    },
  ],
  [
    "Banded standing row",
    {
      nameFr: "Rowing debout avec élastique",
      nameAr: "تجديف واقف بشريط المقاومة",
      instructionsFr:
        "Fixez l’élastique à hauteur de poitrine et tenez-vous face à lui, bras tendus. Tirez les coudes en arrière puis revenez lentement en gardant le buste stable.",
      instructionsAr:
        "ثبّت الشريط عند مستوى الصدر وقف مواجهًا له وذراعاك ممدودتان. اسحب المرفقين للخلف ثم عد ببطء مع تثبيت الجذع.",
    },
  ],
  [
    "Band pull-apart",
    {
      nameFr: "Écarté avec élastique",
      nameAr: "فتح الذراعين بشريط المقاومة",
      instructionsFr:
        "Tenez l’élastique devant la poitrine, coudes souples. Écartez les mains et rapprochez les omoplates, puis revenez avec contrôle.",
      instructionsAr:
        "أمسك الشريط أمام الصدر مع ثني بسيط للمرفقين. باعد بين اليدين وضم لوحي الكتف ثم عد بتحكم.",
    },
  ],
  [
    "Band biceps curl",
    {
      nameFr: "Curl biceps avec élastique",
      nameAr: "ثني الذراع للبايسبس بشريط المقاومة",
      instructionsFr:
        "Placez-vous sur le centre de l’élastique. Gardez les coudes près du corps, remontez les mains puis redescendez lentement.",
      instructionsAr:
        "قف على منتصف الشريط. أبقِ المرفقين بجانب الجسم، وارفع اليدين ثم اخفضهما ببطء.",
    },
  ],
  [
    "Lat pulldown",
    {
      nameFr: "Tirage vertical",
      nameAr: "السحب العلوي",
      instructionsFr:
        "Asseyez-vous et bloquez les cuisses sous les supports. Tirez la barre vers le haut de la poitrine, épaules basses, puis remontez sans tirer derrière la tête.",
      instructionsAr:
        "اجلس وثبّت الفخذين أسفل الوسادات. اسحب البار إلى أعلى الصدر مع إبقاء الكتفين منخفضين، ثم أعده دون سحبه خلف الرأس.",
    },
  ],
  [
    "Seated cable row",
    {
      nameFr: "Tirage horizontal à la poulie",
      nameAr: "التجديف بالكابل جلوسًا",
      instructionsFr:
        "Asseyez-vous droit, genoux légèrement fléchis. Tirez la poignée vers l’abdomen en rapprochant les omoplates, puis tendez les bras sans arrondir le dos.",
      instructionsAr:
        "اجلس مستقيمًا مع ثني الركبتين قليلًا. اسحب المقبض نحو البطن مع ضم لوحي الكتف، ثم مد الذراعين دون تدوير الظهر.",
    },
  ],
  [
    "Bodyweight squat",
    {
      nameFr: "Squat au poids du corps",
      nameAr: "قرفصاء بوزن الجسم",
      instructionsFr:
        "Écartez les pieds à largeur d’épaules. Descendez les hanches en gardant les genoux alignés avec les orteils, puis poussez sur tout le pied pour vous relever.",
      instructionsAr:
        "قف والقدمان بعرض الكتفين. اخفض الوركين مع محاذاة الركبتين لأصابع القدم، ثم ادفع بكامل القدم للوقوف.",
    },
  ],
  [
    "Reverse lunge",
    {
      nameFr: "Fente arrière",
      nameAr: "اندفاع خلفي",
      instructionsFr:
        "Reculez un pied et fléchissez les deux genoux. Gardez le talon avant au sol et le buste droit, puis poussez sur le pied avant et alternez.",
      instructionsAr:
        "أرجع قدمًا للخلف واثنِ الركبتين. أبقِ كعب القدم الأمامية على الأرض والجذع مستقيمًا، ثم ادفع بالقدم الأمامية وبدّل الجانبين.",
    },
  ],
  [
    "Glute bridge",
    {
      nameFr: "Pont fessier",
      nameAr: "جسر الأرداف",
      instructionsFr:
        "Allongez-vous, genoux pliés et pieds au sol. Gainez le centre du corps, levez les hanches en contractant les fessiers, marquez une pause puis redescendez.",
      instructionsAr:
        "استلقِ مع ثني الركبتين والقدمين على الأرض. شدّ الجذع وارفع الوركين مع قبض الأرداف، وتوقف لحظة ثم اخفضهما.",
    },
  ],
  [
    "Calf raise",
    {
      nameFr: "Élévation des mollets",
      nameAr: "رفع الساقين على أطراف القدم",
      instructionsFr:
        "Tenez-vous près d’un mur pour l’équilibre. Montez sur la pointe des pieds, marquez une pause puis redescendez lentement les talons.",
      instructionsAr:
        "قف قرب الحائط للتوازن. ارتفع على أطراف القدمين، وتوقف لحظة ثم اخفض الكعبين ببطء.",
    },
  ],
  [
    "Dumbbell goblet squat",
    {
      nameFr: "Goblet squat avec haltère",
      nameAr: "قرفصاء غوبلت بالدمبل",
      instructionsFr:
        "Tenez un haltère près de la poitrine. Descendez entre les genoux en gardant les talons au sol et le buste droit, puis relevez-vous.",
      instructionsAr:
        "أمسك دمبل قرب الصدر. اخفض الجسم بين الركبتين مع إبقاء الكعبين على الأرض والجذع مستقيمًا، ثم قف.",
    },
  ],
  [
    "Dumbbell Romanian deadlift",
    {
      nameFr: "Soulevé de terre roumain avec haltères",
      nameAr: "الرفعة الرومانية بالدمبل",
      instructionsFr:
        "Tenez les haltères devant les cuisses, genoux souples. Poussez les hanches en arrière et descendez les poids près des jambes, puis redressez-vous en contractant les fessiers.",
      instructionsAr:
        "أمسك الدمبل أمام الفخذين مع ثني بسيط للركبتين. ادفع الوركين للخلف واخفض الأوزان بمحاذاة الساقين، ثم قف مع قبض الأرداف.",
    },
  ],
  [
    "Dumbbell split squat",
    {
      nameFr: "Squat fendu avec haltères",
      nameAr: "قرفصاء منقسمة بالدمبل",
      instructionsFr:
        "Tenez les haltères le long du corps, pieds décalés. Descendez le genou arrière vers le sol puis poussez sur le pied avant. Répétez des deux côtés.",
      instructionsAr:
        "أمسك الدمبل بجانب الجسم واتخذ وقفة متباعدة. اخفض الركبة الخلفية نحو الأرض ثم ادفع بالقدم الأمامية. كرر على الجانبين.",
    },
  ],
  [
    "Loop band squat",
    {
      nameFr: "Squat avec mini-bande",
      nameAr: "قرفصاء بشريط مقاومة حلقي",
      instructionsFr:
        "Placez la mini-bande au-dessus des genoux. Gardez une légère tension vers l’extérieur en descendant à une profondeur confortable, puis poussez sur les talons pour vous relever.",
      instructionsAr:
        "ضع الشريط فوق الركبتين. حافظ على شد خفيف للخارج أثناء النزول لمدى مريح، ثم ادفع بالكعبين للوقوف.",
    },
  ],
  [
    "Band glute kickback",
    {
      nameFr: "Extension de hanche avec élastique",
      nameAr: "دفع الساق للخلف بشريط المقاومة",
      instructionsFr:
        "Placez l’élastique autour des chevilles et tenez un support. Gardez le buste immobile, poussez une jambe vers l’arrière puis revenez. Changez de côté.",
      instructionsAr:
        "ضع الشريط حول الكاحلين وتمسك بدعامة. ثبّت الجذع ومدّ إحدى الساقين للخلف ثم أعدها. كرر للجانب الآخر.",
    },
  ],
  [
    "Barbell back squat",
    {
      nameFr: "Squat arrière à la barre",
      nameAr: "قرفصاء خلفية بالبار",
      instructionsFr:
        "Utilisez un rack avec des sécurités et placez la barre sur le haut du dos. Gainez-vous, descendez à une profondeur confortable puis remontez en gardant les genoux alignés.",
      instructionsAr:
        "استخدم حاملًا مع حواجز أمان وضع البار أعلى الظهر. شدّ الجذع، وانزل إلى عمق مريح ثم قف مع محاذاة الركبتين.",
    },
  ],
  [
    "Leg press",
    {
      nameFr: "Presse à cuisses",
      nameAr: "ضغط الأرجل",
      instructionsFr:
        "Placez les pieds à largeur d’épaules sur la plateforme. Descendez jusqu’à une flexion confortable sans arrondir le bas du dos, puis repoussez sans verrouiller les genoux.",
      instructionsAr:
        "ضع القدمين بعرض الكتفين على المنصة. اخفضها حتى تنثني الركبتان براحة دون تدوير أسفل الظهر، ثم ادفع دون قفل الركبتين.",
    },
  ],
  [
    "Seated leg curl",
    {
      nameFr: "Leg curl assis",
      nameAr: "ثني الأرجل جلوسًا",
      instructionsFr:
        "Réglez la machine pour aligner les genoux avec son axe. Ramenez les talons vers le bas, marquez une pause puis revenez lentement.",
      instructionsAr:
        "اضبط الجهاز بحيث تتوازى الركبتان مع محور الدوران. اسحب الكعبين للأسفل، وتوقف لحظة ثم عد ببطء.",
    },
  ],
  [
    "Plank",
    {
      nameFr: "Planche",
      nameAr: "تمرين البلانك",
      instructionsFr:
        "Placez les avant-bras sous les épaules. Gardez les hanches alignées et le corps droit. Respirez régulièrement et arrêtez avant que le bas du dos ne s’affaisse.",
      instructionsAr:
        "ضع الساعدين أسفل الكتفين. حافظ على استقامة الجسم وثبات الوركين. تنفس بانتظام وتوقف قبل أن يهبط أسفل الظهر.",
    },
  ],
  [
    "Dead bug",
    {
      nameFr: "Dead bug",
      nameAr: "تمرين الحشرة الميتة",
      instructionsFr:
        "Allongez-vous, bras levés et genoux fléchis à 90°. Tendez lentement le bras et la jambe opposés en gardant le dos plaqué. Alternez.",
      instructionsAr:
        "استلقِ وارفع الذراعين واثنِ الركبتين بزاوية 90 درجة. مدّ الذراع والساق المتعاكستين ببطء مع إبقاء الظهر ملاصقًا للأرض. بدّل الجانبين.",
    },
  ],
  [
    "Mountain climber",
    {
      nameFr: "Grimpeur",
      nameAr: "تسلق الجبل",
      instructionsFr:
        "Commencez en planche haute. Ramenez un genou vers la poitrine, revenez puis alternez. Gardez les hanches stables et choisissez un rythme maîtrisé.",
      instructionsAr:
        "ابدأ بوضعية البلانك العالية. قرّب ركبة نحو الصدر ثم أعدها وبدّل. حافظ على ثبات الوركين واختر سرعة يمكنك التحكم بها.",
    },
  ],
  [
    "Side plank",
    {
      nameFr: "Planche latérale",
      nameAr: "البلانك الجانبي",
      instructionsFr:
        "Allongez-vous sur le côté, coude sous l’épaule. Levez les hanches et gardez le corps aligné. Répétez de l’autre côté; fléchissez les genoux pour faciliter.",
      instructionsAr:
        "استلقِ على جانبك وضع المرفق أسفل الكتف. ارفع الوركين وحافظ على استقامة الجسم. كرر للجانب الآخر، ويمكن ثني الركبتين لتسهيل التمرين.",
    },
  ],
  [
    "Incline dumbbell press",
    {
      nameFr: "Développé incliné avec haltères",
      nameAr: "ضغط مائل بالدمبل",
      instructionsFr:
        "Réglez le banc sur une faible inclinaison et tenez les haltères aux épaules. Poussez avec contrôle, puis descendez jusqu’à ce que les coudes passent légèrement sous le torse.",
      instructionsAr:
        "اضبط المقعد على ميل بسيط وأمسك الدمبل عند الكتفين. ادفع بتحكم ثم اخفض حتى يصبح المرفقان أسفل الجذع قليلًا.",
    },
  ],
  [
    "Machine chest press",
    {
      nameFr: "Presse pectorale guidée",
      nameAr: "ضغط الصدر على الجهاز",
      instructionsFr:
        "Réglez le siège pour placer les poignées à hauteur de poitrine. Gardez le dos contre le dossier, poussez sans verrouiller les coudes puis revenez lentement.",
      instructionsAr:
        "اضبط المقعد لتكون المقابض عند مستوى منتصف الصدر. أسند ظهرك إلى الوسادة وادفع دون قفل المرفقين ثم عد ببطء.",
    },
  ],
  [
    "Cable fly",
    {
      nameFr: "Écarté à la poulie",
      nameAr: "تفتيح الصدر بالكابل",
      instructionsFr:
        "Placez-vous entre les poulies, poignées réglées en hauteur, coudes souples. Rapprochez les mains devant la poitrine puis ouvrez avec contrôle.",
      instructionsAr:
        "قف بين عمودي الكابل واضبط المقابض عاليًا مع ثني بسيط للمرفقين. قرّب اليدين أمام الصدر ثم افتحهما بتحكم.",
    },
  ],
  [
    "Pec deck",
    {
      nameFr: "Machine pec deck",
      nameAr: "جهاز تفتيح الصدر",
      instructionsFr:
        "Réglez le siège pour aligner les poignées avec le milieu de la poitrine. Dos contre le dossier, rapprochez les bras puis revenez lentement.",
      instructionsAr:
        "اضبط المقعد لمحاذاة المقابض مع منتصف الصدر. أسند ظهرك وقرّب الذراعين ثم عد ببطء.",
    },
  ],
  [
    "Machine shoulder press",
    {
      nameFr: "Développé épaules à la machine",
      nameAr: "ضغط الكتف على الجهاز",
      instructionsFr:
        "Réglez les poignées près de la hauteur des épaules et appuyez le dos contre le dossier. Poussez sans hausser les épaules, puis redescendez.",
      instructionsAr:
        "اضبط المقابض قرب مستوى الكتفين وأسند ظهرك. ادفع دون رفع الكتفين ثم اخفض المقابض بتحكم.",
    },
  ],
  [
    "Cable lateral raise",
    {
      nameFr: "Élévation latérale à la poulie",
      nameAr: "رفع جانبي بالكابل",
      instructionsFr:
        "Placez-vous de côté près d’une poulie basse et tenez la poignée avec la main opposée. Levez jusqu’à hauteur d’épaule, coude souple, puis redescendez.",
      instructionsAr:
        "قف جانبًا قرب بكرة منخفضة وأمسك المقبض باليد البعيدة. ارفع الذراع حتى مستوى الكتف مع ثني بسيط للمرفق ثم اخفضها.",
    },
  ],
  [
    "Bent-over barbell row",
    {
      nameFr: "Rowing barre buste penché",
      nameAr: "تجديف البار مع انحناء الجذع",
      instructionsFr:
        "Basculez les hanches, dos plat, et tenez la barre juste à l’extérieur des genoux. Tirez vers les côtes basses puis redescendez sans arrondir le dos.",
      instructionsAr:
        "انحنِ من الوركين مع استقامة الظهر وأمسك البار خارج الركبتين قليلًا. اسحبه نحو أسفل الأضلاع ثم اخفضه دون تدوير الظهر.",
    },
  ],
  [
    "Straight-arm pulldown",
    {
      nameFr: "Tirage bras tendus",
      nameAr: "سحب الكابل والذراعان مستقيمتان",
      instructionsFr:
        "Tenez-vous face à une poulie haute, bras presque tendus. Tirez la barre en arc vers les cuisses, puis remontez jusqu’à une extension confortable des épaules.",
      instructionsAr:
        "قف مقابل بكرة عالية والذراعان شبه مستقيمتين. اسحب البار بقوس نحو الفخذين ثم ارفعه حتى تمدد مريح للكتفين.",
    },
  ],
  [
    "Machine reverse fly",
    {
      nameFr: "Oiseau à la machine",
      nameAr: "رفرفة خلفية على الجهاز",
      instructionsFr:
        "Réglez les poignées à hauteur des épaules et placez la poitrine contre le support. Ouvrez les bras avec les coudes légèrement fléchis puis revenez lentement.",
      instructionsAr:
        "اضبط المقابض عند مستوى الكتفين وأسند الصدر إلى الوسادة. افتح الذراعين مع ثني بسيط للمرفقين ثم عد ببطء.",
    },
  ],
  [
    "Chest-supported machine row",
    {
      nameFr: "Rowing guidé avec appui poitrine",
      nameAr: "تجديف الجهاز مع دعم الصدر",
      instructionsFr:
        "Réglez le siège pour placer les poignées près du bas de la poitrine. Appuyez le torse, tirez les poignées vers vous puis tendez lentement les bras.",
      instructionsAr:
        "اضبط المقعد لتكون المقابض قرب أسفل الصدر. أسند صدرك، واسحب المقابض نحوك ثم مدّ الذراعين ببطء.",
    },
  ],
  [
    "Barbell curl",
    {
      nameFr: "Curl à la barre",
      nameAr: "ثني الذراع بالبار",
      instructionsFr:
        "Tenez-vous droit, prise en supination à largeur d’épaules. Remontez la barre vers les épaules, coudes près du corps, puis redescendez lentement.",
      instructionsAr:
        "قف مستقيمًا وأمسك البار بقبضة سفلية بعرض الكتفين. ارفعه نحو الكتفين مع تثبيت المرفقين قرب الجسم ثم اخفضه ببطء.",
    },
  ],
  [
    "EZ-bar curl",
    {
      nameFr: "Curl à la barre EZ",
      nameAr: "ثني الذراع ببار EZ",
      instructionsFr:
        "Tenez les poignées inclinées de la barre EZ, coudes près du torse. Remontez sans élan puis redescendez avec contrôle.",
      instructionsAr:
        "أمسك المقابض المائلة لبار EZ وأبقِ المرفقين قرب الجذع. ارفع دون تأرجح ثم اخفض بتحكم.",
    },
  ],
  [
    "Cable curl",
    {
      nameFr: "Curl à la poulie",
      nameAr: "ثني الذراع بالكابل",
      instructionsFr:
        "Faites face à une poulie basse, prise en supination, coudes le long du corps. Ramenez la poignée vers les épaules puis tendez lentement les bras.",
      instructionsAr:
        "قف مقابل بكرة منخفضة بقبضة سفلية وأبقِ المرفقين بجانب الجسم. اسحب المقبض نحو الكتفين ثم مدّ الذراعين ببطء.",
    },
  ],
  [
    "Leg extension",
    {
      nameFr: "Extension des jambes",
      nameAr: "تمديد الأرجل على الجهاز",
      instructionsFr:
        "Réglez le coussin au-dessus des chevilles. Tendez les genoux en douceur, marquez une pause sans les verrouiller puis redescendez avec contrôle.",
      instructionsAr:
        "اضبط الوسادة فوق الكاحلين. مدّ الركبتين بسلاسة وتوقف لحظة دون قفلهما ثم اخفض الوزن بتحكم.",
    },
  ],
  [
    "Hack squat",
    {
      nameFr: "Hack squat",
      nameAr: "هاك سكوات",
      instructionsFr:
        "Placez les épaules et le dos contre les coussins, pieds à largeur d’épaules. Descendez à une profondeur confortable puis poussez sur tout le pied.",
      instructionsAr:
        "ضع الكتفين والظهر على الوسادات والقدمين بعرض الكتفين. انزل إلى عمق مريح ثم ادفع بكامل القدم.",
    },
  ],
  [
    "Smith machine squat",
    {
      nameFr: "Squat à la machine Smith",
      nameAr: "قرفصاء على جهاز سميث",
      instructionsFr:
        "Placez la barre sur le haut du dos, pieds légèrement en avant. Gainez-vous, descendez en gardant les genoux alignés avec les orteils puis remontez.",
      instructionsAr:
        "ضع البار أعلى الظهر والقدمين أمام الجسم قليلًا. شدّ الجذع وانزل مع محاذاة الركبتين لأصابع القدم ثم قف.",
    },
  ],
  [
    "Lying leg curl",
    {
      nameFr: "Leg curl allongé",
      nameAr: "ثني الأرجل من الاستلقاء",
      instructionsFr:
        "Allongez-vous face au sol, chevilles sous le coussin. Ramenez les talons vers les fessiers sans lever les hanches puis redescendez lentement.",
      instructionsAr:
        "استلقِ على بطنك وضع الكاحلين أسفل الوسادة. قرّب الكعبين نحو الأرداف دون رفع الوركين ثم اخفضهما ببطء.",
    },
  ],
  [
    "Kettlebell swing",
    {
      nameFr: "Swing avec kettlebell",
      nameAr: "أرجحة الكيتل بيل",
      instructionsFr:
        "Pieds à largeur d’épaules, basculez les hanches pour saisir la kettlebell. Poussez les hanches vers l’avant pour la balancer à hauteur de poitrine, puis guidez-la entre les jambes.",
      instructionsAr:
        "قف والقدمان بعرض الكتفين وادفع الوركين للخلف لالتقاط الكيتل بيل. ادفع الوركين للأمام لتأرجحها حتى الصدر، ثم أعدها بين الساقين.",
    },
  ],
]);

const muscleKeys = new Map<string, string>([
  ["Chest", "muscles.chest"],
  ["Triceps", "muscles.triceps"],
  ["Shoulders", "muscles.shoulders"],
  ["Side shoulders", "muscles.sideShoulders"],
  ["Upper back", "muscles.upperBack"],
  ["Rear shoulders", "muscles.rearShoulders"],
  ["Back extensors", "muscles.backExtensors"],
  ["Glutes", "muscles.glutes"],
  ["Lats", "muscles.lats"],
  ["Biceps", "muscles.biceps"],
  ["Quads", "muscles.quads"],
  ["Hamstrings", "muscles.hamstrings"],
  ["Calves", "muscles.calves"],
  ["Abdominals", "muscles.abdominals"],
  ["Core", "muscles.core"],
  ["Deep core", "muscles.deepCore"],
  ["Hip flexors", "muscles.hipFlexors"],
  ["Obliques", "muscles.obliques"],
  ["Quadriceps", "muscles.quadriceps"],
  ["Upper chest", "muscles.upperChest"],
]);

const valueKeys = new Map<string, string>([
  ["Muscle Building", "values.goals.muscleBuilding"],
  ["Weight Loss", "values.goals.weightLoss"],
  ["Strength", "values.goals.strength"],
  ["General Fitness", "values.goals.generalFitness"],
  ["Beginner", "values.levels.beginner"],
  ["Intermediate", "values.levels.intermediate"],
  ["Advanced", "values.levels.advanced"],
  ["Home", "values.locations.home"],
  ["Gym", "values.locations.gym"],
  ["Bodyweight only", "values.equipmentOptions.bodyweight"],
  ["Dumbbells", "values.equipmentOptions.dumbbells"],
  ["Resistance bands", "values.equipmentOptions.bands"],
  ["Full home equipment", "values.equipmentOptions.fullHome"],
  ["Barbell", "values.exerciseEquipment.barbell"],
  ["Cable machine", "values.exerciseEquipment.cable"],
  ["Chest press machine", "values.exerciseEquipment.chestPress"],
  ["EZ-bar", "values.exerciseEquipment.ezBar"],
  ["Hack squat machine", "values.exerciseEquipment.hackSquat"],
  ["Kettlebell", "values.exerciseEquipment.kettlebell"],
  ["Leg curl machine", "values.exerciseEquipment.legCurl"],
  ["Leg extension machine", "values.exerciseEquipment.legExtension"],
  ["Leg press machine", "values.exerciseEquipment.legPress"],
  ["Loop resistance band", "values.exerciseEquipment.loopBand"],
  ["Pec deck", "values.exerciseEquipment.pecDeck"],
  ["Resistance band", "values.exerciseEquipment.resistanceBand"],
  ["Reverse fly machine", "values.exerciseEquipment.reverseFly"],
  ["Seated row machine", "values.exerciseEquipment.seatedRow"],
  ["Shoulder press machine", "values.exerciseEquipment.shoulderPress"],
  ["Smith machine", "values.exerciseEquipment.smithMachine"],
  ["Bodyweight", "values.exerciseEquipment.bodyweight"],
  ["Equipment not specified", "values.exerciseEquipment.unspecified"],
]);

const splitKeys = new Map<string, string>([
  ["Full Body", "split.fullBody"],
  ["Upper Body", "split.upperBody"],
  ["Lower Body", "split.lowerBody"],
  ["Push", "split.push"],
  ["Pull", "split.pull"],
  ["Legs", "split.legs"],
  ["Core", "split.core"],
  ["Rest Day", "split.rest"],
]);

export function translateFitPlanValue(value: string): string {
  const key = valueKeys.get(value);
  return key === undefined ? value : i18n.t(key);
}

export function translateWorkoutSplit(value: string): string {
  const key = splitKeys.get(value);
  return key === undefined ? value : i18n.t(key);
}

export function translateWorkoutDay(value: string, language: AppLanguage): string {
  if (value === "Rest Day") {
    return i18n.t("plan.restDay");
  }
  const dayNumber = value.replace("Day ", "");
  if (dayNumber === value || Number.isNaN(Number(dayNumber))) {
    return value;
  }
  return i18n.t("plan.day", {
    number: formatLocalizedNumber(Number(dayNumber), language),
  });
}

export function localizeDigits(value: string, language: AppLanguage): string {
  return value.replaceAll(/\d+/gu, (digits) =>
    formatLocalizedNumber(Number(digits), language),
  );
}

export function translateExerciseName(name: string, language: AppLanguage): string {
  const translation = exerciseTranslations.get(name);
  if (translation === undefined || language === "en") {
    return name;
  }
  return language === "fr" ? translation.nameFr : translation.nameAr;
}

export function translateExerciseInstructions(
  instructions: string,
  name: string,
  language: AppLanguage,
): string {
  const translation = exerciseTranslations.get(name);
  if (translation === undefined || language === "en") {
    return instructions;
  }
  return language === "fr" ? translation.instructionsFr : translation.instructionsAr;
}

export function translateExerciseMuscles(muscles: string, language: AppLanguage): string {
  if (language === "en") {
    return muscles;
  }
  return muscles
    .split(" · ")
    .map((muscle) => {
      const key = muscleKeys.get(muscle);
      return key === undefined ? muscle : i18n.t(key);
    })
    .join(" · ");
}

export function localizeExercise(exercise: Exercise, language: AppLanguage): Exercise {
  return {
    ...exercise,
    name: translateExerciseName(exercise.name, language),
    muscles: translateExerciseMuscles(exercise.muscles, language),
    instructions: translateExerciseInstructions(exercise.instructions, exercise.name, language),
  };
}
