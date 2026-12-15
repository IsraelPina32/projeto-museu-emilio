// Every text the player reads, in Mandarin (Simplified Chinese). Same keys
// as pt-BR.js.
const zh = {
  common: {
    close: '关闭',
  },
  institutional: {
    museum: '戈尔迪博物馆（Museu Paraense Emílio Goeldi）',
    government: '巴西联邦政府',
  },
  brand: {
    title: 'BEASTS',
    subtitle: '用3D探索巴西远古的神奇生物',
  },
  loading: {
    label: '加载中',
    playButton: '出发！',
    tapToStart: '点击开始',
  },
  start: {
    startButton: '开始',
    settingsButton: '设置',
    musicOffButton: '关闭音乐',
    musicOnButton: '打开音乐',
  },
  languageModal: {
    title: '语言',
    chooseLanguage: '选择语言',
  },
  panel: {
    title: '吼！点一点，揭开猛兽！',
    trophyLocked: '奖杯：看完所有生物就能赢得它',
    trophyWon: '赢得奖杯！',
    lockedCreature: '未解锁的生物',
    newCreature: '新生物！点一点揭开它',
  },
  idle: {
    title: '喂，有人在吗？',
    countdown: (seconds) => `游戏将在${seconds}秒后重新开始…`,
    yesButton: '在',
    timerLabel: '没有触摸屏幕的时间',
  },
  congratulations: {
    title: '恭喜你！',
    message: ['你完成了BEASTS', '赢得了你的奖杯！'],
    collectButton: '领取',
    trophyLabel: '冠军奖杯',
  },
  creature: {
    backButton: '返回',
    modelComingSoon: '3D模型即将推出！',
    modelCredit: (credit) => `3D模型：${credit}`,
    // Shown when BACK is tapped before enough curiosity points were opened.
    backLocked: {
      title: '嘿，小探险家！',
      text: (missing) =>
        missing === 1
          ? '只差1个灰色小圆点啦！点一点它，发现这只猛兽的另一个秘密，继续向奖杯前进吧。'
          : `你还没有点灰色小圆点哦！点${missing}个小圆点，发现这只猛兽的秘密，继续向奖杯前进吧。`,
    },
  },
  curiosity: {
    pointLabel: (title) => `小知识：${title}`,
    nextButton: '下一个小知识',
    titles: {
      head: '头部',
      body: '身体',
      tail: '尾巴',
    },
    about: {
      head: '头部',
      body: '身体',
      tail: '尾巴',
    },
    placeholderText: (subject, about) => `${subject}：关于${about}的示例文字，博物馆还会审核。`,
  },
  // Translated from pt-BR.js; the same museum review applies. Scientific
  // names stay in Latin, and Brazilian place names stay as they are.
  creatures: {
    smilodon: {
      name: '剑齿虎',
      subject: '剑齿虎',
      curiosities: {
        head: {
          title: '体型和化石',
          text: '剑齿虎（Smilodon populator）体重可达400公斤，身高约1.2米。它最早的化石是在巴西米纳斯吉拉斯州拉戈阿桑塔（Lagoa Santa）的洞穴里发现的。',
        },
        body: {
          title: '生活方式',
          text: '剑齿虎会躲起来等待，然后扑向猎物。它先用强壮的前肢抓住猎物，再用长长的牙齿咬住猎物的脖子。',
        },
        tail: {
          title: '最新发现',
          text: '剑齿虎也在圣埃斯皮里图州生活过！2024年，巴西UFES和UFBA大学的研究人员在卡斯特卢（Castelo）的一个洞穴里发现了它的化石，大约有3.4万年历史。',
        },
      },
    },
    doedicurus: {
      name: '古代犰狳',
      subject: '古代犰狳',
      curiosities: {
        head: {
          title: '体型和化石',
          text: '古代犰狳（Doedicurus clavicaudatus）身高约1.5米，体重可达2吨。在巴西南里奥格兰德州的圣维多利亚-杜帕尔马尔（Santa Vitória do Palmar）有它的化石。',
        },
        body: {
          title: '生活方式',
          text: '古代犰狳的尾巴末端有一个长满尖刺的锤子。科学家认为，它用尾巴和同类打架，敲打对手的硬壳。',
        },
        tail: {
          title: '最新发现',
          text: '古代犰狳属于雕齿兽家族。2026年，巴西UFPE大学的科学家用一块19世纪在拉戈阿桑塔（Lagoa Santa）发现的头骨，描述了一种新的雕齿兽。',
        },
      },
    },
    purussaurus: {
      name: '普鲁斯鳄',
      subject: '普鲁斯鳄',
      curiosities: {
        head: {
          title: '体型和化石',
          text: '普鲁斯鳄（Purussaurus brasiliensis）身长可达12米，体重5到8吨。在巴西的布拉西莱亚（Brasileia）和博卡杜阿克里（Boca do Acre）有它的化石。',
        },
        body: {
          title: '生活方式',
          text: '普鲁斯鳄是古代亚马孙河流和湖泊中最大的掠食者。科学家估计，它每天要吃大约40公斤的食物！',
        },
        tail: {
          title: '最新发现',
          text: '普鲁斯鳄的咬合力是有史以来最强的之一：大约有7吨！这是巴西研究人员计算出来的。',
        },
      },
    },
    terrorBird: {
      name: '恐鹤',
      subject: '恐鹤',
      curiosities: {
        head: {
          title: '体型和化石',
          text: '巴西恐鹤（Paraphysornis brasiliensis）到臀部的高度约1.4米，体重约180公斤。它的骨骼是在圣保罗州的特雷门贝（Tremembé）发现的。',
        },
        body: {
          title: '生活方式',
          text: '恐鹤不会飞。因为身体很重，它很可能会躲起来，然后用又大又弯的喙突然发起攻击。',
        },
        tail: {
          title: '最新发现',
          text: '恐鹤可能一直活到不久以前。巴西研究人员埃尔库拉诺·阿尔瓦伦加（Herculano Alvarenga）发现的一块骨头显示，它直到冰河时代末期才消失。',
        },
      },
    },
    megatherium: {
      name: '大地懒',
      subject: '大地懒',
      curiosities: {
        head: {
          title: '体型和化石',
          text: '大地懒（Megatherium americanum）身长约6米，体重可达4吨。在巴西南里奥格兰德州的卡萨帕瓦杜苏尔（Caçapava do Sul）有它的化石。',
        },
        body: {
          title: '生活方式',
          text: '大地懒生活在地面上，不住在树上。它用尾巴和后腿撑起身体站起来，再用爪子把高处的树枝拉下来。',
        },
        tail: {
          title: '最新发现',
          text: '大地懒和巴西最早的人类生活在同一个时代！科学家在马托格罗索州发现了用地懒骨头做成的挂坠，大约有2.5万年历史。',
        },
      },
    },
    titanoboa: {
      name: '泰坦巨蟒',
      subject: '泰坦巨蟒',
      curiosities: {
        head: {
          title: '体型和化石',
          text: '泰坦巨蟒（Titanoboa cerrejonensis）身长约13米，体重超过1吨。它的化石只在哥伦比亚发现过，巴西没有。',
        },
        body: {
          title: '生活方式',
          text: '泰坦巨蟒非常巨大，但主要吃鱼！它生活在非常炎热地方的河流里，因为和所有蛇一样，它需要环境的热量。',
        },
        tail: {
          title: '最新发现',
          text: '泰坦巨蟒并不孤单：2024年，科学家发现另一种大约8米长的大蛇也生活在同样的河流里。',
        },
      },
    },
  },
}

export default zh
