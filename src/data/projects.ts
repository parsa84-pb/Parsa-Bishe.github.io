export interface ProjectMetricRow {
  modelOrVariant: string;
  metricA: string;
  metricB: string;
  notes: string;
}

export interface LocalizedProjectContent {
  title: string;
  subtitle: string;
  categoryLabel: string;
  summary: string;
  problem: string;
  architecture: string[];
  tableHeaders: [string, string, string, string];
  resultsTable: ProjectMetricRow[];
  takeaways: string[];
}

export interface CaseStudy {
  slug: string;
  repoName: string;
  repoUrl: string;
  year: string;
  headlineMetric: {
    en: string;
    fa: string;
  };
  stack: string[];
  en: LocalizedProjectContent;
  fa: LocalizedProjectContent;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'fashion-mnist-resnet',
    repoName: 'Fashion-MNIST-MLP_ResNet-Evolution',
    repoUrl: 'https://github.com/parsa84-pb/Fashion-MNIST-MLP_ResNet-Evolution',
    year: '2026',
    headlineMetric: {
      en: '95.20% Test Acc · 0% Drop @ 19.5% Pruned',
      fa: '۹۵٫۲۰٪ دقت تست · ۰٪ افت در هرس ۱۹٫۵٪ کانال',
    },
    stack: ['PyTorch', 'Pre-Act ResNet', 'SE Attention', 'DropPath', 'AdamW'],
    en: {
      title: 'Fashion-MNIST: MLP to Pre-Act ResNet + SE',
      subtitle: 'Empirical architecture evolution, channel correlation analysis, and pruning stress tests',
      categoryLabel: 'Deep Learning & Vision',
      summary:
        'Controlled benchmark across 10,000 Fashion-MNIST test images comparing baseline MLPs against a Pre-Activation ResNet with Squeeze-and-Excitation (SE) attention, plus Pearson-correlation pruning stress tests.',
      problem:
        'Standard MLPs overfit quickly on spatial image structure and break down catastrophically when neurons are pruned. The goal was to measure exact accuracy, F1, and structural redundancy gains when moving from MLPs to residual attention CNNs.',
      architecture: [
        'Generation 1 baselines: Lightweight MLP and Pyramidal MLP with BatchNorm, Dropout, and Early Stopping.',
        'Generation 2 model: Pre-Activation ResNet (BatchNorm + ReLU before convolutions) paired with Squeeze-and-Excitation (SE) channel attention and Stochastic Depth (DropPath).',
        'Optimization: AdamW optimizer, Cosine Annealing learning rate schedule, and Label Smoothing (0.05) over 100 epochs.',
        'Post-training stress test: Computed Pearson correlation matrices on final representations (64 MLP neurons vs. 512 ResNet channels) and progressively zeroed redundant units.',
      ],
      tableHeaders: ['Model', 'Test Accuracy', 'Macro F1', 'Training / Behavior'],
      resultsTable: [
        {
          modelOrVariant: 'Enhanced Lightweight MLP',
          metricA: '87.76%',
          metricB: '0.8779',
          notes: 'Test loss 0.3397 · Early stopped at epoch 17',
        },
        {
          modelOrVariant: 'Enhanced Pyramidal MLP',
          metricA: '89.30%',
          metricB: '0.8929',
          notes: 'Test loss 0.3037 · Severe decay at 31.2% pruned; collapse at 78.1%',
        },
        {
          modelOrVariant: 'Pre-Act ResNet + SE (Ours)',
          metricA: '95.20%',
          metricB: '0.9519',
          notes: '100 epochs · 0.00% accuracy drop after pruning 100/512 channels (19.5%)',
        },
      ],
      takeaways: [
        'Pre-activation residual paths + SE attention cut Shirt vs. T-shirt confusion and pushed Macro-F1 from 0.8929 to 0.9519.',
        'Decentralized 512-channel CNN representations tolerated pruning 100 redundant channels (19.5%) while holding 95.14% accuracy, whereas the 64-neuron MLP degraded sharply past 31.2%.',
        'Includes a single-flag runtime switch (train = False) to load the saved checkpoint and reproduce confusion matrices and pruning curves directly.',
      ],
    },
    fa: {
      title: 'تکامل معماری در Fashion-MNIST: از MLP تا Pre-Act ResNet + SE',
      subtitle: 'بنچمارک تجربی معماری‌ها، تحلیل همبستگی کانال‌ها و تست استرس هرس شبکه',
      categoryLabel: 'یادگیری عمیق و بینایی ماشین',
      summary:
        'مقایسه کنترل‌شده روی ۱۰٬۰۰۰ تصویر تست Fashion-MNIST میان مدل‌های پایه MLP و شبکه Pre-Activation ResNet مجهز به مکانیزم توجه SE، همراه با تست استرس هرس بر پایه ماتریس همبستگی پیرسون.',
      problem:
        'شبکه‌های MLP روی ساختار فضایی تصویر سریع بیش‌برازش (Overfit) می‌شوند و با حذف بخشی از نورون‌ها دچار افت شدید می‌شوند. هدف این آزمایش اندازه‌گیری دقیق بهبود دقت، Macro-F1 و تاب‌آوری ساختاری در گذار به CNNهای رزیدوال بود.',
      architecture: [
        'نسل اول (مدل‌های پایه): Lightweight MLP و Pyramidal MLP با BatchNorm، Dropout و توقف زودهنگام (Early Stopping).',
        'نسل دوم: Pre-Activation ResNet (انتقال BatchNorm و ReLU پیش از کانولوشن) همراه با توجه کانالی Squeeze-and-Excitation (SE) و Stochastic Depth (DropPath).',
        'بهینه‌سازی: AdamW با زمان‌بند Cosine Annealing LR و Label Smoothing (۰٫۰۵) در ۱۰۰ اپاک.',
        'تست استرس هرس: محاسبه ماتریس همبستگی پیرسون روی لایه نهایی (۶۴ نورون MLP در برابر ۵۱۲ کانال ResNet) و صفر کردن تدریجی واحدهای هم‌افزون.',
      ],
      tableHeaders: ['مدل', 'دقت تست', 'Macro F1', 'رفتار آموزش و هرس'],
      resultsTable: [
        {
          modelOrVariant: 'Enhanced Lightweight MLP',
          metricA: '۸۷٫۷۶٪',
          metricB: '۰٫۸۷۷۹',
          notes: 'لوس تست ۰٫۳۳۹۷ · توقف زودهنگام در اپاک ۱۷',
        },
        {
          modelOrVariant: 'Enhanced Pyramidal MLP',
          metricA: '۸۹٫۳۰٪',
          metricB: '۰٫۸۹۲۹',
          notes: 'لوس تست ۰٫۳۰۳۷ · افت شدید از هرس ۳۱٫۲٪ و فروپاشی در ۷۸٫۱٪',
        },
        {
          modelOrVariant: 'Pre-Act ResNet + SE',
          metricA: '۹۵٫۲۰٪',
          metricB: '۰٫۹۵۱۹',
          notes: '۱۰۰ اپاک · ۰٫۰۰٪ افت دقت با هرس ۱۰۰ کانال از ۵۱۲ کانال (۱۹٫۵٪)',
        },
      ],
      takeaways: [
        'مسیرهای رزیدوال Pre-Activation و توجه SE ابهام کلاس‌های Shirt و T-shirt را کاهش داد و Macro-F1 را از ۰٫۸۹۲۹ به ۰٫۹۵۱۹ رساند.',
        'بازنمایی توزیع‌شده در ۵۱۲ کانال CNN تا ۱۹٫۵٪ هرس را بدون افت دقت (پایدار روی ۹۵٫۱۴٪) تحمل کرد، در حالی که MLP با ۶۴ نورون پس از ۳۱٫۲٪ دچار ریزش شد.',
        'تنظیم یک فلگ (train = False) امکان بازتولید فوری ماتریس تداخل و نمودارهای هرس را از چک‌پوینت ذخیره‌شده فراهم می‌کند.',
      ],
    },
  },
  {
    slug: 'multimodal-ai-classifier',
    repoName: 'multimodal-ai-classifier',
    repoUrl: 'https://github.com/parsa84-pb/multimodal-ai-classifier',
    year: '2026',
    headlineMetric: {
      en: '3-Model Ensemble · DRF + React + Docker',
      fa: 'ترکیب ۳ مدل بینایی · DRF + React + Docker',
    },
    stack: ['PyTorch', 'Django REST', 'React', 'Vite', 'Ant Design', 'Docker'],
    en: {
      title: 'Multimodal AI Video & Image Classifier',
      subtitle: 'Full-stack inference workspace pooling ResNet50, EfficientNet-B0, and MobileNet-V3',
      categoryLabel: 'Full-Stack AI System',
      summary:
        'End-to-end web application that extracts video frames at fractional timestamps and classifies both video frames and direct image uploads using a three-model PyTorch softmax ensemble.',
      problem:
        'Single lightweight vision models often disagree on noisy video frames. Wrapping an ensemble behind a clean API with persistent frame caching and timestamp indexing makes inspection practical without running notebooks manually.',
      architecture: [
        'Inference Engine (PyTorch / Torchvision): Pools softmax probability distributions across ImageNet-trained ResNet50, EfficientNet-B0, and MobileNet-V3.',
        'Backend API (Django REST Framework + SQLite): Handles multipart image uploads, video asset caching, fractional-timestamp frame extraction, and inference history persistence.',
        'Frontend Workspace (React + Vite + Ant Design + Axios): Dual-mode workspace for drag-and-drop image classification, live video scrubbing, top-5 confidence breakdowns, and saved frame vaults.',
        'Deployment: Containerized with Docker for reproducible backend and frontend execution.',
      ],
      tableHeaders: ['Subsystem', 'Components', 'Role', 'Key Capability'],
      resultsTable: [
        {
          modelOrVariant: 'Vision Ensemble',
          metricA: 'ResNet50 + EffNet-B0 + MobileNet-V3',
          metricB: 'Softmax Pooling',
          notes: 'Top-5 confidence scoring per frame/image',
        },
        {
          modelOrVariant: 'Backend API',
          metricA: 'Django REST Framework',
          metricB: 'SQLite Persistence',
          notes: 'Video caching & fractional timestamp frame slicing',
        },
        {
          modelOrVariant: 'Frontend UI',
          metricA: 'React + Vite + Ant Design',
          metricB: 'Dual-Mode Workspace',
          notes: 'Live frame vault, image upload, and history catalog',
        },
      ],
      takeaways: [
        'Separating frame extraction and model inference behind REST endpoints keeps the React UI responsive during video scrubbing.',
        'Pooling three complementary architectures (residual, compound-scaled, depthwise-separable) stabilizes top-5 predictions on compressed video frames.',
      ],
    },
    fa: {
      title: 'طبقه‌بند چندوجهی ویدیو و تصویر با هوش مصنوعی',
      subtitle: 'اپلیکیشن تمام‌استک با ترکیب احتمالات ResNet50، EfficientNet-B0 و MobileNet-V3',
      categoryLabel: 'سامانه تمام‌استک هوش مصنوعی',
      summary:
        'اپلیکیشن وب سرتاسری برای استخراج فریم‌های ویدیو در بازه‌های زمانی دقیق و طبقه‌بندی تصاویر و فریم‌ها با استفاده از یک Ensemble سه‌گانه PyTorch و رابط کاربری React.',
      problem:
        'تکیه بر یک مدل سبک در فریم‌های فشرده ویدیو خطای بیشتری دارد. قرار دادن یک Ensemble پشت API استاندارد همراه با کش ویدیو و تاریخچه فریم‌ها، تحلیل عملی را بدون اجرای دستی نوت‌بوک ممکن می‌کند.',
      architecture: [
        'موتور استنتاج (PyTorch / Torchvision): ترکیب توزیع احتمال Softmax از سه معماری ResNet50، EfficientNet-B0 و MobileNet-V3.',
        'بک‌اند (Django REST Framework + SQLite): مدیریت آپلود تصویر، کش ویدیو، برش فریم در تایم‌استمپ دقیق و ذخیره تاریخچه استنتاج.',
        'فرانت‌اند (React + Vite + Ant Design + Axios): فضای کاری دوحالته برای آپلود مستقیم تصویر، بررسی فریم‌های ویدیو، نمایش ۵ برچسب برتر و گالری فریم‌های پردازش‌شده.',
        'استقرار: کانتینری‌شده با Docker برای اجرای تکرارپذیر.',
      ],
      tableHeaders: ['زیرسیستم', 'اجزا', 'نقش', 'قابلیت کلیدی'],
      resultsTable: [
        {
          modelOrVariant: 'Ensemble بینایی',
          metricA: 'ResNet50 + EffNet-B0 + MobileNet-V3',
          metricB: 'Softmax Pooling',
          notes: 'محاسبه ۵ کلاس برتر با ضریب اطمینان برای هر فریم',
        },
        {
          modelOrVariant: 'بک‌اند API',
          metricA: 'Django REST Framework',
          metricB: 'SQLite',
          notes: 'کش ویدیو و استخراج فریم در تایم‌استمپ‌های کسری',
        },
        {
          modelOrVariant: 'رابط کاربری',
          metricA: 'React + Vite + Ant Design',
          metricB: 'فضای کاری دوحالته',
          notes: 'آرشیو ویدیوها و گالری فریم‌های تحلیل‌شده',
        },
      ],
      takeaways: [
        'جداسازی استخراج فریم و استنتاج مدل پشت API باعث می‌شود رابط کاربری React هنگام جابه‌جایی روی ویدیو روان بماند.',
        'تلفیق سه معماری مکمل، پیش‌بینی‌های Top-5 را روی فریم‌های کم‌کیفیت یا فشرده پایدارتر می‌کند.',
      ],
    },
  },
  {
    slug: 'ieee754-fpu-vhdl',
    repoName: 'ieee754-fpu-vhdl',
    repoUrl: 'https://github.com/parsa84-pb/ieee754-fpu-vhdl',
    year: '2026',
    headlineMetric: {
      en: 'Synthesizable IEEE-754 · Add / Mul / Div',
      fa: 'سنتزپذیر IEEE-754 · جمع / ضرب / تقسیم',
    },
    stack: ['VHDL', 'IEEE-754', 'Xilinx ISE', 'ISim', 'Digital Design'],
    en: {
      title: 'Synthesizable IEEE-754 Floating-Point Unit (VHDL)',
      subtitle: 'Modular hardware implementation of Adder/Subtractor, Multiplier, and Divider with testbenches',
      categoryLabel: 'Digital Hardware & VHDL',
      summary:
        'Structural, synthesizable VHDL implementation of a single-precision IEEE-754 Floating-Point Arithmetic Unit covering addition/subtraction, multiplication, division, normalization, rounding, and corner-case detection.',
      problem:
        'Behavioral floating-point operators are not synthesizable for target FPGAs/ASICs. Implementing IEEE-754 in hardware requires explicit exponent alignment, barrel shifting, two’s complement conversion, normalization, and rounding.',
      architecture: [
        'FP_adder: Decomposed into small_ALU (exponent delta), barrel shifter, two’s complement converters (f_to_2 / two_to_sign), big_ALU, Normalize_Adjust, Rounding_Unit, is_0 zero-detector, and Final_Packer.',
        'FP_multiplier: Dedicated mantissa array multiplier (frac_multiplier), Exp_Calculator with 127 bias correction, normalization, rounding, and FP_Packer.',
        'FP_divider: Modular division pipeline with sign, exponent, mantissa normalization, and boundary handling.',
        'Verification: Self-contained VHDL testbenches (e.g., FP_adder_tb.vhd) verified via Xilinx ISE / ISim waveform simulation.',
      ],
      tableHeaders: ['Unit', 'Core Submodules', 'IEEE-754 Handling', 'Verification'],
      resultsTable: [
        {
          modelOrVariant: 'FP_adder',
          metricA: 'small_ALU, big_ALU, shift, Normalize_Adjust',
          metricB: 'Zero detection (is_0) & rounding',
          notes: 'FP_adder_tb.vhd waveform verified',
        },
        {
          modelOrVariant: 'FP_multiplier',
          metricA: 'frac_multiplier, Exp_Calculator',
          metricB: 'Bias-127 correction & product rounding',
          notes: 'Structural top-level integration',
        },
        {
          modelOrVariant: 'FP_divider',
          metricA: 'Mantissa & exponent division datapath',
          metricB: 'Normalization & overflow/underflow checks',
          notes: 'Testbench-ready VHDL',
        },
      ],
      takeaways: [
        'Strict structural decomposition keeps critical paths readable and easy to pipeline or retarget across Xilinx ISE and Vivado.',
        'Explicit handling of zero inputs (is_0), unnormalized mantissas, and exponent boundaries prevents silent precision bugs in simulation.',
      ],
    },
    fa: {
      title: 'واحد محاسبات ممیز شناور IEEE-754 سنتزپذیر با VHDL',
      subtitle: 'پیاده‌سازی ماژولار سخت‌افزاری جمع/تفریق، ضرب و تقسیم همراه با Testbench',
      categoryLabel: 'طراحی دیجیتال و سخت‌افزار',
      summary:
        'طراحی ساختاری و سنتزپذیر واحد محاسبات ممیز شناور تک‌دقتی (IEEE-754) به زبان VHDL شامل جمع‌کننده/تفریق‌کننده، ضرب‌کننده، تقسیم‌کننده، نرمال‌سازی، گردکردن و مدیریت حالات مرزی.',
      problem:
        'عملگرهای سطح‌بالای ممیز شناور روی FPGA و ASIC سنتز نمی‌شوند. پیاده‌سازی سخت‌افزاری نیازمند هم‌ترازی توان، شیفت بشکه‌ای، تبدیل مکمل دو، نرمال‌سازی و گردکردن دقیق بیت‌هاست.',
      architecture: [
        'FP_adder: تفکیک‌شده به small_ALU (مقایسه توان)، شیفت‌دهنده بشکه‌ای، مبدل‌های مکمل دو، big_ALU، واحد نرمال‌سازی، Rounding_Unit، تشخیص صفر (is_0) و Final_Packer.',
        'FP_multiplier: ضرب‌کننده آرایه‌ای مانتیس (frac_multiplier)، محاسبه توان با اصلاح بایاس ۱۲۷، نرمال‌سازی و گردکردن حاصل‌ضرب.',
        'FP_divider: مسیر داده تقسیم با مدیریت علامت، توان، نرمال‌سازی و بررسی سرریز/زیرریز.',
        'راستی‌آزمایی: تست‌بنچ‌های VHDL (مانند FP_adder_tb.vhd) شبیه‌سازی‌شده در Xilinx ISE / ISim.',
      ],
      tableHeaders: ['واحد', 'زیرماژول‌های اصلی', 'پشتیبانی IEEE-754', 'راستی‌آزمایی'],
      resultsTable: [
        {
          modelOrVariant: 'FP_adder',
          metricA: 'small_ALU, big_ALU, shift, Normalize_Adjust',
          metricB: 'تشخیص صفر (is_0) و گردکردن',
          notes: 'تایید موج در FP_adder_tb.vhd',
        },
        {
          modelOrVariant: 'FP_multiplier',
          metricA: 'frac_multiplier, Exp_Calculator',
          metricB: 'اصلاح بایاس ۱۲۷ و گردکردن حاصل‌ضرب',
          notes: 'معماری ساختاری ماژولار',
        },
        {
          modelOrVariant: 'FP_divider',
          metricA: 'مسیر داده تقسیم مانتیس و توان',
          metricB: 'نرمال‌سازی و کنترل سرریز/زیرریز',
          notes: 'آماده شبیه‌سازی با Testbench',
        },
      ],
      takeaways: [
        'تفکیک ساختاری دقیق به زیرماژول‌های کوچک، خوانایی مسیر بحرانی و قابلیت پایپ‌لاین‌کردن در Xilinx ISE یا Vivado را بالا می‌برد.',
        'مدیریت صریح ورودی‌های صفر و مرزهای توان از خطاهای پنهان دقت در شبیه‌سازی جلوگیری می‌کند.',
      ],
    },
  },
  {
    slug: 'bbcsport-rnn-classifier',
    repoName: 'BBCsports-text-rnn-classifier',
    repoUrl: 'https://github.com/parsa84-pb/BBCsports-text-rnn-classifier',
    year: '2026',
    headlineMetric: {
      en: '100% ID Acc · 40% OOD (GRU) · MAX_LEN Ablation',
      fa: '۱۰۰٪ دقت تست · ۴۰٪ در تست OOD (مدل GRU)',
    },
    stack: ['PyTorch', 'LSTM', 'GRU', 'NLP', 'OOD Testing'],
    en: {
      title: 'BBCSport Text Classification: LSTM vs. GRU + OOD Stress Test',
      subtitle: 'Pre-padding, Temporal Global Max Pooling, MAX_LEN ablations, and out-of-distribution bias analysis',
      categoryLabel: 'NLP & Empirical ML',
      summary:
        'Production-style PyTorch NLP pipeline comparing LSTM and GRU on 737 BBCSport articles across 5 sports classes, pairing standard test metrics with a 30-sample OOD stress test and sequence-length ablation.',
      problem:
        'High in-distribution accuracy on small news datasets often hides majority-class bias and sensitivity to text truncation. The goal was to measure real parameter efficiency, sequence-length tradeoffs, and OOD behavior.',
      architecture: [
        'Dataset & Preprocessing: 737 documents (Football 36.0%, Rugby 19.9%, Cricket 16.8%, Athletics 13.7%, Tennis 13.6%), avg 341 words (104–1680). Custom tokenization with <UPPER> tracking for proper nouns and pre-padding (MAX_LEN = 567).',
        'Model Backbone: 300-dim continuous embeddings → 256-unit recurrent layer → Temporal Global Max Pooling.',
        'Comparison: 4-gate LSTM (3,294,277 params, Dropout 0.4) vs. 2-gate GRU (3,151,429 params, Dropout 0.5) with Adam (lr=1e-3, wd=1e-5) and ReduceLROnPlateau.',
        'Evaluation: 70/15/15 split + 30-sample Out-of-Distribution (OOD) stress test + MAX_LEN ablation (100 vs. 567 vs. 700).',
      ],
      tableHeaders: ['Model / Experiment', 'In-Dist Accuracy', 'OOD (30 samples)', 'Parameters / Finding'],
      resultsTable: [
        {
          modelOrVariant: 'LSTM Baseline (MAX_LEN=567)',
          metricA: '100.00%',
          metricB: '36.67%',
          notes: '3,294,277 params · Peak at epoch 31',
        },
        {
          modelOrVariant: 'Optimized GRU (MAX_LEN=567)',
          metricA: '99.11%',
          metricB: '40.00%',
          notes: '3,151,429 params (lighter, stronger OOD)',
        },
        {
          modelOrVariant: 'Ablation: MAX_LEN = 100 / 700',
          metricA: '83.93% / 89.29%',
          metricB: '—',
          notes: '567 is the sweet spot between truncation loss & GPU cost',
        },
      ],
      takeaways: [
        'Although LSTM hit 100.00% on the in-distribution test split, the lighter GRU generalized better on the 30-sample OOD stress test (40.00% vs. 36.67%).',
        'OOD error analysis exposed a systematic majority-class prior toward Football (36% of training data) whenever inputs were structurally unfamiliar.',
        'Pre-padding paired with Temporal Global Max Pooling preserved signal at the classification head without diluting early-sequence triggers.',
      ],
    },
    fa: {
      title: 'طبقه‌بندی متون BBCSport: مقایسه LSTM و GRU با تست استرس OOD',
      subtitle: 'تحلیل Pre-padding، Temporal Global Max Pooling، مطالعه حذف MAX_LEN و سوگیری خارج از توزیع',
      categoryLabel: 'پردازش زبان طبیعی و ارزیابی تجربی',
      summary:
        'خط‌لوله PyTorch برای مقایسه LSTM و GRU روی ۷۳۷ مقاله خبری BBCSport در ۵ دسته ورزشی، همراه با تست استرس ۳۰ نمونه‌ای خارج از توزیع (OOD) و مطالعه حذف طول توالی.',
      problem:
        'دقت بالا روی داده‌های تست هم‌توزیع در دیتاست‌های کوچک خبری اغلب سوگیری به کلاس غالب و حساسیت به برش متن را پنهان می‌کند. هدف، سنجش بهره‌وری پارامترها و رفتار واقعی مدل در شرایط OOD بود.',
      architecture: [
        'داده و پیش‌پردازش: ۷۳۷ سند (فوتبال ۳۶٫۰٪، راگبی ۱۹٫۹٪، کریکت ۱۶٫۸٪، دوومیدانی ۱۳٫۷٪، تنیس ۱۳٫۶٪) با میانگین ۳۴۱ کلمه؛ توکنایزیشن اختصاصی با برچسب <UPPER> برای اسامی خاص و Pre-padding با MAX_LEN = 567.',
        'معماری: لایه Embedding با بعد ۳۰۰ ← لایه بازگشتی ۲۵۶ واحدی ← Temporal Global Max Pooling.',
        'مقایسه: LSTM چهارگیته (۳٬۲۹۴٬۲۷۷ پارامتر، Dropout 0.4) در برابر GRU دوگیته (۳٬۱۵۱٬۴۲۹ پارامتر، Dropout 0.5) با Adam و ReduceLROnPlateau.',
        'ارزیابی: تقسیم ۷۰/۱۵/۱۵ + تست استرس ۳۰ نمونه‌ای OOD + مطالعه حذف روی MAX_LEN (۱۰۰ در برابر ۵۶۷ و ۷۰۰).',
      ],
      tableHeaders: ['مدل / آزمایش', 'دقت هم‌توزیع', 'تست OOD (۳۰ نمونه)', 'پارامترها و یافته کلیدی'],
      resultsTable: [
        {
          modelOrVariant: 'LSTM پایه (MAX_LEN=567)',
          metricA: '۱۰۰٫۰۰٪',
          metricB: '۳۶٫۶۷٪',
          notes: '۳٬۲۹۴٬۲۷۷ پارامتر · همگرایی در اپاک ۳۱',
        },
        {
          modelOrVariant: 'GRU بهینه‌شده (MAX_LEN=567)',
          metricA: '۹۹٫۱۱٪',
          metricB: '۴۰٫۰۰٪',
          notes: '۳٬۱۵۱٬۴۲۹ پارامتر (سبک‌تر و مقاوم‌تر در OOD)',
        },
        {
          modelOrVariant: 'مطالعه حذف: MAX_LEN = 100 / 700',
          metricA: '۸۳٫۹۳٪ / ۸۹٫۲۹٪',
          metricB: '—',
          notes: 'طول ۵۶۷ نقطه تعادل بهینه میان افت اطلاعات و هزینه GPU',
        },
      ],
      takeaways: [
        'با وجود دقت ۱۰۰٪ LSTM در تست داخلی، مدل سبک‌تر GRU در تست استرس OOD عملکرد بهتری داشت (۴۰٫۰۰٪ در برابر ۳۶٫۶۷٪).',
        'تحلیل خطای OOD نشان داد هر دو مدل در متون ناآشنا به سمت کلاس غالب آموزش (فوتبال با ۳۶٪ سهم داده) گرایش پیدا می‌کنند.',
        'استفاده از Pre-padding همراه با Temporal Global Max Pooling مانع تضعیف سیگنال‌های ابتدای متن در لایه خروجی شد.',
      ],
    },
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((p) => p.slug === slug);
}
