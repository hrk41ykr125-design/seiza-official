/**
 * seiza Official Website — Central Data Store
 * ニュース・ライブ・動画・メンバー・年表・バナーのデータを一元管理しています。
 * 今後の情報更新は主にこのファイルを編集するだけで、TOPおよび全下層ページに自動反映されます。
 */
window.SEIZA_DATA = {
  site: {
    name: 'seiza',
    fullTitle: 'seiza（バンド）Official Website',
    url: 'https://seiza-official.pages.dev/',
    catchphrase: '自分たちなりの世界観を大事に、かけがえのない一瞬を鳴らす。',
    subCatchphrase: 'OKAYAMA / SAKUYO GAKUEN HIGH SCHOOL — INDIE BAND',
    copyright: '© 2025-2026 seiza. All Rights Reserved.',
    shopUrl: 'https://seiza-official.booth.pm/',
    sns: {
      youtube: {
        label: 'YouTube',
        handle: '@seizaofficial',
        url: 'https://www.youtube.com/@seizaofficial'
      },
      instagram: {
        label: 'Instagram',
        handle: '@seiza._official',
        url: 'https://www.instagram.com/seiza._official/'
      },
      tiktok: {
        label: 'TikTok',
        handle: '@seiiiiiza',
        url: 'https://www.tiktok.com/@seiiiiiza'
      },
      shop: {
        label: 'Official Shop',
        handle: 'BOOTH',
        url: 'https://seiza-official.booth.pm/'
      }
    }
  },

  // トップページ KV直下のピックアップバナー（ヨルシカ風 3列カルーセル）
  banners: [
    {
      id: 'bnr-band-fight',
      label: 'NEXT LIVE / 2026.12.24',
      title: 'BAND FIGHT 出場決定',
      sub: 'CRAZY MAMA 2nd Room（岡山）',
      image: 'news_20261224.jpg',
      href: 'news/detail.html?id=20261212-band-fight',
      external: false,
      theme: 'image'
    },
    {
      id: 'bnr-official-shop',
      label: 'OFFICIAL SHOP',
      title: 'seiza Official Shop',
      sub: 'オリジナルグッズをBOOTHにて販売中',
      image: 'assets/img/kv-mist.webp',
      href: 'shop/',
      external: false,
      theme: 'mist-logo'
    },
    {
      id: 'bnr-tamano-movie',
      label: 'LIVE MOVIE',
      title: '玉野TEENS ROCK 2026',
      sub: 'YouTubeにて2曲フルライブ映像を公開中',
      image: 'https://img.youtube.com/vi/fxrosiUBxY8/hqdefault.jpg',
      href: 'movie/?play=fxrosiUBxY8',
      external: false,
      theme: 'image'
    },
    {
      id: 'bnr-sparkle',
      label: 'LIVE / 2026.10.21',
      title: 'Sparkle 21.2 出演',
      sub: 'livehouse image（岡山）',
      image: 'news_20261021.jpg',
      href: 'news/detail.html?id=20261018-sparkle',
      external: false,
      theme: 'image'
    },
    {
      id: 'bnr-kcm-award',
      label: 'AWARD / 2026.02',
      title: 'スペースシャワー賞 受賞',
      sub: '第4回KCM青春バンドコンテスト本選',
      image: 'https://img.youtube.com/vi/lWPsFKqdSz4/hqdefault.jpg',
      href: 'news/detail.html?id=20260228-kcm-award',
      external: false,
      theme: 'image'
    }
  ],

  // NEWS一覧（新しい順）
  news: [
    {
      id: '20261212-band-fight',
      date: '2026-12-12',
      category: 'LIVE',
      featured: true,
      title: '2026.12.24 高校生・大学生バンドコンテスト「BAND FIGHT」出場決定！',
      image: 'news_20261224.jpg',
      imageAlt: '2026.12.24 高校生・大学生バンドコンテスト BAND FIGHT 出場のお知らせ',
      lead: 'いつも応援ありがとうございます！この度、CRAZY MAMA 2nd Room（岡山）にて開催される高校生・大学生バンドコンテスト「BAND FIGHT（バンドファイト）」への出場が決定いたしました！',
      paragraphs: [
        'いつも応援ありがとうございます！',
        'この度、CRAZY MAMA 2nd Room（岡山）にて開催される高校生・大学生バンドコンテスト「BAND FIGHT（バンドファイト）」への出場が決定いたしました！',
        'クリスマスイブの熱いステージをお届けしますので、ぜひ会場で一緒に盛り上がりましょう！皆様のご来場を心よりお待ちしております。'
      ],
      specsHeading: '公演概要',
      specs: [
        { label: 'イベント名', value: '高校生・大学生バンドコンテスト「BAND FIGHT（バンドファイト）」' },
        { label: '日程', value: '2026年12月24日（木）' },
        { label: '時間', value: 'OPEN 14:30 / START 15:00 / END 20:00' },
        { label: '会場', value: 'CRAZY MAMA 2nd Room（岡山駅から徒歩5分）' },
        { label: 'チケット', value: '前売 ¥1,300 / 当日 ¥1,500（※ワンドリンク制 別途¥600）' },
        { label: '第一弾発表出演者', value: '金曜日のヒステリックジャム / seiza / DUSK / MESH / CLOSE MINORITY ほか' },
        { label: '賞金', value: '最優秀バンド賞 ¥10,000 / MC賞 ¥5,000 / 集客賞 ¥5,000（賞金合計 ¥20,000）' }
      ],
      links: []
    },
    {
      id: '20261018-sparkle',
      date: '2026-10-18',
      category: 'LIVE',
      featured: false,
      title: '2026.10.21 「Sparkle 21.2」出演決定！',
      image: 'news_20261021.jpg',
      imageAlt: '2026.10.21 Sparkle 21.2 ライブ出演のお知らせ',
      lead: 'この度、livehouse image（岡山）にて開催されるライブイベント「Sparkle 21.2」への出演が決定いたしました！',
      paragraphs: [
        'いつも応援ありがとうございます！',
        'この度、livehouse image（岡山）にて開催されるライブイベント「Sparkle 21.2」への出演が決定いたしました！',
        '熱いステージをお届けしますので、ぜひ会場へお越しください！皆様のご来場を心よりお待ちしております。'
      ],
      specsHeading: '公演概要',
      specs: [
        { label: 'イベント名', value: 'Sparkle 21.2' },
        { label: '日程', value: '2026年10月21日（水）' },
        { label: '時間', value: 'OPEN 18:00 / START 18:30' },
        { label: '会場', value: 'livehouse image（岡山県岡山市北区表町1-8-48）' },
        { label: 'チケット', value: '前売 ¥1,000 / 当日 ¥1,500（※別途1ドリンク代 ¥600）' },
        { label: '出演', value: 'わつらふぃーず / スパイダーガール / sweet soda / seiza / ポンコツモッツァレラ' },
        { label: '問合せ', value: 'image（TEL 086-236-0032）' }
      ],
      links: []
    },
    {
      id: '20260829-seiryosai',
      date: '2026-08-29',
      category: 'LIVE',
      featured: false,
      title: '2026.09.05 作陽学園高等学校 文化祭「清陵祭」出演決定！',
      image: 'news_20260905.jpg',
      imageAlt: '作陽学園高等学校 文化祭「清陵祭」ライブ出演のお知らせ',
      lead: 'この度、作陽学園高等学校の文化祭「清陵祭」に出演することが決定しました！',
      paragraphs: [
        'いつも応援ありがとうございます！',
        'この度、作陽学園高等学校の文化祭「清陵祭」に出演することが決定しました！',
        '2曲だけの短い時間にはなりますが、最高のステージをお届けできるようメンバー一同気合いを入れて練習中です。ぜひ会場で一緒に盛り上がりましょう！たくさんのご来場をお待ちしています！'
      ],
      specsHeading: '出演概要',
      specs: [
        { label: 'イベント名', value: '清陵祭（文化の部）' },
        { label: '日程', value: '2026年9月5日（土）' },
        { label: '時間', value: '10:00〜14:00（予定）' },
        { label: '場所', value: '作陽学園高等学校（岡山県倉敷市玉島八島1541-1）' }
      ],
      links: []
    },
    {
      id: '20260829-booth-shop',
      date: '2026-08-29',
      category: 'SHOP',
      featured: false,
      title: 'seiza 公式オフィシャルショップ（BOOTH）開設のお知らせ',
      image: null,
      imageAlt: '',
      lead: 'seiza公式オフィシャルショップがBOOTHにてオープンいたしました！',
      paragraphs: [
        'seiza公式オフィシャルショップがBOOTHにてオープンいたしました！',
        'オリジナルグッズやアイテムを販売中ですので、ぜひご覧ください！'
      ],
      specsHeading: '',
      specs: [],
      links: [
        {
          label: 'seiza Official Shop (BOOTH) を見る',
          url: 'https://seiza-official.booth.pm/',
          type: 'shop'
        }
      ]
    },
    {
      id: '20260628-tamano-movie',
      date: '2026-06-28',
      category: 'MOVIE',
      featured: false,
      title: '2026.06.27 「玉野TEENS ROCK」のライブ映像を公開しました！',
      image: null,
      imageAlt: '',
      videoId: 'fxrosiUBxY8',
      lead: '昨日出演した「玉野TEENS ROCK（TEENS ROCK IN TAMANO）」のライブ映像をYouTubeにて公開いたしました。',
      paragraphs: [
        '昨日出演した「玉野TEENS ROCK（TEENS ROCK IN TAMANO）」のライブ映像をYouTubeにて公開いたしました。ぜひご覧ください！'
      ],
      specsHeading: '',
      specs: [],
      links: [
        {
          label: 'YouTubeでライブ映像を見る',
          url: 'https://www.youtube.com/watch?v=fxrosiUBxY8',
          type: 'youtube'
        }
      ]
    },
    {
      id: '20260621-gamushara-movie',
      date: '2026-06-21',
      category: 'MOVIE',
      featured: false,
      title: '2026.06.20 「我武者羅 LIVE」のライブ映像を公開しました！',
      image: null,
      imageAlt: '',
      videoId: 'B4Ocl-1M-_4',
      lead: '昨日出演した「我武者羅 LIVE」のライブ映像をYouTubeにて公開いたしました。',
      paragraphs: [
        '昨日出演した「我武者羅 LIVE」のライブ映像をYouTubeにて公開いたしました。ぜひご覧ください！'
      ],
      specsHeading: '',
      specs: [],
      links: [
        {
          label: 'YouTubeでライブ映像を見る',
          url: 'https://www.youtube.com/watch?v=B4Ocl-1M-_4',
          type: 'youtube'
        }
      ]
    },
    {
      id: '20260610-tamano-live',
      date: '2026-06-10',
      category: 'LIVE',
      featured: false,
      title: '2026.06.27 「玉野TEENS ROCK」に出演決定！',
      image: null,
      imageAlt: '',
      lead: '「TEENS ROCK 2026 IN TAMANO 中国地区大会」に出演いたします。',
      paragraphs: [
        '「TEENS ROCK 2026 IN TAMANO 中国地区大会」に出演いたします。'
      ],
      specsHeading: '公演概要',
      specs: [
        { label: '日時', value: '2026年6月27日（土） 12:00～18:00' },
        { label: '会場', value: '宇野港第一突堤緑地（岡山県玉野市築港1-1）' },
        { label: '入場料', value: '無料（どなたでも観覧可能。キッチンカーも出店予定）' },
        { label: '主催', value: '一般社団法人 玉野青年会議所（玉野JC）' }
      ],
      links: [
        {
          label: '公式情報 (@teensrock.tamano)',
          url: 'https://www.instagram.com/teensrock.tamano/',
          type: 'instagram'
        }
      ]
    },
    {
      id: '20260610-gamushara-live',
      date: '2026-06-10',
      category: 'LIVE',
      featured: false,
      title: '2026.06.20 「我武者羅 LIVE」に出演決定！',
      image: null,
      imageAlt: '',
      lead: '「我武者羅 LIVE」に出演いたします。',
      paragraphs: [
        '「我武者羅 LIVE」に出演いたします。'
      ],
      specsHeading: '公演概要',
      specs: [
        { label: '日時', value: '2026年6月20日（土） Open 12:30〜 Start 13:00' },
        { label: '会場', value: '作陽学園高校 音楽デザイン室' }
      ],
      links: [
        {
          label: 'Instagram 投稿を見る (@sakuyo_onde)',
          url: 'https://www.instagram.com/p/DZlZrZUEoRq/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
          type: 'instagram'
        }
      ]
    },
    {
      id: '20260423-new-system',
      date: '2026-04-23',
      category: 'INFO',
      featured: false,
      title: '新体制始動のお知らせ',
      image: null,
      imageAlt: '',
      lead: '新たにVo. みつき（mitsuki）、Gt. ひろむ（hiromu）の2名を迎え、seizaは新体制として活動をスタートいたします。',
      paragraphs: [
        'いつもseizaを応援していただき、誠にありがとうございます。',
        'この度、それぞれの新たな夢と目標に向けた前向きな決断として2025年体制は発展的に解消し、新たにVo. みつき（mitsuki）、Gt. ひろむ（hiromu）の2名を迎え、seizaは新体制として活動をスタートすることとなりました。',
        'これまでseizaのフロントマンとして力強く牽引してくれたゆうだい（yu-dai）(Vo./Gt.)は、今後ソロ活動へ専念し、自らの音楽をさらに深く追求していく道を選びました。彼の新たな挑戦とこれからの活躍を、どうか皆様にも温かく応援していただけますと幸いです。',
        'これまで支えてくださった皆様への感謝と共に、さらに進化したseizaの新たな世界観、そして別々の道を歩むメンバーたちの未来を、これからもよろしくお願いいたします。'
      ],
      specsHeading: '',
      specs: [],
      links: [
        {
          label: 'ゆうだい（yu-dai）Instagram',
          url: 'https://www.instagram.com/yazawayudai/',
          type: 'instagram'
        }
      ]
    },
    {
      id: '20260228-kcm-award',
      date: '2026-02-28',
      category: 'INFO',
      featured: false,
      title: '「第4回KCM青春（アオハル）バンドコンテスト」にてスペースシャワー賞を受賞しました！',
      image: null,
      imageAlt: '',
      videoId: 'lWPsFKqdSz4',
      lead: '「第4回KCM青春（アオハル）バンドコンテスト」本選において、seizaが「スペースシャワー賞」を受賞いたしました！',
      paragraphs: [
        '2026年2月1日（日）にマービーふれあいセンター 竹ホール（岡山県倉敷市真備町）で開催された、倉敷コミュニティメディア（KCM）主催の「第4回KCM青春（アオハル）バンドコンテスト」本選において、seizaが「スペースシャワー賞」を受賞いたしました！',
        '本コンテストは、厳しい予選を勝ち抜いた全12組のバンドが出演し、熱いステージを繰り広げました。詳細な受賞結果や当日のイベントレポートは、倉敷ケーブルテレビのWebサイト「KCTタウン」にて公開されています。'
      ],
      specsHeading: 'コンテスト概要・結果',
      specs: [
        { label: '開催日', value: '2026年2月1日（日）' },
        { label: '会場', value: 'マービーふれあいセンター 竹ホール（岡山県倉敷市真備町箭田40-1）' },
        { label: '主催', value: '倉敷コミュニティメディア（KCM） / 倉敷ケーブルテレビ' },
        { label: '受賞結果（敬称略）', value: '優勝: pure J-Boy ／ 準優勝: THE VOICE ／ エムオン賞: Charlie & Highwatts ／ スペースシャワー賞: seiza ／ 審査員特別賞: 進撃の海音' },
        { label: '本選出場12バンド', value: '1. pure J-Boy / 2. TRIAD / 3. owasis / 4. seiza / 5. 熱ゐ / 6. 進撃の海音 / 7. 昭和SPバンド / 8. MONICA / 9. THE VOICE / 10. 突撃ロック! / 11. Trash Stars / 12. Charlie & Highwatts' }
      ],
      links: [
        {
          label: '倉敷ケーブルテレビ（KCTタウン）の詳細レポートを見る',
          url: 'https://town.kct.co.jp/local/010953.html',
          type: 'external'
        }
      ]
    }
  ],

  // LIVE スケジュール＆ヒストリー（新しい順）
  lives: [
    {
      date: '2026-12-24',
      title: '高校生・大学生バンドコンテスト「BAND FIGHT」',
      venue: 'CRAZY MAMA 2nd Room',
      area: 'OKAYAMA',
      time: 'OPEN 14:30 / START 15:00',
      newsId: '20261212-band-fight',
      flyer: 'news_20261224.jpg'
    },
    {
      date: '2026-10-21',
      title: 'Sparkle 21.2',
      venue: 'livehouse image',
      area: 'OKAYAMA',
      time: 'OPEN 18:00 / START 18:30',
      newsId: '20261018-sparkle',
      flyer: 'news_20261021.jpg'
    },
    {
      date: '2026-09-05',
      title: '清陵祭（文化の部）',
      venue: '作陽学園高等学校',
      area: 'KURASHIKI',
      time: '10:00〜14:00（予定）',
      newsId: '20260829-seiryosai',
      flyer: 'news_20260905.jpg'
    },
    {
      date: '2026-06-27',
      title: 'TEENS ROCK 2026 IN TAMANO 中国地区大会',
      venue: '宇野港第一突堤緑地',
      area: 'TAMANO',
      time: '12:00〜18:00',
      newsId: '20260610-tamano-live',
      videoId: 'fxrosiUBxY8'
    },
    {
      date: '2026-06-20',
      title: '我武者羅 LIVE',
      venue: '作陽学園高校 音楽デザイン室',
      area: 'KURASHIKI',
      time: 'OPEN 12:30 / START 13:00',
      newsId: '20260610-gamushara-live',
      videoId: 'B4Ocl-1M-_4'
    },
    {
      date: '2026-03-04',
      title: 'image',
      venue: 'livehouse image',
      area: 'OKAYAMA',
      videoId: '8JQwOiUO1Ys'
    },
    {
      date: '2026-02-01',
      title: 'KCM第4回青春バンドコンテスト（決勝）',
      venue: 'マービーふれあいセンター 竹ホール（倉敷ケーブルテレビ）',
      area: 'KURASHIKI',
      award: 'スペースシャワー賞 受賞',
      newsId: '20260228-kcm-award',
      videoId: 'lWPsFKqdSz4'
    },
    {
      date: '2025-11-22',
      title: '我武者羅LIVE',
      venue: '作陽学園高校',
      area: 'KURASHIKI',
      videoId: 'Flq7sFA3u4E'
    },
    {
      date: '2025-08-20',
      title: 'TEENS CLOSE MATCH 2025年夏 DAY 1',
      venue: 'livehouse image',
      area: 'OKAYAMA',
      videoId: 'iz98Ai_HLBA'
    },
    {
      date: '2025-07-26',
      title: '清流ロックフェスティバル in 清流まつり',
      venue: '清流まつり',
      area: 'OKAYAMA',
      videoId: 'dDuUPUArfxw'
    },
    {
      date: '2025-07-21',
      title: 'わくわくばんどふぇすてぃばる',
      venue: 'FLCB',
      area: 'OKAYAMA',
      videoId: 'l7RstTTERI0'
    },
    {
      date: '2025-07-12',
      title: '我武者羅LIVE',
      venue: '作陽学園高校',
      area: 'KURASHIKI',
      videoId: '-nda8E3nIoE'
    }
  ],

  // MOVIE 動画一覧（YouTube公式タイトル）
  videos: [
    {
      id: 'fxrosiUBxY8',
      title: '【ライブ】Kroiと星野源！高校生が玉野TEENS ROCKで魅せた2曲フル【HAZE / SUN】',
      sub: '2026.06.27 / TEENS ROCK 2026 IN TAMANO',
      tag: 'LIVE'
    },
    {
      id: 'B4Ocl-1M-_4',
      title: '【ライブ】我武者羅LIVE (作陽学園高等学校)',
      sub: '2026.06.20 / 新体制ライブ映像',
      tag: 'LIVE'
    },
    {
      id: 'lWPsFKqdSz4',
      title: '【テレビ放送映像】KCM第4回青春バンドコンテスト(決勝)',
      sub: '2026.02.01 / スペースシャワー賞受賞ステージ',
      tag: 'CONTEST'
    },
    {
      id: '8JQwOiUO1Ys',
      title: '【ライブ】LIVEHOUSE image',
      sub: '2026.03.04 / livehouse image',
      tag: 'LIVE'
    },
    {
      id: 'Flq7sFA3u4E',
      title: '【ライブ】我武者羅LIVE (作陽学園高等学校)',
      sub: '2025.11.22 / 作陽学園高校',
      tag: 'LIVE'
    },
    {
      id: '7QaFYSrmAPQ',
      title: '【ライブ】清陵祭 (作陽学園高校文化祭)',
      sub: '2025 / 作陽学園高校 文化祭',
      tag: 'LIVE'
    },
    {
      id: 'iz98Ai_HLBA',
      title: '【ライブ】TEENS CLOSE MATCH 2025年夏 DAY 1 - LIVEHOUSE image',
      sub: '2025.08.20 / livehouse image',
      tag: 'LIVE'
    },
    {
      id: 'VIWcD3iXuMU',
      title: '【ライブ】清陵祭 - 2025/08/30',
      sub: '2025.08.30 / 作陽学園高校',
      tag: 'LIVE'
    },
    {
      id: 'URrYErilSCw',
      title: '【ライブ】作陽学園オープンスクール - 2025/06/28',
      sub: '2025.06.28 / 作陽学園高校',
      tag: 'LIVE'
    },
    {
      id: '-nda8E3nIoE',
      title: '【ライブ】我武者羅LIVE - 2025/07/12',
      sub: '2025.07.12 / 作陽学園高校',
      tag: 'LIVE'
    },
    {
      id: 'l7RstTTERI0',
      title: '【ライブ】わくわくばんどふぇすてぃばる - 2025/07/21',
      sub: '2025.07.21 / FLCB',
      tag: 'LIVE'
    },
    {
      id: 'dDuUPUArfxw',
      title: '【ライブ】清流ロックフェスティバル in 清流まつり - 2025/07/26',
      sub: '2025.07.26 / 清流まつり',
      tag: 'LIVE'
    }
  ],

  // BIOGRAPHY 紹介文・年表・メンバー
  biography: {
    intro: [
      'seiza（セイザ）は、岡山・作陽学園高校ミュージックコース（音楽デザイン専攻・演奏専攻）に通うメンバーによって2025年4月下旬に結成されたインディーズバンドです。',
      '結成わずか半年で出場した「第4回KCM青春バンドコンテスト」では、その瑞々しさと高いポテンシャルが評価され、「スペースシャワー賞」を受賞。しっとりとした世界観を楽しむ楽曲から、ライブハウスを沸かせる楽曲まで、幅広い表現力を持つseizaは、岡山を拠点にライブ出演や演奏動画の公開を行っています。',
      'メンバーそれぞれのさらなる飛躍と新たな目標への挑戦のため、2025年体制は前向きにその幕を下ろし、ゆうだい（yu-dai）は自身の音楽を追求するべくソロ活動へと歩みを進めました。2025年の活動においては、Yu-chan (Vo.)、Junya (Gt./Ba.)、Wa-kun (Gt.)、Saki先輩 (Ba.)といった心強いサポートメンバーの力も借りながら、共にかけがえのない瞬間を刻んできました。',
      'そして2026年4月23日、新たにVo. みつき（mitsuki）、Gt. ひろむ（hiromu）を迎え、より一層進化した音楽を届けるべく新体制としての活動をスタートしています。'
    ],
    timeline: [
      {
        year: '2025.04',
        text: '岡山・作陽学園高校ミュージックコースのメンバーにより「seiza」を結成。'
      },
      {
        year: '2025.07 — 11',
        text: '我武者羅LIVE、わくわくばんどふぇすてぃばる、清流ロックフェスティバル、TEENS CLOSE MATCH（livehouse image）など岡山県内のステージへ精力的に出演。'
      },
      {
        year: '2026.02',
        text: '「第4回KCM青春（アオハル）バンドコンテスト」本選（全12組出場）において「スペースシャワー賞」を受賞。'
      },
      {
        year: '2026.04',
        text: '2025年体制を発展的に解消。新たに Vo. みつき（mitsuki）、Gt. ひろむ（hiromu）を迎え、5人組の新体制として始動。'
      },
      {
        year: '2026.06',
        text: '新体制として「我武者羅 LIVE」「TEENS ROCK 2026 IN TAMANO 中国地区大会」へ出演し、ライブ映像をYouTubeにて公開。'
      },
      {
        year: '2026.08 — 10',
        text: 'BOOTHにて「seiza Official Shop」を開設。文化祭「清陵祭」、livehouse image「Sparkle 21.2」に出演。'
      },
      {
        year: '2026.12',
        text: 'CRAZY MAMA 2nd Room（岡山）にて開催される高校生・大学生バンドコンテスト「BAND FIGHT」への出場が決定。'
      }
    ],
    membersCurrent: [
      {
        name: 'みつき',
        romaji: 'mitsuki',
        role: 'Vocals',
        sns: [
          { platform: 'tiktok', handle: '@fujiiita087', url: 'https://www.tiktok.com/@fujiiita087' }
        ]
      },
      {
        name: 'ひろむ',
        romaji: 'hiromu',
        role: 'Guitar',
        sns: [
          { platform: 'instagram', handle: '@hiromu_munmun', url: 'https://www.instagram.com/hiromu_munmun/' },
          { platform: 'tiktok', handle: '@hiromu_katayama', url: 'https://www.tiktok.com/@hiromu_katayama' }
        ]
      },
      {
        name: 'あかね',
        romaji: 'akane',
        role: 'Keyboard / Leader',
        sns: [
          { platform: 'instagram', handle: '@a_ka_ne.pf', url: 'https://www.instagram.com/a_ka_ne.pf/' },
          { platform: 'tiktok', handle: '@seiza_pf', url: 'https://www.tiktok.com/@seiza_pf' }
        ]
      },
      {
        name: 'こはる',
        romaji: 'koharu',
        role: 'Bass',
        sns: [
          { platform: 'instagram', handle: '@seiza._.bass', url: 'https://www.instagram.com/seiza._.bass/' },
          { platform: 'tiktok', handle: '@seeeeeiza', url: 'https://www.tiktok.com/@seeeeeiza' }
        ]
      },
      {
        name: 'けいな',
        romaji: 'keina',
        role: 'Drums',
        sns: [
          { platform: 'instagram', handle: '@keinaaaaa_drum', url: 'https://www.instagram.com/keinaaaaa_drum/' }
        ]
      }
    ],
    members2025: [
      {
        name: 'ゆうだい',
        romaji: 'yu-dai',
        role: 'Vocals / Guitar',
        sns: [
          { platform: 'instagram', handle: '@yazawayudai', url: 'https://www.instagram.com/yazawayudai/' },
          { platform: 'tiktok', handle: '@yudai_yazawa', url: 'https://www.tiktok.com/@yudai_yazawa' }
        ]
      },
      {
        name: 'あかね',
        romaji: 'akane',
        role: 'Keyboard / Leader',
        sns: [
          { platform: 'instagram', handle: '@a_ka_ne.pf', url: 'https://www.instagram.com/a_ka_ne.pf/' },
          { platform: 'tiktok', handle: '@seiza_pf', url: 'https://www.tiktok.com/@seiza_pf' }
        ]
      },
      {
        name: 'のぞみ',
        romaji: 'nozomi',
        role: 'Guitar',
        sns: [
          { platform: 'instagram', handle: '@nz_p04', url: 'https://www.instagram.com/nz_p04/' }
        ]
      },
      {
        name: 'こはる',
        romaji: 'koharu',
        role: 'Bass',
        sns: [
          { platform: 'instagram', handle: '@seiza._.bass', url: 'https://www.instagram.com/seiza._.bass/' },
          { platform: 'tiktok', handle: '@seeeeeiza', url: 'https://www.tiktok.com/@seeeeeiza' }
        ]
      },
      {
        name: 'けいな',
        romaji: 'keina',
        role: 'Drums',
        sns: [
          { platform: 'instagram', handle: '@keinaaaaa_drum', url: 'https://www.instagram.com/keinaaaaa_drum/' }
        ]
      }
    ],
    supportMembers2025: [
      { name: 'Yu-chan', role: 'Vocals' },
      { name: 'Junya', role: 'Guitar / Bass' },
      { name: 'Wa-kun', role: 'Guitar' },
      { name: 'Saki先輩', role: 'Bass' }
    ]
  }
};
