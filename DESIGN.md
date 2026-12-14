---
name: كافيه القمة (Al-Qama)
description: نظام تصميم واحد لكاشير القمة ومنيو الـ QR. ليل أسود وذهب، عربي من اليمين لليسار، خط كبير وواضح.
colors:
  night: "#0b0806"
  night-menu: "#080605"
  card: "#17110b"
  card-raised: "#21180f"
  field: "#0f0b07"
  header: "#0e0a07"
  gold: "#d4ad5c"
  gold-light: "#f5e2a8"
  gold-deep: "#94702e"
  ink: "#f7f0e3"
  mute: "#b9a888"
  line: "rgba(212,173,92,.32)"
  ok: "#5cc98a"
  warn: "#f0b44c"
  bad: "#ef6b5b"
  on-gold: "#1a1208"
typography:
  display-menu:
    fontFamily: "Amiri, serif"
    fontSize: "clamp(46px,14vw,70px)"
    fontWeight: 700
    lineHeight: 1.15
  headline:
    fontFamily: "Amiri, serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.2
  script:
    fontFamily: "Great Vibes, cursive"
    fontSize: "26px"
    lineHeight: 1.05
  money-hero:
    fontFamily: "Cairo, Tahoma, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1.1
    fontFeature: "tnum"
  title:
    fontFamily: "Cairo, Tahoma, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    lineHeight: 1.3
  body:
    fontFamily: "Cairo, Tahoma, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  body-menu:
    fontFamily: "Cairo, Tahoma, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Cairo, Tahoma, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.35
  label-min:
    fontFamily: "Cairo, Tahoma, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.3
rounded:
  sm: "10px"
  md: "12px"
  lg: "14px"
  card-menu: "26px"
  pill: "99px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "14px"
  lg: "18px"
  xl: "26px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.on-gold}"
    rounded: "{rounded.md}"
    height: "48px"
  button-secondary:
    backgroundColor: "{colors.card-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "48px"
  button-danger:
    backgroundColor: "#3a1512"
    textColor: "#ffb3a8"
    rounded: "{rounded.md}"
    height: "48px"
  input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "48px"
  chip:
    backgroundColor: "{colors.card}"
    textColor: "{colors.gold-light}"
    rounded: "{rounded.pill}"
    height: "44px"
  table-busy:
    backgroundColor: "#33250f"
    textColor: "{colors.gold-light}"
    rounded: "{rounded.lg}"
---

# Design System: كافيه القمة

هذا الملف هو المرجع الوحيد لشكل الكاشير (`cashier/index.html`) ومنيو الـ QR (`index.html`). الألوان والخطوط معتمدة من هوية الكافيه، فلا تتغيّر إلا بطلب صريح من حسين.

## Overview

**Creative North Star: «بار ذهبي بالليل»**

نفس العالم على الشاشتين: سطح أسود دافي مثل خشب البار بالليل، وذهب يلمع بس على الأشياء المهمة. المنيو هو الواجهة الفاخرة للزبون (زخرفة، Amiri، إطارات ذهبية). الكاشير هو نفس البار من ورا الكاونتر: نفس الألوان والخط، بس بدون زخرفة، لأن الكاشير يشتغل بسرعة وبإيد وحدة وقت الزحمة.

- الكاشير = **Operate**: سرعة، أرقام واضحة، أزرار كبيرة، ولا شي يلهي.
- المنيو = **Read/Persuade**: يقرا الزبون الأسعار براحة، وبعدها الفخامة.

**Key Characteristics:**
- عربي أولاً، من اليمين لليسار. الأرقام والعملة تنقرا صح دائماً (`<bdi>`، `direction:ltr` للأرقام بس).
- خط Cairo على الشاشتين، محمّل فعلاً (المنيو من Google Fonts، والكاشير من ملفات محلية تشتغل بدون نت).
- خط كبير: النص الأساسي 16px بالكاشير و17px بالمنيو، وماكو أي نص أصغر من 13px.
- كل زر يندگ عليه 44px على الأقل، والأزرار الأساسية 48px.

## Colors

أسود دافي وذهب، والألوان الثانية (أخضر/برتقالي/أحمر) للحالات بس.

### Primary
- **ذهب القمة** (#d4ad5c): الزر الأساسي، الحدود المهمة، الأيقونات، الطاولة المشغولة.
- **ذهب فاتح** (#f5e2a8): أسماء الأصناف، العناوين، الأرقام المهمة على الأسود.
- **ذهب غامق** (#94702e): نهاية التدرّج الذهبي بس.

### Neutral
- **ليل** (#0b0806): خلفية الكاشير. المنيو يستخدم #080605 مع الرخام الذهبي.
- **كارت** (#17110b) و**كارت مرتفع** (#21180f): الكروت والأزرار الثانوية.
- **حقل** (#0f0b07): خلفية الإدخال.
- **حبر** (#f7f0e3): النص الأساسي.
- **باهت** (#b9a888): النص الثانوي. تباينه على الكارت حوالي 7.5:1.

### Status
- **أخضر** (#5cc98a): نجاح، فلوس داخلة، «الباقي للزبون».
- **برتقالي** (#f0b44c): تنبيه طبيعي يحتاج انتباه (الشفت مسدود، طاولة صار لها وقت طويل، جهاز واحد).
- **أحمر** (#ef6b5b): غلط حقيقي أو فلوس ناقصة أو حذف بس.

**The Red Is Expensive Rule.** الأحمر ما ينصرف على حالة طبيعية. إذا الشي مو غلط ومو خسارة، فهو برتقالي أو باهت.

**The Gold Is Earned Rule.** الذهب المليان لزر واحد أساسي بكل شاشة (دفع، فتح شفت، حفظ). الباقي ذهب حدود أو نص.

## Typography

**Body:** Cairo (400/600/700/800) مع Tahoma احتياط. خط عربي هندسي، أرقامه واضحة ومتساوية العرض (`tabular-nums`).
**Display (المنيو بس):** Amiri 700 للعناوين، وGreat Vibes لكلمة Menu والشعار «Good Drinks · Good Mood» بس.

### Hierarchy
- **Money hero** (800، 34px): المطلوب والباقي للزبون وصافي اليوم.
- **Title** (800، 20px): عنوان الشاشة أو الشيت.
- **Body** (400–700، 16px بالكاشير / 17px بالمنيو، line-height 1.55): كل النص العادي.
- **Label** (700، 14px): تسميات الحقول، أسعار الأصناف، معلومات ثانوية.
- **Label-min** (700، 13px): الحد الأدنى المسموح، لأسماء التبويبات والشارات بس.

**The 13px Floor Rule.** ماكو نص أصغر من 13px بأي مكان.

## Layout

- تلفون أولاً (390px)، وبعدين تابلت (700px+) وحاسبة (820px+ السلة جنب المنيو بالكاشير).
- الكاشير: هيدر ثابت فوق (54px)، تبويبات تحت (58px + المنطقة الآمنة)، وزر الدفع بمنطقة الإبهام تحت.
- المسافات: 6 / 10 / 14 / 18 / 26px. داخل المجموعة 6–10، بين المجموعات 14–18.
- المنيو: عمود واحد أقصاه 640px، والكروت بينها 18px.
- شريط الأقسام يبقى لاصق فوق لما تنزل (بالكاشير والمنيو).

## Elevation & Depth

الكاشير مسطّح: العمق من الألوان (ليل ← كارت ← كارت مرتفع) والحدود الذهبية الخفيفة، مو من الظلال. الشيتات (النوافذ اللي تطلع من تحت) بس عليها ظل.

**Shadow Vocabulary**
- `0 -10px 40px rgba(0,0,0,.6)`: الشيت اللي يطلع من تحت.
- `0 10px 40px rgba(0,0,0,.55)`: كروت أقسام المنيو.
- توهّج ذهبي (`0 0 18px rgba(245,226,168,.4)`): بالمنيو بس، على شارة القسم. مو بالكاشير.

## Shapes

- زوايا 12px للأزرار والحقول، 14px للكروت والطاولات، 26px لكروت المنيو، و99px للشرائح (chips).
- الحدود 1px بلون `line`. الحالة المختارة = حد ذهبي كامل أو خلفية ذهبية، أبداً مو خط على جهة وحدة.

## Components

### Buttons
- **أساسي:** تدرّج ذهبي (`#f5e2a8 → #d4ad5c`)، نص #1a1208، ارتفاع 48px. واحد بكل شاشة.
- **ثانوي:** كارت مرتفع، نص حبر.
- **شفاف (ghost):** حد ذهبي خفيف.
- **خطر:** خلفية #3a1512، نص #ffb3a8. للإلغاء والحذف بس، وبعيد عن الأزرار العادية.
- **الحالات:** الضغط = `scale(.97)` + إضاءة خفيفة. التركيز = حد ذهبي 2px. المعطّل = شفافية .4.

### Inputs
حقل غامق، حد ذهبي خفيف، 16px (حتى التلفون ما يكبّر الصفحة)، تركيز = حد ذهبي 2px.

### Keypad (الرمز السري)
دائماً `direction:ltr`: 1 2 3 فوق، و C ← 0 → ⌫ تحت، مثل التلفون والصراف. يقبل الكيبورد (أرقام، Backspace، Enter).

### Tiles (أصناف البيع)
كارت بلون القسم، أيقونة خطية، الاسم، والسعر بشارة. عداد الكمية بدائرة ذهبية.

### Tables (الطاولات)
الفارغة: رقم بس بلون باهت. المشغولة: خلفية ذهبية غامقة، الرقم ذهب فاتح، المبلغ والوقت من فتحها. بعد 45 دقيقة: حد برتقالي.

### Sheets
تطلع من تحت بحركة 220ms، `role="dialog"`، وEsc يسكّرها.

### Toast
شريط صغير فوق شريط الدفع، `role="status"`، ما يغطي الأصناف.

### Signature: شارة السعر بالمنيو
طابع ذهبي على صورة القسم، فيه السعر الموحّد. هذا التوقيع الوحيد اللي عليه توهّج.

## Motion

- السرعة: 160ms للضغط، 220ms للشيت والتوست.
- الحركة: `cubic-bezier(.2,.8,.2,1)` (تبطّأ بالنهاية)، بدون نطّ.
- كل حركة تنطفي مع `prefers-reduced-motion`.

## Do's and Don'ts

### Do:
- **Do** خلي كل رقم فلوس بـ `nf()` (فواصل الآلاف)، و«د.ع» للمجاميع اللي تكون وحدها.
- **Do** استخدم `<bdi>` لأرقام الطلبات (`#12`).
- **Do** أيقونات SVG خطية بنفس السمك (1.8) ولون الذهب الفاتح.
- **Do** خلي الطاولات الشاشة الرئيسية دائماً.

### Don't:
- **Don't** تغيّر ألوان أو خطوط الهوية بدون طلب صريح.
- **Don't** تستخدم إيموجي كأيقونات جوّا الكاشير.
- **Don't** تحط نص أصغر من 13px أو زر أصغر من 44px.
- **Don't** تستخدم الأحمر لحالة طبيعية.
- **Don't** تحط توهّج ذهبي بالكاشير.
