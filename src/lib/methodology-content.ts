export type MethodologyLang = "en" | "es" | "ko" | "ja";

export const methodologyLanguages: {
  code: MethodologyLang;
  tabLabel: string;
}[] = [
  { code: "en", tabLabel: "English" },
  { code: "es", tabLabel: "Español" },
  { code: "ko", tabLabel: "한국어" },
  { code: "ja", tabLabel: "日本語" },
];

export const methodologyContent: Record<
  MethodologyLang,
  {
    title: string;
    teaser: string;
    open: string;
    close: string;
    paragraphs: string[];
  }
> = {
  en: {
    title: "Our teaching methodology",
    teaser:
      "Learning a language is about connecting with people, not memorizing rules. Here is how we teach.",
    open: "Read our methodology",
    close: "Show less",
    paragraphs: [
      "At our academy, we believe that learning a language is much more than memorizing vocabulary, studying grammar rules, or repeating structures. Learning a language also means discovering new ways of communicating, expressing what we think, understanding other perspectives, and connecting with people from different contexts and cultures.",
      "For this reason, our methodology draws mainly on three approaches to language teaching: the naturalistic approach, the communicative approach, and the task-based approach. Based on their principles, we aim to offer flexible and dynamic teaching in which students are the protagonists of their own learning and can use what they learn in real situations.",
      "From the naturalistic approach, we value constant contact with the language through materials and activities that allow students to understand it and become familiar with it. To do this, we use readings, songs, videos, conversations, and other resources that bring students closer to everyday use of the language. We also recognize that each person has their own pace, so we strive to create an environment of trust in which they can learn, participate, and express themselves without fear of making mistakes. For us, mistakes are not a failure but a natural part of the process that helps us identify what we can keep improving.",
      "On the other hand, the communicative approach allows us to prioritize the use of language as a tool for relating to others. We want our students to develop the skills needed to listen, speak, read, and write, but also to learn to use them according to different situations and purposes. We want them to be able to express their ideas, hold a conversation, understand other people, and get by in everyday as well as academic and professional contexts.",
      "Likewise, we incorporate the task-based approach through activities that put what has been learned into practice to achieve a goal. For example, planning a trip, conducting an interview, solving an everyday situation, preparing a presentation, or taking part in a conversation. In this way, we want classes not to be limited to studying the language, but to become spaces where students can experiment with it and discover how to use it in their daily lives.",
      "One aspect we consider fundamental is that each student learns differently. We all have interests, needs, goals, and experiences that influence the way we learn. For this reason, we want to get to know our students and take their tastes and motivations into account when preparing classes. We want the content and activities to relate to their interests, and for them to find in learning something they truly enjoy and find useful. We believe the teacher plays an important role as a guide and companion, while the student takes an active part in building their own knowledge.",
      "Likewise, we believe that learning a new language does not mean setting aside one's own. We respect each student's mother tongue because we know it is part of their identity, their history, and their way of understanding the world. Rather than seeing it as an obstacle, we recognize that the knowledge they already have can help them understand and learn another language. In the same way, we promote respect for the language they are learning, as well as for the people and communities who speak it.",
      "We also want our students to discover the diversity that exists within each language. We know that languages are not spoken the same way everywhere, and that there are differences related to region, social context, and communicative situation. That is why we aim to bring them closer to different linguistic varieties, their expressions, vocabulary, pronunciations, and ways of use. We want them to be able to recognize these differences, understand different speakers, and communicate naturally and appropriately in each situation, without considering one variety superior to or more valid than another.",
      "Finally, interculturality is one of the principles that guide the way we teach. For us, learning a language is also an opportunity to get to know other cultures, become familiar with different customs, traditions, and ways of thinking, and understand that not everyone lives in or interprets the world in the same way. For this reason, we foster curiosity, dialogue, and respect for cultural differences, leaving prejudice and stereotypes aside. We believe that no culture is superior to another and that getting to know them allows us to broaden our perspective and learn from others.",
      "At our academy, we want students not only to acquire knowledge about a language, but also to feel confident using it, enjoy their learning, and find new ways to connect with other people. Our purpose is to offer a space where they feel heard, respected, and motivated, where they can learn at their own pace and discover that every language represents a new opportunity to communicate and get to know the world.",
    ],
  },
  es: {
    title: "Nuestra metodología de enseñanza",
    teaser:
      "Aprender un idioma es conectar con las personas, no memorizar reglas. Así enseñamos.",
    open: "Leer nuestra metodología",
    close: "Mostrar menos",
    paragraphs: [
      "En nuestra academia creemos que aprender una lengua es mucho más que memorizar vocabulario, estudiar reglas gramaticales o repetir estructuras. Aprender un idioma también significa descubrir nuevas formas de comunicarnos, expresar lo que pensamos, comprender otras perspectivas y relacionarnos con personas de diferentes contextos y culturas.",
      "Por ello, nuestra metodología retoma principalmente tres enfoques para la enseñanza de lenguas: el enfoque naturalista, el enfoque comunicativo y el enfoque basado en tareas. A partir de sus principios, buscamos ofrecer una enseñanza flexible y dinámica, en la que los estudiantes sean los protagonistas de su propio aprendizaje y puedan utilizar lo que aprenden en situaciones reales.",
      "Desde el enfoque naturalista, damos importancia al contacto constante con la lengua mediante materiales y actividades que permitan comprenderla y familiarizarse con ella. Para ello, recurrimos a lecturas, canciones, videos, conversaciones y otros recursos que acerquen a los estudiantes a su uso cotidiano. También reconocemos que cada persona tiene su propio ritmo, por lo que procuramos crear un ambiente de confianza en el que puedan aprender, participar y expresarse sin miedo a equivocarse. Para nosotros, los errores no son un fracaso, sino una parte natural del proceso que nos permite identificar aquello que podemos seguir mejorando.",
      "Por otro lado, el enfoque comunicativo nos permite dar prioridad al uso de la lengua como una herramienta para relacionarnos con los demás. Buscamos que nuestros estudiantes desarrollen las habilidades necesarias para escuchar, hablar, leer y escribir, pero también que aprendan a utilizarlas de acuerdo con diferentes situaciones y propósitos. Nos interesa que puedan expresar sus ideas, mantener una conversación, comprender a otras personas y desenvolverse tanto en contextos cotidianos como académicos y profesionales.",
      "Asimismo, incorporamos el enfoque basado en tareas, mediante actividades que permitan poner en práctica lo aprendido para alcanzar un objetivo. Por ejemplo, organizar un viaje, realizar una entrevista, resolver una situación cotidiana, preparar una presentación o participar en una conversación. De esta manera, buscamos que las clases no se limiten a estudiar la lengua, sino que se conviertan en espacios donde los estudiantes puedan experimentar con ella y descubrir cómo utilizarla en su vida diaria.",
      "Un aspecto que consideramos fundamental es que cada estudiante aprende de manera diferente. Todos tenemos intereses, necesidades, objetivos y experiencias que influyen en nuestra forma de aprender. Por esta razón, nos interesa conocer a nuestros alumnos y tomar en cuenta sus gustos y motivaciones al momento de preparar las clases. Queremos que los contenidos y las actividades tengan relación con sus intereses y que encuentren en el aprendizaje algo que realmente disfruten y les resulte útil. Consideramos que el docente tiene un papel importante como guía y acompañante, mientras que el estudiante participa activamente en la construcción de sus conocimientos.",
      "De igual manera, creemos que aprender una nueva lengua no significa dejar de lado la propia. Respetamos la lengua materna de cada estudiante porque sabemos que forma parte de su identidad, su historia y su manera de comprender el mundo. En lugar de considerarla un obstáculo, reconocemos que los conocimientos que ya posee pueden ayudarle a comprender y aprender otra lengua. Del mismo modo, promovemos el respeto hacia el idioma que está aprendiendo, así como hacia las personas y comunidades que lo hablan.",
      "También nos interesa que nuestros estudiantes conozcan la diversidad que existe dentro de cada lengua. Sabemos que los idiomas no se hablan de la misma manera en todos los lugares y que existen diferencias relacionadas con la región, el contexto social y la situación comunicativa. Por eso, buscamos acercarlos a distintas variedades lingüísticas, sus expresiones, vocabulario, pronunciaciones y formas de uso. Queremos que sean capaces de reconocer estas diferencias, comprender a distintos hablantes y comunicarse de manera natural y adecuada según cada situación, sin considerar que una variedad es superior o más válida que otra.",
      "Finalmente, la interculturalidad es uno de los principios que orientan nuestra forma de enseñar. Para nosotros, aprender un idioma también es una oportunidad para conocer otras culturas, acercarnos a diferentes costumbres, tradiciones y formas de pensar, y comprender que no todas las personas viven o interpretan el mundo de la misma manera. Por ello, fomentamos la curiosidad, el diálogo y el respeto hacia las diferencias culturales, dejando de lado los prejuicios y estereotipos. Creemos que ninguna cultura es superior a otra y que conocerlas nos permite ampliar nuestra perspectiva y aprender de los demás.",
      "En nuestra academia queremos que los estudiantes no solo adquieran conocimientos sobre una lengua, sino que puedan sentirse seguros al utilizarla, disfrutar de su aprendizaje y encontrar nuevas formas de conectar con otras personas. Nuestro propósito es ofrecer un espacio en el que se sientan escuchados, respetados y motivados, donde puedan aprender a su propio ritmo y descubrir que cada idioma representa una nueva oportunidad para comunicarse y conocer el mundo.",
    ],
  },
  ko: {
    title: "저희의 교수법",
    teaser:
      "언어를 배운다는 것은 규칙을 외우는 것이 아니라 사람들과 연결되는 것입니다. 저희가 가르치는 방법을 소개합니다.",
    open: "교수법 읽어보기",
    close: "접기",
    paragraphs: [
      "저희 아카데미는 언어를 배운다는 것이 단순히 어휘를 외우거나 문법 규칙을 공부하고 문장 구조를 반복하는 것 이상의 일이라고 믿습니다. 언어를 배운다는 것은 새로운 소통 방식을 발견하고, 내 생각을 표현하며, 다른 관점을 이해하고, 서로 다른 환경과 문화를 가진 사람들과 관계를 맺는 일이기도 합니다.",
      "이러한 이유로 저희의 교수법은 언어 교육의 세 가지 접근법, 즉 자연주의적 접근법, 의사소통 중심 접근법, 과제 기반 접근법을 중심으로 합니다. 이 접근법들의 원리를 바탕으로, 학습자가 자신의 학습의 주인공이 되어 배운 내용을 실제 상황에서 활용할 수 있도록 유연하고 역동적인 수업을 제공하고자 합니다.",
      "자연주의적 접근법에서는 언어를 이해하고 익숙해질 수 있도록 돕는 자료와 활동을 통해 언어와 끊임없이 접촉하는 것을 중요하게 생각합니다. 이를 위해 읽기 자료, 노래, 영상, 대화 등 학습자가 일상 속 언어 사용에 가까이 다가갈 수 있는 다양한 자료를 활용합니다. 또한 사람마다 학습 속도가 다르다는 점을 인정하여, 실수에 대한 두려움 없이 배우고 참여하며 자신을 표현할 수 있는 신뢰의 분위기를 만들기 위해 노력합니다. 저희에게 실수는 실패가 아니라, 앞으로 더 발전시킬 부분을 알려 주는 학습 과정의 자연스러운 일부입니다.",
      "한편, 의사소통 중심 접근법은 언어를 다른 사람과 관계를 맺는 도구로서 사용하는 데 우선순위를 두게 해 줍니다. 저희는 학습자가 듣기, 말하기, 읽기, 쓰기에 필요한 능력을 기를 뿐만 아니라, 상황과 목적에 맞게 이를 사용하는 방법도 배우기를 바랍니다. 자신의 생각을 표현하고, 대화를 이어 가며, 다른 사람을 이해하고, 일상은 물론 학업과 직장 환경에서도 능숙하게 소통할 수 있기를 바랍니다.",
      "또한 배운 내용을 실제로 활용하여 하나의 목표를 달성하도록 하는 활동을 통해 과제 기반 접근법을 수업에 도입합니다. 예를 들어 여행 계획 세우기, 인터뷰하기, 일상 속 상황 해결하기, 발표 준비하기, 대화에 참여하기 등이 있습니다. 이렇게 하여 수업이 언어를 공부하는 데에만 그치지 않고, 학습자가 언어를 직접 경험해 보고 일상생활에서 어떻게 사용하는지 발견하는 공간이 되기를 바랍니다.",
      "저희가 중요하게 생각하는 점 중 하나는 학습자마다 배우는 방식이 다르다는 것입니다. 우리 모두는 학습 방식에 영향을 주는 저마다의 관심사, 필요, 목표, 경험을 가지고 있습니다. 그래서 학습자를 알아 가고, 수업을 준비할 때 학습자의 취향과 동기를 고려하고자 합니다. 수업 내용과 활동이 학습자의 관심사와 연결되고, 배움 속에서 진심으로 즐길 수 있고 쓸모 있다고 느낄 수 있는 무언가를 발견하기를 바랍니다. 교사는 길잡이이자 동반자로서 중요한 역할을 하며, 학습자는 자신의 지식을 쌓아 가는 과정에 적극적으로 참여한다고 생각합니다.",
      "마찬가지로 저희는 새로운 언어를 배운다는 것이 자신의 언어를 내려놓는 것을 뜻하지 않는다고 믿습니다. 모국어는 학습자의 정체성, 역사, 그리고 세상을 이해하는 방식의 일부이기 때문에 저희는 이를 존중합니다. 모국어를 장애물로 여기기보다, 이미 가지고 있는 지식이 다른 언어를 이해하고 배우는 데 도움이 될 수 있다고 봅니다. 같은 맥락에서, 학습자가 배우고 있는 언어와 그 언어를 사용하는 사람들과 공동체에 대한 존중도 함께 장려합니다.",
      "또한 저희는 학습자가 각 언어 안에 존재하는 다양성을 알아 가기를 바랍니다. 언어는 어느 곳에서나 똑같이 쓰이는 것이 아니며, 지역, 사회적 맥락, 의사소통 상황에 따라 차이가 있다는 것을 알고 있습니다. 그래서 다양한 언어 변이형과 그 표현, 어휘, 발음, 사용 방식을 접할 수 있도록 합니다. 학습자가 이러한 차이를 알아보고, 다양한 화자를 이해하며, 어느 한 변이형이 다른 것보다 우월하거나 더 타당하다고 여기지 않으면서 각 상황에 맞게 자연스럽고 적절하게 소통할 수 있기를 바랍니다.",
      "마지막으로, 문화 간 상호 이해(상호문화성)는 저희의 교수 방식을 이끄는 원칙 중 하나입니다. 저희에게 언어를 배우는 것은 다른 문화를 알고, 서로 다른 관습과 전통, 사고방식에 다가가며, 모든 사람이 같은 방식으로 세상을 살아가고 해석하는 것은 아님을 이해할 기회이기도 합니다. 그래서 편견과 고정관념을 내려놓고 호기심과 대화, 문화적 차이에 대한 존중을 장려합니다. 어떤 문화도 다른 문화보다 우월하지 않으며, 문화를 알아 가는 것이 우리의 시야를 넓히고 다른 사람에게서 배우게 해 준다고 믿습니다.",
      "저희 아카데미는 학습자가 언어에 대한 지식을 얻는 데 그치지 않고, 언어를 사용할 때 자신감을 느끼고, 배움을 즐기며, 다른 사람과 연결되는 새로운 방법을 찾기를 바랍니다. 저희의 목적은 학습자가 존중받고 이해받으며 동기를 얻을 수 있는 공간, 자신의 속도대로 배울 수 있고 모든 언어가 소통하고 세상을 알아 가는 새로운 기회임을 발견할 수 있는 공간을 제공하는 것입니다.",
    ],
  },
  ja: {
    title: "私たちの教授法",
    teaser:
      "言語を学ぶことは、ルールを暗記することではなく、人とつながることです。私たちの教え方をご紹介します。",
    open: "教授法を読む",
    close: "閉じる",
    paragraphs: [
      "私たちのアカデミーでは、言語を学ぶことは単語を覚えたり、文法規則を勉強したり、文の型を繰り返したりすることよりもずっと多くのものだと考えています。言語を学ぶことは、新しいコミュニケーションの方法を見つけ、自分の考えを表現し、他の視点を理解し、さまざまな文脈や文化を持つ人々とつながることでもあります。",
      "そのため、私たちの教授法は主に言語教育の3つのアプローチに基づいています。自然主義的アプローチ、コミュニカティブ・アプローチ、そしてタスク中心のアプローチです。これらの原則に基づき、生徒が自分の学びの主役となり、学んだことを実際の場面で使えるような、柔軟でダイナミックな授業を提供することを目指しています。",
      "自然主義的アプローチからは、生徒が言語を理解し、慣れ親しめるような教材や活動を通して、言語に絶えず触れることを大切にしています。そのために、読み物、歌、動画、会話など、生徒が日常の言語使用に近づけるような資料を使います。また、学習のペースは人それぞれであることを理解し、間違いを恐れずに学び、参加し、自分を表現できる信頼に満ちた環境づくりを心がけています。私たちにとって間違いは失敗ではなく、さらに伸ばせる点に気づかせてくれる、学習過程の自然な一部です。",
      "一方、コミュニカティブ・アプローチでは、言語を他者とつながるための道具として使うことを優先します。生徒には、聞く、話す、読む、書くために必要な力を身につけてほしいと考えていますが、それと同時に、状況や目的に応じてそれらを使い分ける力も身につけてほしいと思っています。自分の考えを伝え、会話を続け、他の人の話を理解し、日常生活だけでなく、学業や仕事の場面でも不自由なく対応できるようになってほしいのです。",
      "さらに、学んだことを実践し、ひとつの目標を達成する活動を通して、タスク中心のアプローチも取り入れています。たとえば、旅行の計画、インタビュー、日常の場面での問題解決、発表の準備、会話への参加などです。授業が言語を勉強するだけの場にとどまらず、生徒が言語を実際に試し、日常生活でどのように使えるかを発見できる場になることを目指しています。",
      "私たちが大切にしている点のひとつは、生徒一人ひとりの学び方が違うということです。誰もが、学び方に影響を与える興味、ニーズ、目標、経験を持っています。そのため、生徒のことを知り、授業を準備する際には、生徒の好みや動機を考慮するようにしています。授業の内容や活動が生徒の興味と結びつき、学びの中に本当に楽しめて役に立つと感じられるものを見つけてほしいと願っています。教師は導き手であり伴走者として重要な役割を果たし、生徒は自分の知識を築く過程に積極的に参加すると考えています。",
      "同様に、新しい言語を学ぶことは、自分の言語を手放すことではないと考えています。母語は生徒のアイデンティティ、歴史、そして世界の理解の仕方の一部であるため、その母語を尊重します。母語を妨げとみなすのではなく、すでに持っている知識が別の言語を理解し学ぶ助けになると考えています。同じように、生徒が学んでいる言語や、その言語を話す人々やコミュニティへの敬意も大切にしています。",
      "また、生徒には一つひとつの言語の中に存在する多様性にも目を向けてほしいと考えています。言語は場所によって同じように話されているわけではなく、地域、社会的背景、コミュニケーションの状況によって違いがあることを私たちは知っています。そのため、さまざまな言語の変種、その表現、語彙、発音、使い方に触れられるようにしています。生徒がこうした違いに気づき、さまざまな話者を理解し、状況に応じて自然かつ適切にコミュニケーションできるようになってほしいと思っています。ある変種が別の変種より優れている、あるいはより正しいとみなすことはありません。",
      "最後に、異文化理解は私たちの教え方を導く原則のひとつです。私たちにとって言語を学ぶことは、他の文化を知り、さまざまな習慣、伝統、考え方に親しみ、すべての人が同じように世界を生き、解釈しているわけではないと理解する機会でもあります。そのため、先入観や固定観念を脇に置き、好奇心、対話、文化の違いへの尊重を育みます。どの文化も他の文化より優れているわけではなく、文化を知ることで視野が広がり、他の人から学べると信じています。",
      "私たちのアカデミーでは、生徒が言語についての知識を得るだけでなく、言語を使うことに自信を持ち、学ぶことを楽しみ、人と新しいつながり方を見つけてほしいと願っています。私たちの目的は、生徒が話を聞いてもらい、尊重され、やる気を持てる場所を提供することです。自分のペースで学び、どの言語も世界とコミュニケーションし、世界を知るための新しい機会であることを発見できる場所を目指しています。",
    ],
  },
};
