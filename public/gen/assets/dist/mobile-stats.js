/* === js/core/i18n.js === */
/* assets/js/core/i18n.js
   Clean Armenian / English / Russian translations for RoyalArm GEN Desktop.
   Zero technical jargon in user-facing labels.
*/
(function () {
  "use strict";

  const DICT = {
    hy: {
      title: "Տոհմածառ",
      profileAria: "Պրոֆիլ և գործիքներ",
      zoomOut: "Հեռացնել",
      zoomIn: "Մոտեցնել",
      resetView: "Կենտրոնացնել",
      fullscreen: "Ամբողջ էկրան",
      search: "Փնտրել",
      stats: "Վիճակագրություն",
      backup: "Պահուստ և վերականգնում",
      mcp: "Օգնական",
      settings: "Կարգավորումներ",
      lightTheme: "Բաց թեմա",
      darkTheme: "Մուգ թեմա",
      language: "Լեզու",
      logout: "Դուրս գալ",
      close: "Փակել",
      cancel: "Չեղարկել",
      save: "Պահել",
      edit: "Խմբագրել",
      openCard: "Բացել քարտը",
      delete: "Ջնջել",
      tabCollaborators: "Օգտատերեր",
      collabMenuBtn: "Օգտատերեր և մուտք",
      collabTitle: "Օգտատերերի մուտքի իրավունքներ",
      collabSubtitle: "Տրամադրեք անհատական մուտքանուն և գաղտնաբառ՝ տոհմածառը դիտելու կամ խմբագրելու համար (առանց հղման)։",
      collabNew: "Նոր օգտատեր",
      collabFullName: "Անուն և ազգանուն",
      collabUsername: "Մուտքանուն (լատինատառ / թիվ)",
      collabPassword: "Գաղտնաբառ (առնվազն 10 նիշ)",
      collabGenPass: "Գեներացնել",
      collabCreateBtn: "Ստեղծել մուտքի իրավունք",
      collabCreatedTitle: "Մուտքի տվյալները պատրաստ են",
      collabOnceNote: "Գաղտնաբառը ցուցադրվում է միայն մեկ անգամ։ Պատճենեք և ուղարկեք վստահելի անձին։",
      collabCopyCreds: "Պատճենել տվյալները",
      collabActive: "Մուտքի հաշիվներ",
      collabEmpty: "Դեռ ավելացված օգտատերեր չկան։",
      collabRoleView: "Ընթերցող",
      collabRoleEdit: "Խմբագրիչ",
      collabStatusActive: "Ակտիվ",
      collabStatusPaused: "Կասեցված",
      collabStatusExpired: "Ժամկետանց",
      collabPause: "Կասեցնել",
      collabEnable: "Միացնել",
      collabResetPass: "Նոր գաղտնաբառ",
      collabDelete: "Հեռացնել",
      collabBannerEdit: "Խմբագրիչ հաշիվ",
      collabBannerView: "Ընթերցող հաշիվ",
      mobileViewCard: "Քարտ",
      mobileViewTree: "Ծառ",
      moveBranchLeft: "◀ Տանել ձախ",
      moveBranchRight: "Տանել աջ ▶",
      branchMovedLeft: "Ճյուղը տեղափոխվեց ձախ ✅",
      branchMovedRight: "Ճյուղը տեղափոխվեց աջ ✅",
      childCountLabel: "Քանակ",
      addMultipleChildren: "+ Մի քանի երեխա",
      bulkChildHeading: (n) => `Երեխա ${n}`,
      bulkFillNameErr: (n) => `Լրացրեք ${n}-րդ երեխայի անունը`,
      bulkSaveBtn: (n) => `Պահպանել բոլորը (${n})`,
      bulkAddedMsg: (n) => `Ավելացվեց ${n} երեխա ✅`,
      updatePreparingBanner: "⏳ Համակարգում կատարվում է թարմացում, խնդրում ենք սպասել…",
      updateReadyBanner: (sec) => `✨ Առկա է նոր թարմացում, խնդրում ենք սպասել (${sec} վ)…`,
      updateModalOpenHint: "✨ Առկա է թարմացում․ ավարտեք կամ փակեք պատուհանը՝ թարմացնելու համար",
      updateRefreshNow: "Թարմացնել հիմա",
      updateNotifyAdminTitle: "Համակարգի թարմացման ծանուցում",
      updateNotifyAdminDesc: "Թարմացում սկսելուց առաջ ուղարկեք «Սպասեք» ծանուցում բոլոր միացած օգտատերերին։",
      updateNotifyBtn: "Ազդարարել թարմացում",
      updateNotifyClearBtn: "Հանել ծանուցումը",
      updateNotifySent: "Թարմացման մասին ծանուցումը ուղարկվեց բոլոր օգտատերերին ✅",
      updateNotifyCleared: "Թարմացման ծանուցումը հանվեց ✅",
      patriarch: "Տոհմապետ",
      generationFmt: (n) => `${n}${n === 1 ? "-ին" : "-րդ"} սերունդ`,
      generationShort: (n) => `${n}${n === 1 ? "-ին" : "-րդ"}`,
      generationsCountFmt: (n) => `${n} սերունդ`,
      branchSuffix: "ճյուղ",
      branchLabel: "Ճյուղ",
      birth: "Ծնունդ",
      death: "Մահ",
      age: "Տարիք",
      lived: "Ապրել է",
      yearsShort: "տ.",
      status: "Կարգավիճակ",
      alive: "Կենդանի",
      deceased: "Մահացած",
      isDeceasedLabel: "Մահացած է",
      deceasedDatesTitle: "Կյանքի տարիներ",
      birthPlace: "Ծննդավայր",
      residence: "Բնակավայր",
      burialPlace: "Թաղման վայր",
      occupation: "Մասնագիտություն",
      father: "Հայր",
      mother: "Մայր",
      parentUnspecified: "Ծնող",
      wife: "Կին",
      husband: "Ամուսին",
      spouse: "Կին / Ամուսին",
      sons: "Որդիներ",
      daughters: "Դուստրեր",
      children: "Երեխաներ",
      grandchildren: "Թոռներ",
      greatGrandchildren: "Ծոռներ",
      descendants: "Ժառանգներ",
      biography: "Կենսագրություն",
      note: "Նշում",
      socialLinks: "Սոց․ հղումներ",
      documents: "Փաստաթղթեր",
      source: "Տվյալների աղբյուր",
      photo: "Նկար",
      addSon: "+ Որդի",
      addDaughter: "+ Դուստր",
      addWife: "+ Կին",
      addHusband: "+ Ամուսին",
      addSpouse: "+ Ամուսին / Կին",
      moreActions: "Այլ գործողություններ",
      addAncestor: "Ավելացնել նախնի",
      addFather: "Ավելացնել հայր",
      addMother: "Ավելացնել մայր",
      changeLinks: "Փոխել ազգակցական կապը",
      setPatriarch: "Դարձնել տոհմածառի հիմնական անձ",
      // Modal
      firstName: "Անուն",
      lastName: "Ազգանուն",
      patronymic: "Հայրանուն",
      birthYear: "Ծննդյան տարեթիվ",
      deathYear: "Մահվան տարեթիվ",
      birthDate: "Ծննդյան ամբողջական ամսաթիվ",
      deathDate: "Մահվան ամսաթիվ",
      sex: "Սեռ",
      sexUnknown: "Չնշված",
      male: "Տղամարդ",
      female: "Կին",
      moreSection: "Այլ",
      marriageStatus: "Ամուսնության կարգավիճակ",
      marriageYear: "Ամուսնության տարեթիվ",
      marriagePlace: "Ամուսնության վայր",
      marriageEndYear: "Ավարտի տարեթիվ",
      unionMarried: "Ամուսնացած",
      unionDivorced: "Ամուսնալուծված",
      unionWidowed: "Այրի",
      unionSeparated: "Բաժանված",
      unionPartner: "Զուգընկեր",
      uploadPhoto: "Վերբեռնել նկար",
      removePhoto: "Հեռացնել նկարը",
      photoUrlPlaceholder: "Նկարի հղում կամ ընտրեք ֆայլ",
      branchName: "Տոհմի ճյուղ",
      branchAutoHint: "Ավտոմատ կստեղծվի, եթե դատարկ թողնեք",
      addDocBtn: "+ Ավելացնել փաստաթուղթ",
      addSocialBtn: "+ Ավելացնել հղում",
      docTitlePlaceholder: "Վերնագիր (օր․ Ծննդյան վկայական)",
      docUrlPlaceholder: "Հղում (ըստ ցանկության)",
      // Titles
      modalAddSon: "Ավելացնել որդի",
      modalAddDaughter: "Ավելացնել դուստր",
      modalAddWife: "Ավելացնել կին",
      modalAddHusband: "Ավելացնել ամուսին",
      modalAddAncestor: "Ավելացնել նախնի",
      modalAddFather: "Ավելացնել հայր",
      modalAddMother: "Ավելացնել մայր",
      modalEdit: "Խմբագրել տվյալները",
      modalLinks: "Ազգակցական կապեր",
      // Messages
      nameRequired: "Անունը պարտադիր է",
      saved: "Պահպանվեց",
      added: "Ավելացվեց",
      deleted: "Ջնջվեց",
      patriarchUpdated: "Տոհմապետը թարմացվեց",
      cannotDeletePatriarch: "Տոհմապետին հնարավոր չէ պատահական ջնջել",
      cannotDeleteHasChildren: "Չի կարելի ջնջել․ անձն ունի կապված երեխաներ",
      confirmDelete: (name) => `Ջնջե՞լ «${name}» անձին տոհմածառից։`,
      confirmSetPatriarch: (name) => `Դարձնե՞լ «${name}» անձին տոհմածառի գլխավոր տոհմապետը։`,
      confirmRemoveUnion: "Հեռացնե՞լ այս ամուսնական կապը։",
      errCycle: "Այս կապը կստեղծի շրջանաձև կախվածություն",
      errFemaleFather: "Կին անձին հնարավոր չէ գրանցել որպես հայր",
      errMaleMother: "Տղամարդ անձին հնարավոր չէ գրանցել որպես մայր",
      errDuplicateUnion: "Այս ամուսնական կապն արդեն գրանցված է",
      searchTitle: "Փնտրել տոհմածառում",
      searchPlaceholder: "Անուն, ազգանուն, ծննդավայր, տարեթիվ կամ նշում…",
      searchEmpty: "Ոչինչ չի գտնվել",
      noData: "Տվյալներ չկան",
      // Stats
      statsTitle: "Տոհմածառի վիճակագրություն",
      statsTotal: "Ընդհանուր անձինք",
      statsMales: "Տղամարդիկ",
      statsFemales: "Կանայք",
      statsAlive: "Կենդանի",
      statsDeceased: "Մահացած",
      statsGenerations: "Սերունդների քանակ",
      statsBranches: "Տոհմի ճյուղեր",
      statsLargestBranch: "Ամենամեծ ճյուղը",
      statsOldestLiving: "Ամենատարեց կենդանի անձը",
      statsYoungest: "Ամենաերիտասարդ անձը",
      statsAvgAge: "Միջին տարիքը (կենդանի)",
      statsAvgLifespan: "Միջին ապրած տարիները",
      statsByGen: "Բաշխումը ըստ սերունդների",
      statsByBranch: "Ճյուղերի վիճակագրություն",
      statsMarriages: "Ամուսնական միություններ",
      statsPeopleCount: (n) => `${n} անձ`,
      legendTitle: "Տոհմի ճյուղեր",
      quickAdd: "Ավելացնել երեխա",
      quickDelete: "Ջնջել",
      // Settings tabs
      tabAppearance: "Արտաքին տեսք",
      tabDisplay: "Ցուցադրում",
      tabPrint: "Տպել",
      tabBackup: "Պահուստ",
      tabHelp: "Օգնություն",
      tabAuthor: "Հեղինակ",
      shareBtn: "Կիսվել հղումով",
      shareTitle: "Կիսվել հղումով",
      shareSubtitle: "Ստեղծեք դիտման կամ խմբագրման հղում",
      shareNew: "Նոր հղում",
      shareLabel: "Հղման անվանում",
      shareLabelPlaceholder: "Օր․ Ընտանեկան խմբի համար",
      shareLabelRequired: "Գրեք հղման անվանումը",
      shareModeView: "Դիտում",
      shareModeViewDesc: "Միայն դիտում, որոնում և վիճակագրություն՝ առանց փոփոխության։",
      shareModeEdit: "Խմբագրում",
      shareModeEditDesc: "Կարող է ավելացնել, փոխել և կապել անձանց։ Միայն վստահելի անձի։",
      shareExpiry: "Ժամկետ",
      shareDays7: "7 օր",
      shareDays30: "30 օր",
      shareDays90: "90 օր",
      shareNoExpiry: "Անժամկետ",
      shareUntil: "Մինչև",
      shareCreateBtn: "Ստեղծել հղում",
      shareCreatedTitle: "Հղումը պատրաստ է",
      shareOnceNote: "Ցուցադրվում է մեկ անգամ։ Պատճենեք և ուղարկեք։ Ցանկացած պահի կարող եք հետ կանչել։",
      shareCopy: "Պատճենել",
      shareCopied: "Հղումը պատճենվեց",
      shareCopyManual: "Պատճենեք ընտրված հղումը ձեռքով",
      shareDone: "Պատրաստ է",
      shareActive: "Գործող հղումներ",
      shareEmpty: "Գործող հղումներ դեռ չկան",
      shareRevoke: "Հետ կանչել",
      shareRevoked: "Հղումը չեղարկվեց",
      shareConfirmRevoke: (label) => `Չեղարկե՞լ «${label}» հղումը։`,
      shareErrGeneric: "Չհաջողվեց կատարել գործողությունը",
      shareBannerView: "Դիտման հղում",
      shareBannerEdit: "Խմբագրման հղում",
      otherParent: "Երկրորդ ծնող",
      parentUnknown: "Անհայտ կամ չնշված ծնող",
      currentPartnerGroup: "Գործող կողակից",
      formerPartnerGroup: "Նախկին կողակից",
      otherPersonGroup: "Տոհմածառի այլ անձ",
      unlinkedBtn: "Չկապակցված անձինք",
      treeReadable: "Մոտեցնել",
      backToFullTree: "Ամբողջ ծառը",
      saveFailed: "Փոփոխությունները չեն պահպանվել։ Ստուգեք կապը և կրկին փորձեք։",
      saveConflict: "Տոհմածառը փոխվել է այլ պատուհանում կամ սարքում։ Ձեր փոփոխությունները չեն վերագրվել։",
      retryBtn: "Կրկին փորձել",
      reloadBtn: "Թարմացնել",
      photoProcessing: "Լուսանկարը մշակվում է…",
      photoReady: "Լուսանկարը պատրաստ է",
      layoutRadial: "Ծառ",
      layoutFan: "Հովհար",
      layoutScheme: "Սխեմա",
      layoutRoots: "Արմատ",
      livingFive: "Ողջերը՝ 5-րդից",
      branchFounder: "Հիմնադիր",
      shareConfirmLegal: "Իրավունք ունեմ փոխանցելու ընտրված տվյալները։ Հղումը ստացողը կարող է այն փոխանցել ուրիշին։ Խմբագրումը բացում է նաև մասնավոր դաշտերը։ Մուտքը միայն Հայաստանից է։",
      shareRules: "Կանոններ",
      expandBranch: "Բացել ճյուղը",
      collapseBranch: "Ծալել ճյուղը",
      schemeMap: "Տոհմածառի քարտեզ․ ընտրեք հատվածը կամ շարժվեք սլաքներով",
      expandAll: "Բացել բոլորը",
      collapseAll: "Ծալել",
      layoutAria: "Տոհմածառի դասավորություն",
      tabLineage: "Տոհմ և ազգ",
      lineageTitle: "Տոհմ և ազգ",
      lineageSubtitle: "Տոհմապետի յուրաքանչյուր որդուց առանձին ազգ, անկախ ազգանուններ, գույներ և դիտման ֆիլտր։",
      lineagePatriarch: "Հայտնաբերված տոհմապետ",
      lineageNoPatriarch: "Տոհմապետը դեռ նշված չէ",
      lineageSonsCount: (n) => `${n} որդի`,
      lineageCount: (n) => `${n} ազգ`,
      lineageAutoCreate: "Ստեղծել ազգեր որդիներից",
      lineageAutoSurnames: "Ավտոմատ «յան» ազգանուններ",
      lineageApplyBtn: "Կիրառել ժառանգներին",
      lineageApplyOne: "Կիրառել",
      lineageAutoGenBtn: "«յան»",
      lineageAutoInherit: "Ավտոմատ ժառանգել",
      lineageManualSafeHint: "Ձեռքով գրված ազգանունները երբեք չեն վերագրվում։",
      lineageNameLabel: "Ազգի անվանում (անկախ ազգանունից)",
      lineageSurnameLabel: "Ազգի լռելյայն ազգանուն",
      lineageSurnamePlaceholder: "օր․ Ստեփանյան",
      lineageColorLabel: "Գույն",
      lineageViewOnly: "Դիտել միայն",
      lineageViewingNow: "Ցուցադրվում է",
      lineageShareBtn: "Կիսվել",
      lineageSaveBtn: "Պահել փոփոխությունները",
      lineageSaved: "Տոհմի և ազգերի կարգավորումները պահպանվեցին",
      lineageCreatedMsg: (n) => n ? `Ստեղծվեց ${n} նոր ազգ` : "Բոլոր որդիների ազգերն արդեն ստեղծված են",
      lineageApplyConfirm: (n) => `Թարմացնե՞լ ${n} դատարկ կամ ավտոմատ ազգանուն «յան» ձևաչափով։ Ձեռքով գրված ազգանունները չեն փոխվի։`,
      lineageUpdatedSurnamesMsg: (n) => n ? `Թարմացվեց ${n} ազգանուն` : "Թարմացման ենթակա ազգանուններ չկան",
      lineageNoSurnamesMsg: "Ձեռքով գրված ազգանունները պահպանվեցին, փոփոխություն չկա։",
      lineageEmpty: "Ազգեր դեռ չկան։ Տոհմապետին որդի ավելացրեք կամ սեղմեք վերևի կոճակը։",
      lineageFilterActive: "Ցուցադրվում է միայն՝",
      lineageShowAll: "Ամբողջ ծառը",
      lineageTopSurnames: "Ազգանուններ",
      lineageIndependentNote: "Ազգի անվանումը և ազգանունն անկախ են․ անունը փոխելը չի փոխում ազգանունը։",
      lineageSonTag: "Որդու ազգ",
      lineageCustomTag: "Ճյուղ",
      shareScopeLabel: "Հասանելիության շրջանակ",
      shareScopeAll: "Ամբողջ տոհմածառը",
      shareScopeBadge: "Ազգ",
      shareBadgeAll: "Ամբողջը",
      legendFilterTip: "Դիտել միայն այս ազգը",
      drawerLineage: "Տոհմ և ազգ",
      drawerLang: "Լեզու",
      mShareTitle: "Կիսվել ազգով",
      mAllTree: "Ամբողջ ծառը",
      appearanceTitle: "Ֆոնի ընտրություն",
      appearanceNote: "Ընտրած ֆոնն անմիջապես կկիրառվի այս սարքում։",
      animationTitle: "Անիմացիա",
      animationSub: "Շարժման էֆեկտներ տոհմածառում",
      branchColorsTitle: "Ճյուղերի գույներ",
      saveColorsBtn: "Պահել գույները",
      displaySettingsTitle: "Ցուցադրման կարգավորումներ",
      clockTitle: "Ժամացույց",
      clockSub: "Ցուցադրել ժամացույցը էկրանին",
      legendSwitchTitle: "Ճյուղերի ցանկ",
      legendSwitchSub: "Ցուցակը ցույց տալ ձախ կողմում",
      backupTitle: "Պահուստային պատճեն",
      backupNote: "Արտահանեք կամ վերականգնեք ձեր ընտանիքի ամբողջ տոհմածառը։",
      backupDownloadBtn: "Ներբեռնել պատճենը",
      backupOpenPage: "Բացել պահուստի էջը",
      backupRestoreBtn: "Վերականգնել ֆայլից",
      backupWarning: "Վերականգնումը կփոխարինի ձեր ընթացիկ տոհմածառը։",
      helpTitle: "Օգնություն",
      authorTitle: "Հեղինակ • RoyalArm GEN",
      genLabelShort: "սեր․",
      aliveShort: "ողջ",
      deadShort: "մահ",
      maleShort: "Տ",
      femaleShort: "Կ",
    },
    en: {
      title: "Family Tree",
      profileAria: "Profile and tools",
      zoomOut: "Zoom out",
      zoomIn: "Zoom in",
      resetView: "Center tree",
      fullscreen: "Fullscreen",
      search: "Search",
      stats: "Statistics",
      backup: "Backup & Restore",
      mcp: "Assistant",
      settings: "Settings",
      lightTheme: "Light theme",
      darkTheme: "Dark theme",
      language: "Language",
      logout: "Sign out",
      close: "Close",
      cancel: "Cancel",
      save: "Save",
      edit: "Edit",
      openCard: "Open card",
      delete: "Delete",
      tabCollaborators: "Users",
      collabMenuBtn: "Users & access",
      collabTitle: "User access & editors",
      collabSubtitle: "Grant named username & password access to view or edit your tree (separate from share links).",
      collabNew: "New user",
      collabFullName: "Full name",
      collabUsername: "Username (3–32 latin/digits)",
      collabPassword: "Password (min 10 chars)",
      collabGenPass: "Generate",
      collabCreateBtn: "Create access account",
      collabCreatedTitle: "Login credentials ready",
      collabOnceNote: "Shown only once. Copy and send securely to the trusted person.",
      collabCopyCreds: "Copy credentials",
      collabActive: "Access accounts",
      collabEmpty: "No collaborator accounts yet.",
      collabRoleView: "Viewer",
      collabRoleEdit: "Editor",
      collabStatusActive: "Active",
      collabStatusPaused: "Paused",
      collabStatusExpired: "Expired",
      collabPause: "Pause",
      collabEnable: "Enable",
      collabResetPass: "New password",
      collabDelete: "Remove",
      collabBannerEdit: "Editor account",
      collabBannerView: "Viewer account",
      mobileViewCard: "Card",
      mobileViewTree: "Tree",
      patriarch: "Patriarch",
      generationFmt: (n) => `Generation ${n}`,
      generationShort: (n) => `G${n}`,
      generationsCountFmt: (n) => `${n} ${n === 1 ? "generation" : "generations"}`,
      branchSuffix: "branch",
      branchLabel: "Branch",
      birth: "Born",
      death: "Died",
      age: "Age",
      lived: "Lived",
      yearsShort: "yrs",
      status: "Status",
      alive: "Living",
      deceased: "Deceased",
      isDeceasedLabel: "Deceased",
      deceasedDatesTitle: "Life years",
      birthPlace: "Birthplace",
      residence: "Residence",
      burialPlace: "Burial place",
      occupation: "Occupation",
      father: "Father",
      mother: "Mother",
      parentUnspecified: "Parent",
      wife: "Wife",
      husband: "Husband",
      spouse: "Spouse",
      sons: "Sons",
      daughters: "Daughters",
      children: "Children",
      grandchildren: "Grandchildren",
      greatGrandchildren: "Great-grandchildren",
      descendants: "Descendants",
      biography: "Biography",
      note: "Notes",
      socialLinks: "Links",
      documents: "Documents",
      source: "Source",
      photo: "Photo",
      addSon: "+ Son",
      addDaughter: "+ Daughter",
      addWife: "+ Wife",
      addHusband: "+ Husband",
      addSpouse: "+ Spouse",
      moveBranchLeft: "◀ Move left",
      moveBranchRight: "Move right ▶",
      branchMovedLeft: "Branch moved left ✅",
      branchMovedRight: "Branch moved right ✅",
      childCountLabel: "Count",
      addMultipleChildren: "+ Multiple children",
      bulkChildHeading: (n) => `Child ${n}`,
      bulkFillNameErr: (n) => `Enter first name for child ${n}`,
      bulkSaveBtn: (n) => `Save all (${n})`,
      bulkAddedMsg: (n) => `Added ${n} children ✅`,
      updatePreparingBanner: "⏳ System update in progress, please wait…",
      updateReadyBanner: (sec) => `✨ New update available, please wait (${sec}s)…`,
      updateModalOpenHint: "✨ Update available: finish or close this dialog to reload",
      updateRefreshNow: "Update now",
      updateNotifyAdminTitle: "System update notice",
      updateNotifyAdminDesc: "Notify connected users to wait before deploying a new update.",
      updateNotifyBtn: "Announce update",
      updateNotifyClearBtn: "Clear notice",
      updateNotifySent: "Pre-update notification sent to all users ✅",
      updateNotifyCleared: "Update notice cleared ✅",
      moreActions: "More actions",
      addAncestor: "Add ancestor",
      addFather: "Add father",
      addMother: "Add mother",
      changeLinks: "Edit relationships",
      setPatriarch: "Set as tree patriarch",
      firstName: "First name",
      lastName: "Last name",
      patronymic: "Patronymic",
      birthYear: "Birth year",
      deathYear: "Death year",
      birthDate: "Full birth date",
      deathDate: "Death date",
      sex: "Sex",
      sexUnknown: "Unspecified",
      male: "Male",
      female: "Female",
      moreSection: "More",
      marriageStatus: "Union status",
      marriageYear: "Marriage year",
      marriagePlace: "Marriage place",
      marriageEndYear: "End year",
      unionMarried: "Married",
      unionDivorced: "Divorced",
      unionWidowed: "Widowed",
      unionSeparated: "Separated",
      unionPartner: "Partner",
      uploadPhoto: "Upload photo",
      removePhoto: "Remove photo",
      photoUrlPlaceholder: "Image link or choose file",
      branchName: "Family branch",
      branchAutoHint: "Created automatically if left blank",
      addDocBtn: "+ Add document",
      addSocialBtn: "+ Add link",
      docTitlePlaceholder: "Title (e.g. Birth certificate)",
      docUrlPlaceholder: "Link (optional)",
      modalAddSon: "Add son",
      modalAddDaughter: "Add daughter",
      modalAddWife: "Add wife",
      modalAddHusband: "Add husband",
      modalAddAncestor: "Add ancestor",
      modalAddFather: "Add father",
      modalAddMother: "Add mother",
      modalEdit: "Edit person",
      modalLinks: "Family relationships",
      nameRequired: "First name is required",
      saved: "Saved",
      added: "Added",
      deleted: "Deleted",
      patriarchUpdated: "Patriarch updated",
      cannotDeletePatriarch: "The patriarch cannot be deleted",
      cannotDeleteHasChildren: "Cannot delete a person who has linked children",
      confirmDelete: (name) => `Delete "${name}" from the family tree?`,
      confirmSetPatriarch: (name) => `Set "${name}" as the main patriarch of this tree?`,
      confirmRemoveUnion: "Remove this marriage link?",
      errCycle: "This relationship would create a circular family link",
      errFemaleFather: "A female person cannot be assigned as father",
      errMaleMother: "A male person cannot be assigned as mother",
      errDuplicateUnion: "This marriage link already exists",
      searchTitle: "Search family tree",
      searchPlaceholder: "Name, birthplace, year, or note…",
      searchEmpty: "No matches found",
      noData: "No data",
      statsTitle: "Family Tree Statistics",
      statsTotal: "Total people",
      statsMales: "Men",
      statsFemales: "Women",
      statsAlive: "Living",
      statsDeceased: "Deceased",
      statsGenerations: "Generations",
      statsBranches: "Branches",
      statsLargestBranch: "Largest branch",
      statsOldestLiving: "Oldest living person",
      statsYoungest: "Youngest person",
      statsAvgAge: "Average age (living)",
      statsAvgLifespan: "Average lifespan",
      statsByGen: "Distribution by generation",
      statsByBranch: "Branch statistics",
      statsMarriages: "Marriages & unions",
      statsPeopleCount: (n) => `${n} people`,
      legendTitle: "Family branches",
      quickAdd: "Add child",
      quickDelete: "Delete",
      tabAppearance: "Appearance",
      tabDisplay: "Display",
      tabPrint: "Print",
      tabBackup: "Backup",
      tabHelp: "Help",
      tabAuthor: "Author",
      shareBtn: "Share link",
      shareTitle: "Share by link",
      shareSubtitle: "Create a view-only or edit link",
      shareNew: "New link",
      shareLabel: "Link label",
      shareLabelPlaceholder: "e.g. Family group",
      shareLabelRequired: "Enter a label for the link",
      shareModeView: "View",
      shareModeViewDesc: "Read-only tree, search, and statistics.",
      shareModeEdit: "Edit",
      shareModeEditDesc: "Can add, edit, and link people. Share only with someone you trust.",
      shareExpiry: "Expiration",
      shareDays7: "7 days",
      shareDays30: "30 days",
      shareDays90: "90 days",
      shareNoExpiry: "No expiry",
      shareUntil: "Until",
      shareCreateBtn: "Create link",
      shareCreatedTitle: "Link ready",
      shareOnceNote: "Shown once. Copy and share it. You can revoke it anytime.",
      shareCopy: "Copy",
      shareCopied: "Link copied",
      shareCopyManual: "Copy the selected link manually",
      shareDone: "Done",
      shareActive: "Active links",
      shareEmpty: "No active share links yet",
      shareRevoke: "Revoke",
      shareRevoked: "Link revoked",
      shareConfirmRevoke: (label) => `Revoke "${label}"?`,
      shareErrGeneric: "Action failed",
      shareBannerView: "View-only link",
      shareBannerEdit: "Edit link",
      otherParent: "Second parent",
      parentUnknown: "Unknown / unspecified parent",
      currentPartnerGroup: "Current partner",
      formerPartnerGroup: "Former partner",
      otherPersonGroup: "Another person in tree",
      unlinkedBtn: "Unlinked people",
      treeReadable: "Zoom in",
      backToFullTree: "Full tree",
      saveFailed: "Changes were not saved. Check your connection and retry.",
      saveConflict: "The tree was updated in another tab or device. Your changes were not overwritten.",
      retryBtn: "Retry",
      reloadBtn: "Reload",
      photoProcessing: "Processing photo…",
      photoReady: "Photo ready",
      layoutRadial: "Tree",
      layoutFan: "Fan",
      layoutScheme: "Chart",
      layoutRoots: "Roots",
      livingFive: "Living · Gen 5+",
      branchFounder: "Founder",
      shareConfirmLegal: "I have the right to share this data. Recipients can forward this link. Editors also see private fields. Access is limited to Armenia.",
      shareRules: "Terms",
      expandBranch: "Expand branch",
      collapseBranch: "Collapse branch",
      schemeMap: "Tree map. Select an area or use the arrow keys",
      expandAll: "Expand all",
      collapseAll: "Collapse",
      layoutAria: "Tree layout",
      tabLineage: "Lineage & Clan",
      lineageTitle: "Lineage & Clan",
      lineageSubtitle: "Separate lineage groups from each son of the patriarch, independent surnames, colors, and focused view.",
      lineagePatriarch: "Detected patriarch",
      lineageNoPatriarch: "No patriarch detected yet",
      lineageSonsCount: (n) => `${n} ${n === 1 ? "son" : "sons"}`,
      lineageCount: (n) => `${n} ${n === 1 ? "lineage" : "lineages"}`,
      lineageAutoCreate: "Create lineages from sons",
      lineageAutoSurnames: "Auto “-yan” surnames",
      lineageApplyBtn: "Apply to descendants",
      lineageApplyOne: "Apply",
      lineageAutoGenBtn: "-yan",
      lineageAutoInherit: "Auto-inherit",
      lineageManualSafeHint: "Manually entered surnames are never overwritten.",
      lineageNameLabel: "Lineage name (independent from surname)",
      lineageSurnameLabel: "Default lineage surname",
      lineageSurnamePlaceholder: "e.g. Stepanyan",
      lineageColorLabel: "Color",
      lineageViewOnly: "View only",
      lineageViewingNow: "Viewing",
      lineageShareBtn: "Share",
      lineageSaveBtn: "Save changes",
      lineageSaved: "Lineage settings saved",
      lineageCreatedMsg: (n) => n ? `Created ${n} new lineage(s)` : "All son lineages already exist",
      lineageApplyConfirm: (n) => `Update ${n} empty or auto-generated surname(s) with “-yan” endings? Manual surnames will remain untouched.`,
      lineageUpdatedSurnamesMsg: (n) => n ? `Updated ${n} surname(s)` : "No surnames needed updating",
      lineageNoSurnamesMsg: "All manual surnames preserved; no changes needed.",
      lineageEmpty: "No lineages yet. Add a son to the patriarch or click the button above.",
      lineageFilterActive: "Showing only:",
      lineageShowAll: "Full tree",
      lineageTopSurnames: "Surnames",
      lineageIndependentNote: "Lineage name and surname are managed independently.",
      lineageSonTag: "Son lineage",
      lineageCustomTag: "Branch",
      shareScopeLabel: "Share scope",
      shareScopeAll: "Entire family tree",
      shareScopeBadge: "Lineage",
      shareBadgeAll: "Full tree",
      legendFilterTip: "View only this lineage",
      drawerLineage: "Lineage & Clan",
      drawerLang: "Language",
      mShareTitle: "Share lineage",
      mAllTree: "Full tree",
      appearanceTitle: "Background",
      appearanceNote: "Selected background applies immediately on this device.",
      animationTitle: "Animations",
      animationSub: "Motion effects in the family tree",
      branchColorsTitle: "Branch colors",
      saveColorsBtn: "Save colors",
      displaySettingsTitle: "Display preferences",
      clockTitle: "Clock",
      clockSub: "Show the clock on screen",
      legendSwitchTitle: "Branch list",
      legendSwitchSub: "Show the list on the left",
      backupTitle: "Backup & Restore",
      backupNote: "Export or restore your entire family tree.",
      backupDownloadBtn: "Download backup",
      backupOpenPage: "Open backup page",
      backupRestoreBtn: "Restore from file",
      backupWarning: "Restoring will replace your current family tree.",
      helpTitle: "Help",
      authorTitle: "Author • RoyalArm GEN",
      genLabelShort: "gen",
      aliveShort: "alive",
      deadShort: "dec.",
      maleShort: "M",
      femaleShort: "F",
    },
    ru: {
      title: "Родословная",
      profileAria: "Профиль и инструменты",
      zoomOut: "Отдалить",
      zoomIn: "Приблизить",
      resetView: "Центрировать",
      fullscreen: "Полный экран",
      search: "Поиск",
      stats: "Статистика",
      backup: "Резервная копия",
      mcp: "Помощник",
      settings: "Настройки",
      lightTheme: "Светлая тема",
      darkTheme: "Тёмная тема",
      language: "Язык",
      logout: "Выход",
      close: "Закрыть",
      cancel: "Отмена",
      save: "Сохранить",
      edit: "Редактировать",
      openCard: "Открыть карточку",
      delete: "Удалить",
      tabCollaborators: "Пользователи",
      collabMenuBtn: "Пользователи и доступ",
      collabTitle: "Права доступа пользователей",
      collabSubtitle: "Выдайте отдельный логин и пароль для просмотра или редактирования родословной (кроме ссылок).",
      collabNew: "Новый пользователь",
      collabFullName: "Имя и фамилия",
      collabUsername: "Логин (3–32 лат./цифры)",
      collabPassword: "Пароль (мин. 10 символов)",
      collabGenPass: "Создать",
      collabCreateBtn: "Создать доступ",
      collabCreatedTitle: "Данные для входа готовы",
      collabOnceNote: "Пароль показывается один раз. Скопируйте и передайте доверенному лицу.",
      collabCopyCreds: "Копировать данные",
      collabActive: "Учётные записи доступа",
      collabEmpty: "Пользователи доступа пока не добавлены.",
      collabRoleView: "Читатель",
      collabRoleEdit: "Редактор",
      collabStatusActive: "Активен",
      collabStatusPaused: "Приостановлен",
      collabStatusExpired: "Истёк",
      collabPause: "Приостановить",
      collabEnable: "Включить",
      collabResetPass: "Новый пароль",
      collabDelete: "Удалить",
      collabBannerEdit: "Аккаунт редактора",
      collabBannerView: "Аккаунт читателя",
      mobileViewCard: "Карточка",
      mobileViewTree: "Дерево",
      patriarch: "Глава рода",
      generationFmt: (n) => `${n}-е поколение`,
      generationShort: (n) => `${n}-е`,
      generationsCountFmt: (n) => {
        const mod10 = n % 10, mod100 = n % 100;
        if (mod10 === 1 && mod100 !== 11) return `${n} поколение`;
        if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} поколения`;
        return `${n} поколений`;
      },
      branchSuffix: "ветвь",
      branchLabel: "Ветвь",
      birth: "Рождение",
      death: "Смерть",
      age: "Возраст",
      lived: "Прожил(а)",
      yearsShort: "л.",
      status: "Статус",
      alive: "Жив(а)",
      deceased: "Умер(ла)",
      isDeceasedLabel: "Умер(ла)",
      deceasedDatesTitle: "Годы жизни",
      birthPlace: "Место рождения",
      residence: "Место жительства",
      burialPlace: "Место захоронения",
      occupation: "Профессия",
      father: "Отец",
      mother: "Мать",
      parentUnspecified: "Родитель",
      wife: "Жена",
      husband: "Муж",
      spouse: "Супруг(а)",
      sons: "Сыновья",
      daughters: "Дочери",
      children: "Дети",
      grandchildren: "Внуки",
      greatGrandchildren: "Правнуки",
      descendants: "Потомки",
      biography: "Биография",
      note: "Заметка",
      socialLinks: "Ссылки",
      documents: "Документы",
      source: "Источник данных",
      photo: "Фото",
      addSon: "+ Сын",
      addDaughter: "+ Дочь",
      addWife: "+ Жена",
      addHusband: "+ Муж",
      addSpouse: "+ Супруг(а)",
      moveBranchLeft: "◀ Влево",
      moveBranchRight: "Вправо ▶",
      branchMovedLeft: "Ветвь перемещена влево ✅",
      branchMovedRight: "Ветвь перемещена вправо ▶",
      childCountLabel: "Количество",
      addMultipleChildren: "+ Несколько детей",
      bulkChildHeading: (n) => `Ребёнок ${n}`,
      bulkFillNameErr: (n) => `Введите имя ребёнка ${n}`,
      bulkSaveBtn: (n) => `Сохранить всех (${n})`,
      bulkAddedMsg: (n) => `Добавлено детей: ${n} ✅`,
      updatePreparingBanner: "⏳ Идёт обновление системы, пожалуйста, подождите…",
      updateReadyBanner: (sec) => `✨ Доступно обновление, пожалуйста, подождите (${sec}с)…`,
      updateModalOpenHint: "✨ Доступно обновление: сохраните или закройте окно для перезагрузки",
      updateRefreshNow: "Обновить сейчас",
      updateNotifyAdminTitle: "Уведомление об обновлении",
      updateNotifyAdminDesc: "Предупредите пользователей перед началом обновления системы.",
      updateNotifyBtn: "Объявить обновление",
      updateNotifyClearBtn: "Снять уведомление",
      updateNotifySent: "Уведомление об обновлении отправлено пользователям ✅",
      updateNotifyCleared: "Уведомление об обновлении снято ✅",
      moreActions: "Другие действия",
      addAncestor: "Добавить предка",
      addFather: "Добавить отца",
      addMother: "Добавить мать",
      changeLinks: "Изменить родственную связь",
      setPatriarch: "Сделать главой рода",
      firstName: "Имя",
      lastName: "Фамилия",
      patronymic: "Отчество",
      birthYear: "Год рождения",
      deathYear: "Год смерти",
      birthDate: "Полная дата рождения",
      deathDate: "Дата смерти",
      sex: "Пол",
      sexUnknown: "Не указан",
      male: "Мужской",
      female: "Женский",
      moreSection: "Дополнительно",
      marriageStatus: "Статус брака",
      marriageYear: "Год брака",
      marriagePlace: "Место брака",
      marriageEndYear: "Год окончания",
      unionMarried: "В браке",
      unionDivorced: "В разводе",
      unionWidowed: "Вдовец / Вдова",
      unionSeparated: "Раздельно",
      unionPartner: "Партнёр",
      uploadPhoto: "Загрузить фото",
      removePhoto: "Удалить фото",
      photoUrlPlaceholder: "Ссылка на фото или выберите файл",
      branchName: "Ветвь рода",
      branchAutoHint: "Создастся автоматически, если не указано",
      addDocBtn: "+ Добавить документ",
      addSocialBtn: "+ Добавить ссылку",
      docTitlePlaceholder: "Название (напр. Свидетельство)",
      docUrlPlaceholder: "Ссылка (необязательно)",
      modalAddSon: "Добавить сына",
      modalAddDaughter: "Добавить дочь",
      modalAddWife: "Добавить жену",
      modalAddHusband: "Добавить мужа",
      modalAddAncestor: "Добавить предка",
      modalAddFather: "Добавить отца",
      modalAddMother: "Добавить мать",
      modalEdit: "Редактирование",
      modalLinks: "Родственные связи",
      nameRequired: "Имя обязательно",
      saved: "Сохранено",
      added: "Добавлено",
      deleted: "Удалено",
      patriarchUpdated: "Глава рода обновлён",
      cannotDeletePatriarch: "Нельзя случайно удалить главу рода",
      cannotDeleteHasChildren: "Нельзя удалить: есть связанные дети",
      confirmDelete: (name) => `Удалить «${name}» из родословной?`,
      confirmSetPatriarch: (name) => `Сделать «${name}» главным главой рода?`,
      confirmRemoveUnion: "Удалить эту брачную связь?",
      errCycle: "Эта связь создаст циклическую зависимость",
      errFemaleFather: "Женщину нельзя указать как отца",
      errMaleMother: "Мужчину нельзя указать как мать",
      errDuplicateUnion: "Эта брачная связь уже существует",
      searchTitle: "Поиск по родословной",
      searchPlaceholder: "Имя, фамилия, место, год или заметка…",
      searchEmpty: "Ничего не найдено",
      noData: "Нет данных",
      statsTitle: "Статистика родословной",
      statsTotal: "Всего людей",
      statsMales: "Мужчины",
      statsFemales: "Женщины",
      statsAlive: "Живые",
      statsDeceased: "Умершие",
      statsGenerations: "Поколений",
      statsBranches: "Ветвей рода",
      statsLargestBranch: "Крупнейшая ветвь",
      statsYoungest: "Самый младший",
      statsOldestLiving: "Старейший живой",
      statsAvgAge: "Средний возраст",
      statsAvgLifespan: "Средняя продолжительность",
      statsByGen: "По поколениям",
      statsByBranch: "Статистика по ветвям",
      statsMarriages: "Брачных союзов",
      statsPeopleCount: (n) => `${n} чел.`,
      legendTitle: "Ветви рода",
      quickAdd: "Добавить ребёнка",
      quickDelete: "Удалить",
      tabAppearance: "Внешний вид",
      tabDisplay: "Отображение",
      tabPrint: "Печать",
      tabBackup: "Резервная копия",
      tabHelp: "Помощь",
      tabAuthor: "Автор",
      shareBtn: "Поделиться ссылкой",
      shareTitle: "Поделиться ссылкой",
      shareSubtitle: "Создайте ссылку для просмотра или редактирования",
      shareNew: "Новая ссылка",
      shareLabel: "Название ссылки",
      shareLabelPlaceholder: "Напр. Для семьи",
      shareLabelRequired: "Укажите название ссылки",
      shareModeView: "Просмотр",
      shareModeViewDesc: "Только просмотр, поиск и статистика без изменений.",
      shareModeEdit: "Редактирование",
      shareModeEditDesc: "Может добавлять, менять и связывать людей. Только для доверенных лиц.",
      shareExpiry: "Срок действия",
      shareDays7: "7 дней",
      shareDays30: "30 дней",
      shareDays90: "90 дней",
      shareNoExpiry: "Бессрочно",
      shareUntil: "До",
      shareCreateBtn: "Создать ссылку",
      shareCreatedTitle: "Ссылка готова",
      shareOnceNote: "Показывается один раз. Можно отозвать в любой момент.",
      shareCopy: "Копировать",
      shareCopied: "Ссылка скопирована",
      shareCopyManual: "Скопируйте выделенную ссылку вручную",
      shareDone: "Готово",
      shareActive: "Активные ссылки",
      shareEmpty: "Активных ссылок пока нет",
      shareRevoke: "Отозвать",
      shareRevoked: "Ссылка отозвана",
      shareConfirmRevoke: (label) => `Отозвать ссылку «${label}»?`,
      shareErrGeneric: "Не удалось выполнить действие",
      shareBannerView: "Ссылка для просмотра",
      shareBannerEdit: "Ссылка для редактирования",
      otherParent: "Второй родитель",
      parentUnknown: "Неизвестный / не указан",
      currentPartnerGroup: "Текущий супруг(а)",
      formerPartnerGroup: "Бывший супруг(а)",
      otherPersonGroup: "Другой человек в древе",
      unlinkedBtn: "Несвязанные люди",
      treeReadable: "Приблизить",
      backToFullTree: "Всё древо",
      saveFailed: "Изменения не сохранены. Проверьте соединение и повторите.",
      saveConflict: "Древо обновлено в другой вкладке или на другом устройстве. Ваши изменения не перезаписаны.",
      retryBtn: "Повторить",
      reloadBtn: "Обновить",
      photoProcessing: "Обработка фото…",
      photoReady: "Фото готово",
      layoutRadial: "Дерево",
      layoutFan: "Веер",
      layoutScheme: "Схема",
      layoutRoots: "Корни",
      livingFive: "Живые · 5+",
      branchFounder: "Основатель",
      shareConfirmLegal: "Я вправе передавать эти данные. Ссылку можно переслать. Редакторы видят и личные поля. Доступ только из Армении.",
      shareRules: "Правила",
      expandBranch: "Раскрыть ветвь",
      collapseBranch: "Свернуть ветвь",
      schemeMap: "Карта древа. Выберите область или используйте стрелки",
      expandAll: "Развернуть",
      collapseAll: "Свернуть",
      layoutAria: "Вид древа",
      tabLineage: "Род и ветви",
      lineageTitle: "Род и ветви",
      lineageSubtitle: "Отдельный род для каждого сына главы рода, независимые фамилии, цвета и режим просмотра.",
      lineagePatriarch: "Определённый глава рода",
      lineageNoPatriarch: "Глава рода пока не указан",
      lineageSonsCount: (n) => `${n} сын.`,
      lineageCount: (n) => `${n} ветв.`,
      lineageAutoCreate: "Создать ветви из сыновей",
      lineageAutoSurnames: "Автофамилии «-ян»",
      lineageApplyBtn: "Применить к потомкам",
      lineageApplyOne: "Применить",
      lineageAutoGenBtn: "-ян",
      lineageAutoInherit: "Автонаследование",
      lineageManualSafeHint: "Введённые вручную фамилии никогда не перезаписываются.",
      lineageNameLabel: "Название рода (независимо от фамилии)",
      lineageSurnameLabel: "Фамилия ветви по умолчанию",
      lineageSurnamePlaceholder: "напр. Степанян",
      lineageColorLabel: "Цвет",
      lineageViewOnly: "Только эта ветвь",
      lineageViewingNow: "Просмотр",
      lineageShareBtn: "Поделиться",
      lineageSaveBtn: "Сохранить изменения",
      lineageSaved: "Настройки рода и ветвей сохранены",
      lineageCreatedMsg: (n) => n ? `Создано ветвей: ${n}` : "Ветви для всех сыновей уже созданы",
      lineageApplyConfirm: (n) => `Обновить ${n} пустых или автоматических фамилий с суффиксом «-ян»? Ручные фамилии не изменятся.`,
      lineageUpdatedSurnamesMsg: (n) => n ? `Обновлено фамилий: ${n}` : "Нет фамилий для обновления",
      lineageNoSurnamesMsg: "Ручные фамилии сохранены, изменений нет.",
      lineageEmpty: "Ветвей пока нет. Добавьте сына главе рода или нажмите кнопку выше.",
      lineageFilterActive: "Показан только:",
      lineageShowAll: "Всё древо",
      lineageTopSurnames: "Фамилии",
      lineageIndependentNote: "Название ветви и фамилия управляются независимо.",
      lineageSonTag: "Линия сына",
      lineageCustomTag: "Ветвь",
      shareScopeLabel: "Область доступа",
      shareScopeAll: "Всё семейное древо",
      shareScopeBadge: "Ветвь",
      shareBadgeAll: "Всё древо",
      legendFilterTip: "Показать только эту ветвь",
      drawerLineage: "Род и ветви",
      drawerLang: "Язык",
      mShareTitle: "Поделиться ветвью",
      mAllTree: "Всё древо",
      appearanceTitle: "Выбор фона",
      appearanceNote: "Выбранный фон сразу применится на этом устройстве.",
      animationTitle: "Анимация",
      animationSub: "Эффекты движения в родословной",
      branchColorsTitle: "Цвета ветвей",
      saveColorsBtn: "Сохранить цвета",
      displaySettingsTitle: "Настройки отображения",
      clockTitle: "Часы",
      clockSub: "Показывать часы на экране",
      legendSwitchTitle: "Список ветвей",
      legendSwitchSub: "Показывать список слева",
      backupTitle: "Резервная копия",
      backupNote: "Экспортируйте или восстановите всё семейное древо.",
      backupDownloadBtn: "Скачать копию",
      backupOpenPage: "Открыть страницу копий",
      backupRestoreBtn: "Восстановить из файла",
      backupWarning: "Восстановление заменит текущее семейное древо.",
      helpTitle: "Помощь",
      authorTitle: "Автор • RoyalArm GEN",
      genLabelShort: "пок.",
      aliveShort: "жив",
      deadShort: "ум.",
      maleShort: "М",
      femaleShort: "Ж",
    },
  };

  function getLang() {
    try {
      const saved = localStorage.getItem("ft_lang_v1");
      if (saved && DICT[saved]) return saved;
    } catch {}
    return "hy";
  }

  function t(key, ...args) {
    const lang = getLang();
    const val = DICT[lang]?.[key] ?? DICT.hy[key] ?? key;
    return typeof val === "function" ? val(...args) : val;
  }

  window.FTI18N = { DICT, getLang, t };
})();
;
/* === js/modules/users.js === */
(function () {
  "use strict";

  async function apiJson(url, opts) {
    const res = await fetch(url, Object.assign({
      credentials: "same-origin",
      cache: "no-store",
      signal: AbortSignal.timeout(30000),
      headers: { "Content-Type": "application/json" },
    }, opts || {}));
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.ok !== true) {
      const err = new Error(data?.error || "Սերվերի պատասխանը սխալ է։");
      err.status = res.status;
      throw err;
    }
    return data;
  }

  window.FTUsers = {
    ensureAdminHard: function () {},
    ensureDefaults: function () {},
    listAll: function () { return []; },
    listActive: function () { return []; },
    getUser: function () { return null; },
    async authenticate(identifier, password) {
      return apiJson("/api/gen/auth/login", {
        method: "POST",
        body: JSON.stringify({ identifier, password }),
      });
    },
    async register({ username, email, fullName, password, policyVersion }) {
      return apiJson("/api/gen/auth/register", {
        method: "POST",
        body: JSON.stringify({ username, email, fullName, password, policyVersion }),
      });
    },
    async forgotPassword(identifier) {
      return apiJson("/api/gen/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ identifier }),
      });
    },
    async resetPassword(token, password) {
      return apiJson("/api/gen/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ token, password }),
      });
    },
    async logout() {
      return apiJson("/api/gen/auth/logout", { method: "POST" });
    },
    async me() {
      return apiJson("/api/gen/auth/me", { method: "GET" });
    },
    async fetchTree() {
      return await apiJson("/api/gen/tree", { method: "GET" });
    },
    async saveTree(people, branches, userId, expectedUpdatedAt, rootId) {
      const payload = { people, branches, userId };
      if (typeof expectedUpdatedAt === "number" && Number.isFinite(expectedUpdatedAt)) {
        payload.expectedUpdatedAt = expectedUpdatedAt;
      }
      if (rootId) payload.rootId = rootId;
      return await apiJson("/api/gen/tree", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    },
    async exportBackup() {
      return await apiJson("/api/gen/backup", { method: "GET" });
    },
    async restoreBackup(backup) {
      return await apiJson("/api/gen/backup", {
        method: "POST",
        body: JSON.stringify({ backup }),
      });
    },
    async listCollaborators() {
      return await apiJson("/api/gen/collaborators", { method: "GET" });
    },
    async manageCollaborators(payload) {
      return await apiJson("/api/gen/collaborators", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    },
  };
})();
;
/* === js/modules/users-ui.js === */
(() => {
  "use strict";

  const api = window.FTUsers;
  const keys = ["ft_session_v1", "ft_people_v1", "ft_branches_v1", "ft_root_id_v2"];
  const safePath = typeof location !== "undefined" ? String(location.pathname || "") : "";
  const isSharePage = safePath === "/share" || safePath === "/gen/share";
  const shareToken = isSharePage ? String(location.hash || "").slice(1).trim() : "";
  const isValidShareToken = /^sh1\.[1-9]\d{0,19}\.(?:[1-9]|10)\.[\w-]{43}$/.test(shareToken);
  let shareMode = null;
  window.FT = window.FT || {};
  let userId = null;
  let dirty = false;
  let saving;
  let timer;
  let lastKnownUpdatedAt = null;
  let lastSaveResult = { ok: true };

  function showSaveBanner(kind, message) {
    if (typeof document === "undefined" || !document.body || !document.createElement) return;
    let banner = document.getElementById("save-status-banner");
    if (!kind) {
      banner?.remove?.();
      return;
    }
    if (!banner) {
      banner = document.createElement("div");
      banner.id = "save-status-banner";
      banner.setAttribute("role", "alert");
      document.body.appendChild(banner);
    }
    banner.dataset.kind = kind;
    banner.replaceChildren();
    const txt = document.createElement("span");
    txt.textContent = message;
    banner.appendChild(txt);
    const btn = document.createElement("button");
    btn.type = "button";
    if (kind === "conflict") {
      btn.textContent = window.FTI18N?.t ? window.FTI18N.t("reloadBtn") : "Թարմացնել";
      btn.onclick = () => location.reload();
    } else {
      btn.textContent = window.FTI18N?.t ? window.FTI18N.t("retryBtn") : "Կրկին փորձել";
      btn.onclick = () => { pushNow(); };
    }
    banner.appendChild(btn);
  }

  function syncRootCache(people, explicitRootId, allowGlobalMobileKey) {
    const head = Array.isArray(people) ? people.find((p) => p && p.isHead === true && p.id != null) : null;
    const rootId = explicitRootId || (head ? String(head.id) : null);
    if (rootId) sessionStorage.setItem(keys[3], rootId);
    else sessionStorage.removeItem(keys[3]);
    if (allowGlobalMobileKey) {
      try {
        if (rootId) localStorage.setItem("ft_root_id_v1", rootId);
        else localStorage.removeItem("ft_root_id_v1");
      } catch {}
    }
    return rootId;
  }

  function renderShareBanner(mode, label, scopeName, customPrefix) {
    document.body.dataset.shareMode = mode;
    let banner = document.getElementById("share-banner");
    if (!banner) {
      banner = document.createElement("div");
      banner.id = "share-banner";
      const slot = document.body.classList.contains("mobile-tree")
        ? document.getElementById("mAccessBannerSlot")
        : null;
      (slot || document.body).appendChild(banner);
    }
    banner.dataset.mode = mode;
    banner.replaceChildren();
    const dot = document.createElement("span");
    dot.className = "sh-dot";
    const text = document.createElement("span");
    const modeKey = mode === "edit" ? "shareBannerEdit" : "shareBannerView";
    const prefix = customPrefix || (window.FTI18N?.t ? window.FTI18N.t(modeKey) : (mode === "edit" ? "Խմբագրման հղում" : "Դիտման հղում"));
    const parts = [prefix];
    if (scopeName) parts.push(scopeName);
    if (label && label !== scopeName) parts.push(label);
    text.textContent = parts.join(" · ");
    banner.append(dot, text);
  }

  function applyRoleUiRestrictions(user) {
    const isCollab = user?.accessType === "collaborator";
    const isShare = isSharePage || user?.id === "share";
    if (isCollab) {
      document.body.dataset.accessType = "collaborator";
      for (const id of ["btn-share", "gm-open", "btn-collab-users", "btn-backup", "mCollabOpen", "mLnAutoCreate", "mLnAutoSurnames"]) {
        const node = document.getElementById(id);
        if (node) node.hidden = true;
      }
      const modeText = window.FTI18N?.t
        ? window.FTI18N.t(user.accessRole === "edit" ? "collabBannerEdit" : "collabBannerView")
        : (user.accessRole === "edit" ? "Խմբագրիչ" : "Ընթերցող");
      renderShareBanner(
        user.accessRole === "edit" ? "edit" : "view",
        user.fullName || user.username,
        user.scopeName || user.ownerName || "",
        modeText,
      );
    } else if (isShare) {
      for (const id of ["btn-collab-users", "mCollabOpen"]) {
        const node = document.getElementById(id);
        if (node) node.hidden = true;
      }
    }
  }

  function showShareError(msg) {
    const el = document.getElementById("account-loading");
    if (!el) return;
    document.documentElement.setAttribute("data-loading", "");
    el.replaceChildren();
    const p = document.createElement("div");
    p.textContent = msg;
    const link = document.createElement("a");
    link.href = "/login";
    link.textContent = "Մուտք";
    el.append(p, link);
  }

  function clearTab() {
    userId = null;
    dirty = false;
    clearTimeout(timer);
    window.FT.people = [];
    window.FT.branches = [];
    for (const key of keys) sessionStorage.removeItem(key);
  }

  function leave() {
    if (isSharePage) {
      clearTab();
      showShareError("Հղումը չեղարկված է կամ ժամկետն ավարտվել է։");
      return;
    }
    document.documentElement.setAttribute("data-loading", "");
    clearTab();
    sessionStorage.removeItem("FT_PZ_STATE_V1");
    location.replace("/login");
  }

  async function loadSharedAccount() {
    clearTab();
    if (!isValidShareToken) {
      showShareError("Կիսվելու հղումը սխալ է կամ բացակայում է։");
      return false;
    }
    try {
      const res = await fetch("/api/gen/share/tree", {
        method: "GET",
        cache: "no-store",
        credentials: "omit",
        signal: AbortSignal.timeout(30000),
        headers: { Authorization: "Bearer " + shareToken },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.ok !== true) {
        showShareError(data?.error || "Հղումը չեղարկված է կամ ժամկետն ավարտվել է։");
        return false;
      }
      shareMode = data.mode === "edit" ? "edit" : "view";
      const people = data.people?.length ? data.people : [{
        id: "M-0001", name: data.ownerName || "Տոհմածառ", parentId: null,
        birthYear: null, deathYear: null, deceased: false, clan: null,
      }];
      const branches = data.branches || [];
      lastKnownUpdatedAt = typeof data.updatedAt === "number" ? data.updatedAt : null;
      const shareScopeClan = typeof data.scopeClan === "string" && data.scopeClan.trim() ? data.scopeClan.trim() : null;
      const shareScopeName = typeof data.scopeName === "string" && data.scopeName.trim() ? data.scopeName.trim() : "";
      const shareUser = {
        id: "share",
        username: "",
        fullName: data.ownerName || "Տոհմածառ",
        role: shareMode === "edit" ? "user" : "viewer",
        allowedClans: shareMode === "edit" ? (shareScopeClan ? [shareScopeClan] : ["*"]) : [],
        shareMode,
        shareLabel: data.label || "",
        scopeClan: shareScopeClan,
        scopeName: shareScopeName,
      };
      sessionStorage.setItem(keys[0], JSON.stringify(shareUser));
      sessionStorage.setItem(keys[1], JSON.stringify(people));
      sessionStorage.setItem(keys[2], JSON.stringify(branches));
      syncRootCache(people, data.rootId || null, false);
      userId = "share";
      window.FT.people = people;
      window.FT.branches = branches;
      applyRoleUiRestrictions(shareUser);
      renderShareBanner(shareMode, data.label || "", shareScopeName);
      document.getElementById("account-loading")?.remove();
      document.documentElement.removeAttribute("data-loading");
      window.dispatchEvent(new Event("ft:people"));
      return true;
    } catch {
      showShareError("Տոհմածառը չհաջողվեց բեռնել։ Փորձեք կրկին։");
      return false;
    }
  }

  async function loadAccount() {
    if (isSharePage) return loadSharedAccount();
    try {
      clearTab();
      const { user } = await api.me();
      if (!user?.id) {
        leave();
        return false;
      }
      const tree = await api.fetchTree();
      if (tree.userId !== user.id) {
        leave();
        return false;
      }
      // An empty account starts with its owner. Never import another browser user's tree.
      const people = tree.people?.length ? tree.people : [{
        id: "M-0001", name: user.fullName || user.username, parentId: null,
        birthYear: null, deathYear: null, deceased: false, clan: null,
      }];
      const branches = tree.branches || [];
      lastKnownUpdatedAt = typeof tree.updatedAt === "number" ? tree.updatedAt : null;
      sessionStorage.setItem(keys[0], JSON.stringify(user));
      sessionStorage.setItem(keys[1], JSON.stringify(people));
      sessionStorage.setItem(keys[2], JSON.stringify(branches));
      syncRootCache(people, tree.rootId || null, user?.accessType !== "collaborator" || !user?.scopeClan);
      userId = user.id;
      window.FT.people = people;
      window.FT.branches = branches;
      applyRoleUiRestrictions(user);
      document.getElementById("account-loading").remove();
      document.documentElement.removeAttribute("data-loading");
      window.dispatchEvent(new Event("ft:people"));
      window.dispatchEvent(new Event("ft:session"));
      return true;
    } catch (err) {
      if (err.status === 401) leave();
      else {
        const message = document.getElementById("account-loading");
        message.firstChild.textContent = "Տոհմածառը չհաջողվեց բեռնել։";
        const retry = document.createElement("a");
        retry.href = location.href;
        retry.textContent = "Փորձել կրկին";
        message.append(retry);
      }
      return false;
    }
  }

  async function flush() {
    if (isSharePage && shareMode !== "edit") {
      dirty = false;
      lastSaveResult = { ok: true };
      return lastSaveResult;
    }
    while (dirty && userId) {
      dirty = false;
      try {
        const peoplePayload = JSON.parse(sessionStorage.getItem(keys[1]));
        const branchesPayload = JSON.parse(sessionStorage.getItem(keys[2]));
        const head = Array.isArray(peoplePayload) ? peoplePayload.find((p) => p && p.isHead === true && p.id != null) : null;
        const rootId = head ? String(head.id) : (sessionStorage.getItem(keys[3]) || null);
        let res;
        if (isSharePage) {
          const r = await fetch("/api/gen/share/tree", {
            method: "POST",
            cache: "no-store",
            credentials: "omit",
            signal: AbortSignal.timeout(30000),
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + shareToken,
            },
            body: JSON.stringify({
              people: peoplePayload,
              branches: branchesPayload,
              rootId,
              expectedUpdatedAt: lastKnownUpdatedAt,
            }),
          });
          const data = await r.json().catch(() => ({}));
          if (!r.ok || data?.ok !== true) {
            const err = new Error(data?.error || "Save failed");
            err.status = r.status;
            throw err;
          }
          res = data;
        } else {
          res = await api.saveTree(peoplePayload, branchesPayload, userId, lastKnownUpdatedAt, rootId);
        }
        if (res && typeof res.updatedAt === "number") {
          lastKnownUpdatedAt = res.updatedAt;
        }
        showSaveBanner(null);
        lastSaveResult = { ok: true, updatedAt: lastKnownUpdatedAt };
      } catch (err) {
        if (err?.status === 401 || (isSharePage && err?.status === 403)) {
          leave();
          lastSaveResult = { ok: false, status: err.status, error: err.message };
          return lastSaveResult;
        }
        if (err?.status === 409 && err?.message === "conflict") {
          dirty = true;
          const msg = window.FTI18N?.t
            ? window.FTI18N.t("saveConflict")
            : "Տոհմածառը փոխվել է այլ պատուհանում կամ սարքում։ Ձեր փոփոխությունները չեն վերագրվել։";
          showSaveBanner("conflict", msg);
          lastSaveResult = { ok: false, conflict: true, status: 409, error: msg };
          return lastSaveResult;
        }
        if (err?.status === 409) {
          leave();
          lastSaveResult = { ok: false, status: 409, error: err.message };
          return lastSaveResult;
        }
        dirty = true;
        const msg = err?.message && err.status === 400
          ? err.message
          : (window.FTI18N?.t ? window.FTI18N.t("saveFailed") : "Փոփոխությունները չեն պահպանվել։ Ստուգեք կապը և կրկին փորձեք։");
        showSaveBanner("error", msg);
        lastSaveResult = { ok: false, status: err?.status || 0, error: msg };
        return lastSaveResult;
      }
    }
    return lastSaveResult;
  }

  function pushNow() {
    clearTimeout(timer);
    if (!saving) saving = flush().finally(() => { saving = null; });
    return saving;
  }

  function scheduleSave() {
    if (!userId) return;
    dirty = true;
    clearTimeout(timer);
    timer = setTimeout(pushNow, 300);
  }

  async function logout(event) {
    const button = event.currentTarget;
    button.disabled = true;
    try {
      const saved = await pushNow();
      if (!userId) return;
      if (!saved?.ok && !confirm("Դո՞ւրս գալ առանց փոփոխությունները պահպանելու։")) return;
      await api.logout();
      try { localStorage.setItem("gen-auth-change", String(Date.now())); } catch {}
      leave();
    } catch {
      window.alert("Չհաջողվեց դուրս գալ։ Փորձեք կրկին։");
    } finally {
      button.disabled = false;
    }
  }

  for (const id of ["btn-logout", "m-auth-btn"]) {
    document.getElementById(id)?.addEventListener("click", logout);
  }
  window.addEventListener("storage", event => {
    if (event.key === "gen-auth-change") leave();
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) location.reload();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && dirty) pushNow();
  });
  window.addEventListener("online", () => { if (dirty) pushNow(); });
  window.FTGenSync = { ready: loadAccount(), getUserId: () => userId, scheduleSave, pushNow };
})();
;
/* === js/core/kinship.js === */
/* assets/js/core/kinship.js
   Deterministic, cycle-safe, deduplicated genealogy graph & statistics engine.
   Supports GEDCOM 7-style fatherId, motherId, symmetric multiple marriages (unions),
   AND strict backward compatibility with ambiguous legacy parentId records.
*/
(function (rootScope) {
  "use strict";

  const UNION_STATUSES = ["married", "divorced", "widowed", "separated", "partner"];
  const BRANCH_PALETTE = [
    "#55C9A5", "#38BDF8", "#A78BFA", "#F59E0B",
    "#FB7185", "#34D399", "#60A5FA", "#E879F9",
    "#FBBF24", "#2DD4BF", "#F87171", "#818CF8",
  ];

  function idStr(v) {
    if (v === null || v === undefined) return null;
    const s = String(v).trim();
    return s !== "" ? s : null;
  }

  function normSex(p) {
    if (!p) return "U";
    const raw = String(p.sex ?? p.gender ?? p.g ?? "").trim().toLowerCase();
    if (
      raw === "m" || raw === "male" || raw === "man" || raw === "1" ||
      raw === "տ" || raw === "տղամարդ" || raw.includes("արա") || raw === "мужской"
    ) return "M";
    if (
      raw === "f" || raw === "female" || raw === "woman" || raw === "2" ||
      raw === "կ" || raw === "կին" || raw === "աղջիկ" || raw.includes("իգ") || raw === "женский"
    ) return "F";
    return "U";
  }

  function isDeceased(p) {
    if (!p) return false;
    if (p.deceased === true || p.isDeceased === true || p.dead === true || p.isDead === true) return true;
    const st = String(p.status || "").trim().toLowerCase();
    if (st === "deceased" || st === "dead" || st === "rip") return true;
    if (parseYear(p.deathYear ?? p.diedYear ?? p.death) !== null) return true;
    if (String(p.deathDate || "").trim() !== "") return true;
    if (p.confirmedAlive === true) return false;
    const by = parseYear(p.birthYear ?? p.birthDate);
    if (by !== null && by > 0 && (new Date().getFullYear() - by) >= 115) return true;
    return false;
  }

  function parseYear(v) {
    if (v === null || v === undefined) return null;
    const s = String(v).trim();
    if (!s) return null;
    const m = s.match(/^(\d{1,4})/);
    if (!m) return null;
    const n = parseInt(m[1], 10);
    return Number.isFinite(n) && n >= 0 && n <= 2200 ? n : null;
  }

  function isLeapYear(y) {
    return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  }

  function daysInMonth(y, m) {
    if (m === 2) return isLeapYear(y) ? 29 : 28;
    return [4, 6, 9, 11].includes(m) ? 30 : 31;
  }

  function isValidPartialDate(raw) {
    const s = String(raw || "").trim();
    if (!s) return true;
    if (/^\d{4}$/.test(s)) {
      const y = parseInt(s, 10);
      return y >= 0 && y <= 2200;
    }
    const ym = /^(\d{4})-(\d{2})$/.exec(s);
    if (ym) {
      const y = parseInt(ym[1], 10), m = parseInt(ym[2], 10);
      return y >= 0 && y <= 2200 && m >= 1 && m <= 12;
    }
    const ymd = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (ymd) {
      const y = parseInt(ymd[1], 10), m = parseInt(ymd[2], 10), d = parseInt(ymd[3], 10);
      return y >= 0 && y <= 2200 && m >= 1 && m <= 12 && d >= 1 && d <= daysInMonth(y, m);
    }
    return false;
  }

  function parseFullDate(dateStr, yearFallback) {
    const s = String(dateStr || "").trim();
    const full = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (full && isValidPartialDate(s)) {
      return { y: parseInt(full[1], 10), m: parseInt(full[2], 10), d: parseInt(full[3], 10), exact: true };
    }
    const ym = s.match(/^(\d{4})-(\d{2})$/);
    if (ym && isValidPartialDate(s)) {
      return { y: parseInt(ym[1], 10), m: parseInt(ym[2], 10), d: null, exact: false };
    }
    const y = parseYear(s) ?? parseYear(yearFallback);
    return y !== null ? { y, m: null, d: null, exact: false } : null;
  }

  function compareTuples(a, b) {
    if (a.y !== b.y) return a.y - b.y;
    if (a.m !== null && b.m !== null && a.m !== b.m) return a.m - b.m;
    if (a.m !== null && b.m !== null && a.d !== null && b.d !== null && a.d !== b.d) return a.d - b.d;
    return 0;
  }

  function validatePersonDates(p, todayOverride) {
    const now = todayOverride instanceof Date ? todayOverride : new Date();
    const today = { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
    const bRaw = String(p?.birthDate || "").trim();
    const dRaw = String(p?.deathDate || "").trim();
    if (bRaw && !isValidPartialDate(bRaw)) {
      return { ok: false, error: `Անվավեր ծննդյան ամսաթիվ (${bRaw})` };
    }
    if (dRaw && !isValidPartialDate(dRaw)) {
      return { ok: false, error: `Անվավեր մահվան ամսաթիվ (${dRaw})` };
    }
    const bYear = p?.birthYear !== null && p?.birthYear !== undefined && String(p.birthYear).trim() !== ""
      ? parseYear(p.birthYear)
      : null;
    const dYear = p?.deathYear !== null && p?.deathYear !== undefined && String(p.deathYear).trim() !== ""
      ? parseYear(p.deathYear)
      : null;
    const bDateYear = bRaw ? parseYear(bRaw) : null;
    const dDateYear = dRaw ? parseYear(dRaw) : null;

    if (bYear !== null && bDateYear !== null && bYear !== bDateYear) {
      return { ok: false, error: `Ծննդյան տարեթիվը (${bYear}) հակասում է ամսաթվին (${bRaw})` };
    }
    if (dYear !== null && dDateYear !== null && dYear !== dDateYear) {
      return { ok: false, error: `Մահվան տարեթիվը (${dYear}) հակասում է ամսաթվին (${dRaw})` };
    }
    const birth = parseFullDate(bRaw, bYear);
    const death = parseFullDate(dRaw, dYear);
    if (birth && compareTuples(birth, today) > 0) {
      return { ok: false, error: "Ծննդյան ամսաթիվը չի կարող ապագայում լինել" };
    }
    if (death && compareTuples(death, today) > 0) {
      return { ok: false, error: "Մահվան ամսաթիվը չի կարող ապագայում լինել" };
    }
    if (birth && death) {
      if (compareTuples(death, birth) < 0) {
        return { ok: false, error: "Մահվան ամսաթիվը չի կարող նախորդել ծննդյանը" };
      }
      if (death.y - birth.y > 130) {
        return { ok: false, error: `Անտրամաբանական կյանքի տևողություն (${death.y - birth.y} տ.)` };
      }
    }
    return { ok: true };
  }

  function validateParentChildDates(parent, child, role) {
    if (!parent || !child) return { ok: true };
    const pBirth = parseFullDate(parent.birthDate, parent.birthYear);
    const cBirth = parseFullDate(child.birthDate, child.birthYear);
    const pDeath = parseFullDate(parent.deathDate, parent.deathYear);
    if (pBirth && cBirth) {
      if (compareTuples(cBirth, pBirth) <= 0 || cBirth.y - pBirth.y < 10) {
        return { ok: false, error: `Երեխայի ծննդյան տարին (${cBirth.y}) չի կարող նախորդել կամ չափազանց մոտ լինել ծնողին (${pBirth.y})` };
      }
      const maxDiff = role === "mother" ? 100 : 110;
      if (cBirth.y - pBirth.y > maxDiff) {
        return { ok: false, error: `Ծնողի և երեխայի տարիքային տարբերությունն անտրամաբանական է (${cBirth.y - pBirth.y} տ.)` };
      }
    }
    if (pDeath && cBirth) {
      const allowAfter = role === "mother" ? 0 : 1;
      if (cBirth.y > pDeath.y + allowAfter) {
        return { ok: false, error: `Երեխայի ծննդյան տարին (${cBirth.y}) ծնողի մահից (${pDeath.y}) հետո է` };
      }
    }
    return { ok: true };
  }

  function calcAge(p, todayOverride) {
    const b = parseFullDate(p?.birthDate, p?.birthYear);
    if (!b) return null;
    const dead = isDeceased(p);
    const d = dead ? parseFullDate(p?.deathDate, p?.deathYear) : null;

    if (dead && !d) return null; // deceased without death year -> cannot know age/lifespan honestly

    const now = todayOverride instanceof Date ? todayOverride : new Date();
    const ref = dead
      ? d
      : { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate(), exact: true };

    let years = ref.y - b.y;
    let approximate = !(b.exact && ref.exact);
    if (b.m && ref.m) {
      if (ref.m < b.m || (ref.m === b.m && b.d && ref.d && ref.d < b.d)) {
        years -= 1;
      }
    }
    if (!Number.isFinite(years) || years < 0 || years > 130) return null;
    return { years, isLived: dead, approximate };
  }

  function formatDateDisplay(dateStr, yearNum) {
    const s = String(dateStr || "").trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
      const [y, m, d] = s.split("-");
      return `${d}.${m}.${y}`;
    }
    if (/^\d{4}-\d{2}$/.test(s)) {
      const [y, m] = s.split("-");
      return `${m}.${y}`;
    }
    const y = parseYear(yearNum) ?? parseYear(s);
    return y !== null ? String(y) : "";
  }

  function getFullName(p) {
    if (!p) return "";
    const n = String(p.name || "").trim();
    if (n) return n;
    return [p.firstName, p.lastName].map((x) => String(x || "").trim()).filter(Boolean).join(" ").trim();
  }

  function composeName(firstName, lastName) {
    return [firstName, lastName].map((x) => String(x || "").trim()).filter(Boolean).join(" ").trim();
  }

  function splitLegacyName(p) {
    const fn = String(p?.firstName || "").trim();
    const ln = String(p?.lastName || "").trim();
    const pat = String(p?.patronymic || "").trim();
    if (fn || ln) return { firstName: fn, lastName: ln, patronymic: pat };
    const full = String(p?.name || "").trim();
    if (!full) return { firstName: "", lastName: "", patronymic: "" };
    const parts = full.split(/\s+/).filter(Boolean);
    return {
      firstName: parts[0],
      lastName: parts.length > 1 ? parts[parts.length - 1] : "",
      patronymic: pat || parts.slice(1, -1).join(" "),
    };
  }

  // Generate Armenian "-յան" surname from a given first name (safe for Latin too).
  // Preserves multi-word trimming and avoids double "յ" / "յա" artifacts.
  function surnameFromName(firstName) {
    const raw = String(firstName || "").trim().normalize("NFC");
    if (!raw) return "";
    const first = raw.split(/\s+/)[0].replace(/[^\p{L}\-]/gu, "");
    if (!first) return "";
    if (/[\u0531-\u0587]/u.test(first)) {
      if (first.length > 2 && /իա$/iu.test(first)) return (first.slice(0, -1) + "յան").slice(0, 80);
      if (first.length > 2 && /յա$/iu.test(first)) return (first + "ն").slice(0, 80);
      if (first.length > 2 && /յ$/iu.test(first)) return (first + "ան").slice(0, 80);
      if (first.length > 2 && /ի$/iu.test(first)) return (first.slice(0, -1) + "յան").slice(0, 80);
      return (first + "յան").slice(0, 80);
    }
    if (/[a-z]/i.test(first)) {
      if (first.length > 2 && /ya$/i.test(first)) return (first + "n").slice(0, 80);
      if (first.length > 2 && /y$/i.test(first)) return (first + "an").slice(0, 80);
      if (first.length > 2 && /i$/i.test(first)) return (first.slice(0, -1) + "yan").slice(0, 80);
      return (first + "yan").slice(0, 80);
    }
    return "";
  }

  // Resolve descendants in parent-first order, including unsorted imports.
  // Explicit surnames AND lineage-founder auto surnames start a new line.
  // Marriage links never transfer names.
  function fillSurnames(people) {
    const byId = new Map(people.filter(p => p && idStr(p.id)).map(p => [idStr(p.id), p]));
    const children = new Map();
    const queue = [];
    for (const person of byId.values()) {
      const parent = byId.get(idStr(person.fatherId)) || byId.get(idStr(person.motherId)) ||
        byId.get(idStr(person.parentId));
      const ln = splitLegacyName(person).lastName;
      const isManual = person.autoLastName !== true && Boolean(ln);
      const isLineageRoot = person.autoFromLineage === true && Boolean(ln);
      if (!parent || isManual || isLineageRoot) {
        queue.push(person);
        continue;
      }
      if (!children.has(parent)) children.set(parent, []);
      children.get(parent).push(person);
    }
    // Each child depends on at most one parent. Cycles without a source stay untouched.
    for (const parent of queue) {
      const lastName = splitLegacyName(parent).lastName;
      for (const child of children.get(parent) || []) {
        if (lastName || child.autoLastName === true) {
          child.firstName = splitLegacyName(child).firstName;
          child.lastName = lastName;
          child.name = composeName(child.firstName, lastName);
          child.autoLastName = true;
          if (!lastName && child.autoFromLineage === true) {
            delete child.autoFromLineage;
          }
        }
        queue.push(child);
      }
    }
    return people;
  }

  function patronymicFromFather(father) {
    if (!father || normSex(father) === "F") return "";
    const name = splitLegacyName(father).firstName;
    if (!/[Ա-Ֆա-ֆև]$/u.test(name)) return name;
    if (/ի$/iu.test(name)) return name.slice(0, -1) + "ու";
    return (name + (/[աո]$/iu.test(name) ? "յի" : "ի")).slice(0, 80);
  }

  // Input is a fresh account snapshot. Never replace a manually supplied spelling.
  function fillPatronymics(people) {
    const byId = new Map(people.filter(p => p && idStr(p.id)).map(p => [idStr(p.id), p]));
    for (const p of people) {
      if (!p || (p.autoPatronymic !== true && splitLegacyName(p).patronymic)) continue;
      const legacy = !p.fatherId && !p.motherId && byId.get(idStr(p.parentId));
      const father = byId.get(idStr(p.fatherId)) || (legacy && normSex(legacy) === "M" ? legacy : null);
      const value = father && father !== p ? patronymicFromFather(father) : "";
      if (value || p.autoPatronymic) {
        p.patronymic = value;
        p.autoPatronymic = true;
      }
    }
    return people;
  }

  function buildGraph(people) {
    const list = Array.isArray(people) ? people.filter((p) => p && idStr(p.id)) : [];
    const byId = new Map();
    for (const p of list) byId.set(idStr(p.id), p);

    const parentsOf = new Map(); // id -> { fatherId, motherId, legacyParentId, all: [] }
    const childrenSet = new Map(); // id -> Set<childId>
    const paternalChildrenSet = new Map(); // id -> Set<childId> (strictly fatherId OR ambiguous legacy parentId)
    const unionsById = new Map(); // id -> Map<partnerId, unionObj>

    for (const p of list) {
      const id = idStr(p.id);
      childrenSet.set(id, new Set());
      paternalChildrenSet.set(id, new Set());
      unionsById.set(id, new Map());
    }

    for (const p of list) {
      const id = idStr(p.id);
      const rawFather = idStr(p.fatherId);
      const rawMother = idStr(p.motherId);
      const rawLegacy = idStr(p.parentId);

      // Enforce validity + never treat known female as father or known male as mother
      const fatherOk = rawFather && rawFather !== id && byId.has(rawFather) && normSex(byId.get(rawFather)) !== "F";
      const motherOk = rawMother && rawMother !== id && byId.has(rawMother) && normSex(byId.get(rawMother)) !== "M";
      const fatherId = fatherOk ? rawFather : null;
      const motherId = motherOk && rawMother !== fatherId ? rawMother : null;

      // Ambiguous legacy parentId is preserved strictly as legacyParentId when neither fatherId nor motherId is assigned
      const legacyOk = !fatherId && !motherId && rawLegacy && rawLegacy !== id && byId.has(rawLegacy);
      const legacyParentId = legacyOk ? rawLegacy : null;

      const all = [];
      if (fatherId) {
        all.push(fatherId);
        childrenSet.get(fatherId).add(id);
        paternalChildrenSet.get(fatherId).add(id);
      }
      if (motherId) {
        all.push(motherId);
        childrenSet.get(motherId).add(id);
      }
      if (legacyParentId) {
        all.push(legacyParentId);
        childrenSet.get(legacyParentId).add(id);
        paternalChildrenSet.get(legacyParentId).add(id);
      }
      parentsOf.set(id, { fatherId, motherId, legacyParentId, all });
    }

    // Build symmetric deduplicated union registry
    const canonicalUnions = new Map(); // "min::max" -> union
    let uSeq = 1;
    for (const p of list) {
      const id = idStr(p.id);
      if (!Array.isArray(p.unions)) continue;
      for (const u of p.unions) {
        if (!u || typeof u !== "object") continue;
        const pid = idStr(u.partnerId);
        if (!pid || pid === id || !byId.has(pid)) continue;
        const [a, b] = id < pid ? [id, pid] : [pid, id];
        const key = `${a}::${b}`;
        if (!canonicalUnions.has(key)) {
          canonicalUnions.set(key, {
            id: idStr(u.id) || `U-${String(uSeq++).padStart(4, "0")}`,
            partnerA: a,
            partnerB: b,
            status: UNION_STATUSES.includes(String(u.status || "").toLowerCase()) ? String(u.status).toLowerCase() : "married",
            startDate: String(u.startDate || "").trim(),
            startYear: parseYear(u.startYear) ?? parseYear(u.startDate),
            endDate: String(u.endDate || "").trim(),
            endYear: parseYear(u.endYear) ?? parseYear(u.endDate),
            place: String(u.place || "").trim(),
            note: String(u.note || "").trim(),
          });
        }
      }
    }

    for (const u of canonicalUnions.values()) {
      unionsById.get(u.partnerA).set(u.partnerB, { ...u, partnerId: u.partnerB });
      unionsById.get(u.partnerB).set(u.partnerA, { ...u, partnerId: u.partnerA });
    }

    const sortPeople = (a, b) => {
      const ao = Number.isFinite(+a?.orderIndex) ? +a.orderIndex : (Number.isFinite(+a?.createdAt) ? +a.createdAt : Infinity);
      const bo = Number.isFinite(+b?.orderIndex) ? +b.orderIndex : (Number.isFinite(+b?.createdAt) ? +b.createdAt : Infinity);
      if (ao !== bo) return ao - bo;
      const ay = parseYear(a?.birthYear);
      const by = parseYear(b?.birthYear);
      if (ay !== null && by !== null && ay !== by) return ay - by;
      return getFullName(a).localeCompare(getFullName(b), "hy");
    };

    const childrenOf = new Map();
    const paternalChildrenOf = new Map();
    for (const p of list) {
      const id = idStr(p.id);
      childrenOf.set(id, [...childrenSet.get(id)].map((cid) => byId.get(cid)).filter(Boolean).sort(sortPeople));
      paternalChildrenOf.set(id, [...paternalChildrenSet.get(id)].map((cid) => byId.get(cid)).filter(Boolean).sort(sortPeople));
    }

    const unionsOf = new Map();
    for (const [id, uMap] of unionsById.entries()) {
      unionsOf.set(
        id,
        [...uMap.values()].sort((a, b) => (a.startYear ?? 9999) - (b.startYear ?? 9999)),
      );
    }

    return {
      list,
      byId,
      parentsOf,
      childrenOf,
      paternalChildrenOf,
      unionsOf,
      canonicalUnions: [...canonicalUnions.values()],
    };
  }

  function computeDescendantStats(personId, graph) {
    const startId = idStr(personId);
    if (!startId || !graph.byId.has(startId)) {
      return {
        sons: 0, daughters: 0, unknownChildren: 0, childrenTotal: 0,
        grandchildren: 0, greatGrandchildren: 0,
        totalDescendants: 0, livingDescendants: 0, deceasedDescendants: 0,
      };
    }

    const visited = new Set([startId]);
    let level = [startId];
    let sons = 0, daughters = 0, unknownChildren = 0;
    let grandchildren = 0, greatGrandchildren = 0;
    let livingDescendants = 0, deceasedDescendants = 0;
    let depth = 0;

    while (level.length) {
      const next = [];
      depth += 1;
      for (const curId of level) {
        const kids = graph.childrenOf.get(curId) || [];
        for (const kid of kids) {
          const kidId = idStr(kid.id);
          if (!kidId || visited.has(kidId)) continue;
          visited.add(kidId);
          next.push(kidId);
          if (isDeceased(kid)) deceasedDescendants += 1;
          else livingDescendants += 1;
          if (depth === 1) {
            const sx = normSex(kid);
            if (sx === "M") sons += 1;
            else if (sx === "F") daughters += 1;
            else unknownChildren += 1;
          } else if (depth === 2) {
            grandchildren += 1;
          } else if (depth === 3) {
            greatGrandchildren += 1;
          }
        }
      }
      level = next;
    }

    return {
      sons,
      daughters,
      unknownChildren,
      childrenTotal: sons + daughters + unknownChildren,
      grandchildren,
      greatGrandchildren,
      totalDescendants: livingDescendants + deceasedDescendants,
      livingDescendants,
      deceasedDescendants,
    };
  }

  function pickPatriarch(graph, savedRootId) {
    const saved = idStr(savedRootId);
    if (saved && graph.byId.has(saved)) return graph.byId.get(saved);
    const flaggedHead = graph.list.find((p) => p && p.isHead === true);
    if (flaggedHead) return flaggedHead;

    const candidates = graph.list.filter((p) => {
      const info = graph.parentsOf.get(idStr(p.id));
      return info && info.all.length === 0;
    });
    const pool = candidates.length ? candidates : graph.list;
    if (!pool.length) return null;

    // Prefer non-spouse-card founders with the largest descendant tree, then earliest birth year
    let best = null;
    let bestScore = -1;
    let bestBirth = Infinity;
    for (const cand of pool) {
      const desc = computeDescendantStats(cand.id, graph).totalDescendants;
      const nonSpouseBonus = cand.isSpouseCard ? 0 : 1_000_000;
      const score = nonSpouseBonus + desc;
      const by = parseYear(cand.birthYear) ?? 9999;
      if (score > bestScore || (score === bestScore && by < bestBirth)) {
        best = cand;
        bestScore = score;
        bestBirth = by;
      }
    }
    return best;
  }

  function computeGenerations(graph, patriarchId) {
    const gen = new Map();
    const rootId = idStr(patriarchId);
    if (!rootId || !graph.byId.has(rootId)) return gen;

    // BFS from patriarch down (shortest distance = primary generation)
    const queue = [[rootId, 1]];
    gen.set(rootId, 1);

    while (queue.length) {
      const [curId, g] = queue.shift();
      // Spouses share the same generation as their partner
      for (const u of graph.unionsOf.get(curId) || []) {
        if (!gen.has(u.partnerId)) {
          gen.set(u.partnerId, g);
          queue.push([u.partnerId, g]);
        }
      }
      for (const kid of graph.childrenOf.get(curId) || []) {
        const kidId = idStr(kid.id);
        if (!gen.has(kidId)) {
          gen.set(kidId, g + 1);
          queue.push([kidId, g + 1]);
        }
      }
    }

    // Handle any unlinked ancestor chains above patriarch cleanly
    let changed = true;
    let guard = 0;
    while (changed && guard < 100) {
      changed = false;
      guard++;
      for (const p of graph.list) {
        const id = idStr(p.id);
        if (!gen.has(id)) continue;
        const pInfo = graph.parentsOf.get(id);
        if (!pInfo) continue;
        for (const parId of pInfo.all) {
          if (!gen.has(parId)) {
            gen.set(parId, gen.get(id) - 1);
            changed = true;
          }
        }
      }
    }

    // Normalize minimum generation to 1
    let minG = Infinity;
    for (const v of gen.values()) minG = Math.min(minG, v);
    if (Number.isFinite(minG) && minG < 1) {
      const shift = 1 - minG;
      for (const [k, v] of gen.entries()) gen.set(k, v + shift);
    }
    return gen;
  }

  function hashColor(str) {
    let h = 0;
    const s = String(str || "");
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return BRANCH_PALETTE[h % BRANCH_PALETTE.length];
  }

  function computeBranchMap(graph, patriarchId, branches) {
    const branchMeta = new Map();
    for (const b of Array.isArray(branches) ? branches : []) {
      if (b && b.clan) branchMeta.set(String(b.clan), b);
    }

    const rootId = idStr(patriarchId);
    const branchOfPerson = new Map(); // personId -> branchDef
    const branchDefs = new Map(); // key -> branchDef

    const rootKids = rootId ? (graph.childrenOf.get(rootId) || []) : [];
    rootKids.forEach((kid, idx) => {
      const kidId = idStr(kid.id);
      const slug = idStr(kid.clan) || `branch-${kidId}`;
      const saved = branchMeta.get(slug);
      const founderName = getFullName(kid);
      const def = {
        key: slug,
        name: saved?.name || founderName || slug,
        color: saved?.color || BRANCH_PALETTE[idx % BRANCH_PALETTE.length],
        founderId: saved?.founderId ? idStr(saved.founderId) : kidId,
        isSonLineage: normSex(kid) === "M",
        surname: String(saved?.surname || "").trim(),
        autoSurname: saved?.autoSurname === true,
        customName: saved?.customName === true,
        customColor: saved?.customColor === true,
        autoCreated: saved?.autoCreated === true,
      };
      branchDefs.set(slug, def);
      branchOfPerson.set(kidId, def);
    });

    // BFS downward from each branch founder (never double-assigning if reachable via 2 lines)
    for (const [, def] of branchDefs.entries()) {
      if (!def.founderId) continue;
      const queue = [def.founderId];
      const seen = new Set([def.founderId]);
      while (queue.length) {
        const cur = queue.shift();
        if (!branchOfPerson.has(cur)) branchOfPerson.set(cur, def);
        // Spouses marrying into this branch share its color
        for (const u of graph.unionsOf.get(cur) || []) {
          if (!seen.has(u.partnerId) && u.partnerId !== rootId && !branchOfPerson.has(u.partnerId)) {
            seen.add(u.partnerId);
            branchOfPerson.set(u.partnerId, def);
          }
        }
        for (const ch of graph.childrenOf.get(cur) || []) {
          const cid = idStr(ch.id);
          if (!seen.has(cid) && cid !== rootId) {
            seen.add(cid);
            queue.push(cid);
          }
        }
      }
    }

    // Fallback for any orphan people or saved custom branches
    for (const p of graph.list) {
      const id = idStr(p.id);
      if (id === rootId || branchOfPerson.has(id)) continue;
      const slug = idStr(p.clan);
      if (!slug) continue;
      if (!branchDefs.has(slug)) {
        const saved = branchMeta.get(slug);
        branchDefs.set(slug, {
          key: slug,
          name: saved?.name || slug,
          color: saved?.color || hashColor(slug),
          founderId: saved?.founderId ? idStr(saved.founderId) : null,
          isSonLineage: false,
          surname: String(saved?.surname || "").trim(),
          autoSurname: saved?.autoSurname === true,
          customName: saved?.customName === true,
          customColor: saved?.customColor === true,
          autoCreated: saved?.autoCreated === true,
        });
      }
      branchOfPerson.set(id, branchDefs.get(slug));
    }

    return { branchDefs, branchOfPerson };
  }

  // Idempotently create one independent lineage entry per direct SON of the patriarch.
  // Preserves custom names, colors, surnames, and existing manual clan assignments.
  function ensureSonLineages(people, branches, savedRootId) {
    const list = Array.isArray(people) ? people : [];
    const curBranches = Array.isArray(branches) ? branches.map((b) => ({ ...b })) : [];
    const graph = buildGraph(list);
    const patriarch = pickPatriarch(graph, savedRootId);
    if (!patriarch) {
      return { people: list, branches: curBranches, patriarch: null, createdCount: 0, updatedCount: 0 };
    }
    const rootId = idStr(patriarch.id);
    const sons = (graph.childrenOf.get(rootId) || []).filter((k) => normSex(k) === "M");
    const byClan = new Map(curBranches.filter((b) => b && b.clan).map((b) => [String(b.clan), b]));
    const usedColors = new Set(curBranches.map((b) => b?.color).filter(Boolean));
    let createdCount = 0;
    let updatedCount = 0;

    for (let i = 0; i < sons.length; i++) {
      const son = sons[i];
      const sonId = idStr(son.id);
      const slug = idStr(son.clan) || `branch-${sonId}`;
      let br = byClan.get(slug);
      if (!br) {
        const freeColor = BRANCH_PALETTE.find((c) => !usedColors.has(c)) || BRANCH_PALETTE[i % BRANCH_PALETTE.length];
        usedColors.add(freeColor);
        const parts = splitLegacyName(son);
        br = {
          clan: slug,
          name: parts.firstName || getFullName(son) || slug,
          color: freeColor,
          founderId: sonId,
          autoCreated: true,
          customName: false,
          customColor: false,
          surname: "",
          autoSurname: false,
        };
        curBranches.push(br);
        byClan.set(slug, br);
        createdCount += 1;
      } else if (!br.founderId) {
        br.founderId = sonId;
        updatedCount += 1;
      }
      if (!idStr(son.clan)) {
        son.clan = slug;
        updatedCount += 1;
      }
      // Assign empty descendant clan fields without overwriting explicitly reassigned clans.
      const q = [sonId];
      const seen = new Set([sonId]);
      while (q.length) {
        const cur = q.shift();
        for (const ch of graph.childrenOf.get(cur) || []) {
          const cid = idStr(ch.id);
          if (!cid || seen.has(cid) || cid === rootId) continue;
          seen.add(cid);
          if (!idStr(ch.clan)) {
            ch.clan = slug;
            updatedCount += 1;
          }
          q.push(cid);
        }
      }
    }

    return { people: list, branches: curBranches, patriarch, createdCount, updatedCount };
  }

  // Safely generate/apply lineage surnames ("-յան" or explicit branch.surname) down descendants.
  // NEVER overwrites a manually supplied lastName (autoLastName !== true && non-empty).
  function applyLineageSurnames(people, branches, savedRootId, opts = {}) {
    const dryRun = Boolean(opts.dryRun);
    const work = dryRun ? JSON.parse(JSON.stringify(people || [])) : (Array.isArray(people) ? people : []);
    const graph = buildGraph(work);
    const patriarch = pickPatriarch(graph, savedRootId);
    const rootId = patriarch ? idStr(patriarch.id) : null;
    const { branchDefs } = computeBranchMap(graph, rootId, branches);
    const onlyKey = opts.onlyBranchKey ? String(opts.onlyBranchKey) : null;
    const branchSurnames = {};

    const beforeNames = new Map(work.filter((p) => p && idStr(p.id)).map((p) => [idStr(p.id), {
      lastName: splitLegacyName(p).lastName,
      name: getFullName(p),
    }]));

    for (const [key, def] of branchDefs.entries()) {
      if (onlyKey && key !== onlyKey && def.founderId !== onlyKey) continue;
      const founder = def.founderId ? graph.byId.get(def.founderId) : null;
      if (!founder) continue;
      const explicitSurname = String(def.surname || "").trim();
      const useAutoGen = opts.generateFromName === true || def.autoSurname === true;
      const generated = explicitSurname || (useAutoGen ? surnameFromName(splitLegacyName(founder).firstName) : "");
      if (!generated) continue;
      branchSurnames[key] = generated;

      const fParts = splitLegacyName(founder);
      const isManual = founder.autoLastName !== true && Boolean(fParts.lastName);
      if (!isManual && (opts.overwriteAuto !== false || !fParts.lastName)) {
        founder.firstName = fParts.firstName;
        founder.lastName = generated;
        founder.name = composeName(fParts.firstName, generated);
        founder.autoLastName = true;
        founder.autoFromLineage = true;
      }
    }

    // Propagate updated surname roots down descendants (respecting every manual override!).
    fillSurnames(work);

    const changes = [];
    for (const p of work) {
      if (!p || !idStr(p.id)) continue;
      const prev = beforeNames.get(idStr(p.id));
      const nextLn = splitLegacyName(p).lastName;
      if (prev && prev.lastName !== nextLn) {
        changes.push({ id: idStr(p.id), name: getFullName(p), from: prev.lastName, to: nextLn });
      }
    }

    return {
      people: dryRun ? (people || []) : work,
      changedCount: changes.length,
      changes,
      branchSurnames,
    };
  }

  // Deterministic lineage filter shared by Desktop view-only mode, Mobile focus mode, and stats.
  function filterPeopleByLineage(people, branches, savedRootId, lineageKey) {
    const key = idStr(lineageKey);
    if (!key) return null;
    const graph = buildGraph(people);
    const patriarch = pickPatriarch(graph, savedRootId);
    const rootId = patriarch ? idStr(patriarch.id) : null;
    const { branchDefs } = computeBranchMap(graph, rootId, branches);

    let def = branchDefs.get(key) || null;
    if (!def) {
      for (const cand of branchDefs.values()) {
        if (cand.founderId === key) { def = cand; break; }
      }
    }
    if (!def) return null;

    const memberIds = new Set();
    if (def.founderId && graph.byId.has(def.founderId)) {
      const q = [def.founderId];
      memberIds.add(def.founderId);
      while (q.length) {
        const cur = q.shift();
        for (const u of graph.unionsOf.get(cur) || []) {
          if (u.partnerId && u.partnerId !== rootId && graph.byId.has(u.partnerId) && !memberIds.has(u.partnerId)) {
            memberIds.add(u.partnerId);
          }
        }
        for (const ch of graph.childrenOf.get(cur) || []) {
          const cid = idStr(ch.id);
          if (cid && cid !== rootId && !memberIds.has(cid)) {
            memberIds.add(cid);
            q.push(cid);
          }
        }
      }
    }

    // Include explicitly tagged members of this lineage (excluding patriarch unless founder).
    for (const p of graph.list) {
      const pid = idStr(p.id);
      if (idStr(p.clan) === def.key && (pid !== rootId || def.founderId === rootId)) {
        memberIds.add(pid);
      }
    }

    const subset = graph.list.filter((p) => memberIds.has(idStr(p.id)));
    return {
      key: def.key,
      name: def.name,
      color: def.color,
      founderId: def.founderId,
      rootId: def.founderId && memberIds.has(def.founderId) ? def.founderId : (subset[0] ? idStr(subset[0].id) : null),
      branch: def,
      memberIds,
      people: subset,
    };
  }

  function computeLineageStats(people, branches, savedRootId, lineageKey) {
    const scoped = filterPeopleByLineage(people, branches, savedRootId, lineageKey);
    if (!scoped) return null;
    const stats = computeTreeStats(scoped.people, branches, scoped.rootId);
    const surnameCounts = new Map();
    for (const p of scoped.people) {
      const ln = splitLegacyName(p).lastName;
      if (!ln) continue;
      surnameCounts.set(ln, (surnameCounts.get(ln) || 0) + 1);
    }
    const surnames = [...surnameCounts.entries()]
      .sort((a, b) => (b[1] - a[1]) || a[0].localeCompare(b[0], "hy"))
      .map(([surname, count]) => ({ surname, count }));
    return {
      ...stats,
      key: scoped.key,
      name: scoped.name,
      color: scoped.color,
      founderId: scoped.founderId,
      founder: scoped.founderId ? stats.graph.byId.get(scoped.founderId) || null : null,
      branch: scoped.branch,
      surnames,
    };
  }

  /** Returns true for a wife who married into the family (no bloodline parents
   * in this tree, never the patriarch). Bloodline daughters are never excluded. */
  function isMarriedInWife(p, graph, patriarchId) {
    if (!p) return false;
    const id = idStr(p.id);
    if (!id || id === idStr(patriarchId)) return false;
    if (normSex(p) !== "F") return false;
    const pInfo = graph?.parentsOf?.get(id);
    if (pInfo && (pInfo.fatherId || pInfo.motherId || pInfo.legacyParentId)) return false;
    if (p.isSpouseCard === true) return true;
    const unions = graph?.unionsOf?.get(id) || [];
    if (unions.length > 0) return true;
    const children = graph?.childrenOf?.get(id) || [];
    return children.some((ch) => {
      const ci = graph?.parentsOf?.get(idStr(ch.id));
      return Boolean(ci?.fatherId && ci.fatherId !== id);
    });
  }

  function computeTreeStats(people, branches, savedRootId) {
    const graph = buildGraph(people);
    const patriarch = pickPatriarch(graph, savedRootId);
    const patriarchId = patriarch ? idStr(patriarch.id) : null;
    const gens = computeGenerations(graph, patriarchId);
    const { branchDefs, branchOfPerson } = computeBranchMap(graph, patriarchId, branches);

    let male = 0, female = 0, unknownGender = 0, alive = 0, deceased = 0, excludedWives = 0;
    let maxGen = 0;
    let oldestLiving = null;
    let youngestPerson = null;
    let livingAgeSum = 0, livingAgeCount = 0;
    let lifespanSum = 0, lifespanCount = 0;
    const genCounts = new Map();
    const branchStatsMap = new Map();

    for (const [key, def] of branchDefs.entries()) {
      branchStatsMap.set(key, {
        key,
        name: def.name,
        color: def.color,
        founderId: def.founderId,
        isSonLineage: Boolean(def.isSonLineage),
        surname: def.surname || "",
        autoSurname: Boolean(def.autoSurname),
        customName: Boolean(def.customName),
        customColor: Boolean(def.customColor),
        autoCreated: Boolean(def.autoCreated),
        total: 0,
        male: 0,
        female: 0,
        unknown: 0,
        alive: 0,
        deceased: 0,
        genSet: new Set(),
      });
    }

    for (const p of graph.list) {
      if (isMarriedInWife(p, graph, patriarchId)) {
        excludedWives += 1;
        continue;
      }
      const id = idStr(p.id);
      const sx = normSex(p);
      const dead = isDeceased(p);
      if (sx === "M") male += 1;
      else if (sx === "F") female += 1;
      else unknownGender += 1;
      if (dead) deceased += 1;
      else alive += 1;

      const g = gens.get(id);
      if (g) {
        maxGen = Math.max(maxGen, g);
        genCounts.set(g, (genCounts.get(g) || 0) + 1);
      }

      const ageInfo = calcAge(p);
      const by = parseYear(p.birthYear) ?? parseYear(p.birthDate);
      if (!dead && by !== null && ageInfo) {
        livingAgeSum += ageInfo.years;
        livingAgeCount += 1;
        if (!oldestLiving || by < oldestLiving.birthYear) {
          oldestLiving = { person: p, birthYear: by, age: ageInfo.years };
        }
      }
      if (dead && ageInfo && ageInfo.isLived) {
        lifespanSum += ageInfo.years;
        lifespanCount += 1;
      }
      if (by !== null) {
        if (!youngestPerson || by > youngestPerson.birthYear || (by === youngestPerson.birthYear && !dead)) {
          youngestPerson = { person: p, birthYear: by, age: ageInfo?.years ?? null, deceased: dead };
        }
      }

      // Count BOTH males AND females in branch statistics (fixes legacy legend exclusion bug!)
      const br = branchOfPerson.get(id);
      if (br && branchStatsMap.has(br.key)) {
        const bs = branchStatsMap.get(br.key);
        bs.total += 1;
        if (sx === "M") bs.male += 1;
        else if (sx === "F") bs.female += 1;
        else bs.unknown += 1;
        if (dead) bs.deceased += 1;
        else bs.alive += 1;
        if (g) bs.genSet.add(g);
      }
    }

    const branchList = [...branchStatsMap.values()]
      .map((b) => ({
        key: b.key,
        name: b.name,
        color: b.color,
        founderId: b.founderId,
        isSonLineage: b.isSonLineage,
        surname: b.surname,
        autoSurname: b.autoSurname,
        customName: b.customName,
        customColor: b.customColor,
        autoCreated: b.autoCreated,
        total: b.total,
        male: b.male,
        female: b.female,
        unknown: b.unknown,
        alive: b.alive,
        deceased: b.deceased,
        generations: b.genSet.size,
      }))
      .sort((a, b) => (b.total - a.total) || a.name.localeCompare(b.name, "hy"));

    const generationBreakdown = [...genCounts.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([generation, count]) => ({ generation, count }));

    return {
      graph,
      patriarch,
      patriarchId,
      generations: gens,
      branchOfPerson,
      total: male + female + unknownGender,
      excludedWives,
      male,
      female,
      unknownGender,
      alive,
      deceased,
      generationsCount: maxGen,
      branchCount: branchList.length,
      branches: branchList,
      largestBranch: branchList[0] || null,
      oldestLiving,
      youngestPerson,
      averageAge: livingAgeCount ? Math.round((livingAgeSum / livingAgeCount) * 10) / 10 : null,
      averageLifespan: lifespanCount ? Math.round((lifespanSum / lifespanCount) * 10) / 10 : null,
      generationBreakdown,
      unionsCount: graph.canonicalUnions.length,
    };
  }

  function wouldCreateCycle(people, childId, candidateParentId) {
    const cid = idStr(childId);
    const pid = idStr(candidateParentId);
    if (!cid || !pid) return false;
    if (cid === pid) return true;
    const graph = buildGraph(people);
    const stack = [pid];
    const seen = new Set();
    while (stack.length) {
      const cur = stack.pop();
      if (cur === cid) return true;
      if (seen.has(cur)) continue;
      seen.add(cur);
      const pInfo = graph.parentsOf.get(cur);
      if (!pInfo) continue;
      for (const up of pInfo.all) stack.push(up);
    }
    return false;
  }

  function validateRelation(people, kind, childId, targetId) {
    const graph = buildGraph(people);
    const cid = idStr(childId);
    const tid = idStr(targetId);
    if (!cid || !tid || !graph.byId.has(cid) || !graph.byId.has(tid)) {
      return { ok: false, errorKey: "noData" };
    }
    if (cid === tid) return { ok: false, errorKey: "errCycle" };
    const target = graph.byId.get(tid);

    if (kind === "father") {
      if (normSex(target) === "F") return { ok: false, errorKey: "errFemaleFather" };
      if (wouldCreateCycle(people, cid, tid)) return { ok: false, errorKey: "errCycle" };
      return { ok: true };
    }
    if (kind === "mother") {
      if (normSex(target) === "M") return { ok: false, errorKey: "errMaleMother" };
      if (wouldCreateCycle(people, cid, tid)) return { ok: false, errorKey: "errCycle" };
      return { ok: true };
    }
    if (kind === "union") {
      const existing = graph.unionsOf.get(cid) || [];
      if (existing.some((u) => u.partnerId === tid)) {
        return { ok: false, errorKey: "errDuplicateUnion" };
      }
      return { ok: true };
    }
    return { ok: true };
  }

  function addUnionSymmetrical(people, idA, idB, meta) {
    const a = people.find((p) => p && idStr(p.id) === idStr(idA));
    const b = people.find((p) => p && idStr(p.id) === idStr(idB));
    if (!a || !b || a.id === b.id) return { ok: false, errorKey: "errCycle" };
    a.unions = Array.isArray(a.unions) ? a.unions : [];
    b.unions = Array.isArray(b.unions) ? b.unions : [];
    if (a.unions.some((u) => idStr(u.partnerId) === idStr(b.id))) {
      return { ok: false, errorKey: "errDuplicateUnion" };
    }
    const uid = "U-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const status = UNION_STATUSES.includes(meta?.status) ? meta.status : "married";
    const base = {
      id: uid,
      status,
      startDate: String(meta?.startDate || "").trim(),
      startYear: parseYear(meta?.startYear ?? meta?.startDate),
      endDate: String(meta?.endDate || "").trim(),
      endYear: parseYear(meta?.endYear ?? meta?.endDate),
      place: String(meta?.place || "").trim(),
      note: String(meta?.note || "").trim(),
    };
    a.unions.push({ ...base, partnerId: b.id });
    b.unions.push({ ...base, partnerId: a.id });
    syncSpouseLegacyString(people, a);
    syncSpouseLegacyString(people, b);
    return { ok: true, id: uid };
  }

  function removeUnionSymmetrical(people, idA, idB) {
    const a = people.find((p) => p && idStr(p.id) === idStr(idA));
    const b = people.find((p) => p && idStr(p.id) === idStr(idB));
    if (a && Array.isArray(a.unions)) {
      const had = a.unions.some((u) => idStr(u.partnerId) === idStr(idB));
      a.unions = a.unions.filter((u) => idStr(u.partnerId) !== idStr(idB));
      if (had) syncSpouseLegacyString(people, a, { forceClear: true });
    }
    if (b && Array.isArray(b.unions)) {
      const had = b.unions.some((u) => idStr(u.partnerId) === idStr(idA));
      b.unions = b.unions.filter((u) => idStr(u.partnerId) !== idStr(idA));
      if (had) syncSpouseLegacyString(people, b, { forceClear: true });
    }
  }

  function syncSpouseLegacyString(people, person, opts) {
    const unions = Array.isArray(person.unions) ? person.unions : [];
    if (!unions.length && !opts?.forceClear) {
      // Preserve legacy free-text spouse names when no structured unions exist!
      return;
    }
    const byId = new Map(people.map((p) => [idStr(p.id), p]));
    const names = unions
      .map((u) => getFullName(byId.get(idStr(u.partnerId))))
      .filter(Boolean);
    person.spouse = names.join(", ").slice(0, 160);
  }

  function findSiblingMoveTargets(people, personId) {
    const targetId = idStr(personId);
    if (!targetId) return { siblings: [], idx: -1, leftTargetId: null, rightTargetId: null };
    const graph = buildGraph(people);
    const current = graph.byId.get(targetId);
    if (!current || current.isSpouseCard || current.isHead) {
      return { siblings: [], idx: -1, leftTargetId: null, rightTargetId: null };
    }
    const pInfo = graph.parentsOf.get(targetId) || {};
    const parentId = pInfo.fatherId || pInfo.legacyParentId || pInfo.motherId || null;
    if (!parentId) return { siblings: [], idx: -1, leftTargetId: null, rightTargetId: null };

    const rawSiblings = (graph.childrenOf.get(parentId) || []).filter((s) => s && !s.isSpouseCard);
    if (rawSiblings.length < 2) return { siblings: rawSiblings, idx: -1, leftTargetId: null, rightTargetId: null };

    const siblings = rawSiblings;
    const idx = siblings.findIndex((s) => idStr(s.id) === targetId);
    if (idx < 0) return { siblings: rawSiblings, idx: -1, leftTargetId: null, rightTargetId: null };

    return {
      parentId,
      siblings,
      idx,
      allSiblings: rawSiblings,
      leftTargetId: idx > 0 ? idStr(siblings[idx - 1].id) : null,
      rightTargetId: idx < siblings.length - 1 ? idStr(siblings[idx + 1].id) : null,
    };
  }

  function getSiblingMoveState(people, personId) {
    const info = findSiblingMoveTargets(people, personId);
    return {
      canLeft: Boolean(info.leftTargetId),
      canRight: Boolean(info.rightTargetId),
      index: info.idx,
      total: info.siblings.length,
    };
  }

  function moveSiblingOrder(people, personId, direction) {
    const dir = Number(direction) < 0 ? -1 : 1;
    const info = findSiblingMoveTargets(people, personId);
    const swapId = dir < 0 ? info.leftTargetId : info.rightTargetId;
    if (!swapId) return { ok: false, people };

    const allIds = info.allSiblings.map((s) => idStr(s.id));
    const idxA = allIds.indexOf(idStr(personId));
    const idxB = allIds.indexOf(swapId);
    if (idxA < 0 || idxB < 0) return { ok: false, people };

    const reorderedIds = allIds.slice();
    const movedId = reorderedIds[idxA];
    reorderedIds[idxA] = reorderedIds[idxB];
    reorderedIds[idxB] = movedId;

    const orderMap = new Map(reorderedIds.map((sid, i) => [sid, i]));
    const nextPeople = people.map((p) => {
      if (!p) return p;
      const pid = idStr(p.id);
      if (!orderMap.has(pid)) return p;
      return { ...p, orderIndex: orderMap.get(pid) };
    });
    const after = getSiblingMoveState(nextPeople, personId);
    return { ok: true, people: nextPeople, ...after };
  }

  const API = {
    BRANCH_PALETTE,
    UNION_STATUSES,
    normSex,
    isDeceased,
    isMarriedInWife,
    parseYear,
    parseFullDate,
    isValidPartialDate,
    compareTuples,
    validatePersonDates,
    validateParentChildDates,
    calcAge,
    formatDateDisplay,
    getFullName,
    composeName,
    splitLegacyName,
    surnameFromName,
    fillSurnames,
    patronymicFromFather,
    fillPatronymics,
    buildGraph,
    computeDescendantStats,
    pickPatriarch,
    computeGenerations,
    computeBranchMap,
    ensureSonLineages,
    applyLineageSurnames,
    filterPeopleByLineage,
    computeLineageStats,
    computeTreeStats,
    wouldCreateCycle,
    validateRelation,
    addUnionSymmetrical,
    removeUnionSymmetrical,
    syncSpouseLegacyString,
    getSiblingMoveState,
    moveSiblingOrder,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = API;
  }
  if (rootScope) {
    rootScope.FTKinship = API;
  }
})(typeof window !== "undefined" ? window : globalThis);
;
/* === js/core/stats.js === */
/* assets/js/core/stats.js
   Shared tree statistics engine.
   - Powers the upgraded Desktop Statistics Dashboard (#desktop-stats)
   - Preserves full backward compatibility with Mobile (#stTotal, #stAlive, #stMale, #stFemale, #stDeadNote, #stClans)
*/
(function () {
  "use strict";

  const LS_PEOPLE = "ft_people_v1";
  const LS_BRANCHES = "ft_branches_v1";

  function jparse(s, fallback) { try { return JSON.parse(s); } catch { return fallback; } }
  function t(key, ...args) {
    return window.FTI18N?.t ? window.FTI18N.t(key, ...args) : key;
  }

  function getPeople() {
    const raw = sessionStorage.getItem(LS_PEOPLE);
    const arr = jparse(raw || "[]", []);
    if (Array.isArray(arr) && arr.length) return arr.filter(Boolean);
    const fromState = window.FTAppState?.getPeople?.();
    if (Array.isArray(fromState) && fromState.length) return fromState.filter(Boolean);
    const fromFT = window.FT?.people;
    return Array.isArray(fromFT) ? fromFT.filter(Boolean) : [];
  }

  function getBranches() {
    const raw = sessionStorage.getItem(LS_BRANCHES);
    const arr = jparse(raw || "[]", []);
    if (Array.isArray(arr) && arr.length) return arr.filter(Boolean);
    const fromState = window.FTAppState?.getBranches?.();
    if (Array.isArray(fromState) && fromState.length) return fromState.filter(Boolean);
    return Array.isArray(window.FT?.branches) ? window.FT.branches : [];
  }

  function setText(id, v) {
    const el = document.getElementById(id);
    if (el) el.textContent = String(v);
  }

  function jumpToPerson(person, allPeople) {
    const dlg = document.getElementById("desktop-stats");
    if (dlg && dlg.open) dlg.close();
    if (!person) return;
    window.FTApp?.focusPerson?.(person.id);
    window.FTAppUI?.panel?.open?.(person, allPeople);
  }

  function runDesktop() {
    const K = window.FTKinship;
    const people = getPeople();
    const branches = getBranches();
    const savedRoot = window.FTAppState?.getRootId?.() || null;

    const stats = K.computeTreeStats(people, branches, savedRoot);

    setText("stTotal", stats.total);
    setText("stAlive", stats.alive);
    setText("stDead", stats.deceased);
    setText("stMale", stats.male);
    setText("stFemale", stats.female);
    setText("stGenerations", stats.generationsCount);
    setText("stBranchCount", stats.branchCount);
    setText("stMarriages", stats.unionsCount);
    setText("stAvgAge", stats.averageAge !== null ? `${stats.averageAge} ${t("yearsShort")}` : "—");
    setText("stAvgLifespan", stats.averageLifespan !== null ? `${stats.averageLifespan} ${t("yearsShort")}` : "—");

    const deadNote = document.getElementById("stDeadNote");
    if (deadNote) deadNote.textContent = stats.deceased ? `(${stats.deceased} ${t("statsDeceased").toLowerCase()})` : "";

    const sub = document.getElementById("stSub");
    if (sub) {
      const now = new Date();
      const locale = window.FTI18N?.getLang?.() === "en" ? "en-GB" : window.FTI18N?.getLang?.() === "ru" ? "ru-RU" : "hy-AM";
      sub.textContent = `${now.toLocaleDateString(locale)} · ${now.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" })}`;
    }

    // Highlight cards (clickable to navigate to person/branch!)
    const mountPersonHighlight = (id, info, metaText) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.replaceChildren();
      if (!info) {
        el.textContent = "—";
        return;
      }
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "st-jump-btn";
      const nm = document.createElement("strong");
      nm.textContent = K.getFullName(info);
      const subSpan = document.createElement("span");
      subSpan.textContent = metaText;
      btn.append(nm, subSpan);
      btn.addEventListener("click", () => jumpToPerson(info, people));
      el.appendChild(btn);
    };

    if (stats.largestBranch) {
      const lb = stats.largestBranch;
      const founder = lb.founderId ? stats.graph.byId.get(lb.founderId) : null;
      mountPersonHighlight(
        "stLargestBranch",
        founder || { id: "", name: lb.name },
        `${lb.name} · ${t("statsPeopleCount", lb.total)} (${lb.male} Տ / ${lb.female} Կ)`,
      );
      if (!founder) {
        const el = document.getElementById("stLargestBranch");
        if (el) el.textContent = `${lb.name} · ${t("statsPeopleCount", lb.total)}`;
      }
    } else {
      setText("stLargestBranch", "—");
    }

    mountPersonHighlight(
      "stOldestLiving",
      stats.oldestLiving?.person || null,
      stats.oldestLiving ? `${stats.oldestLiving.birthYear} · ${stats.oldestLiving.age} ${t("yearsShort")}` : "",
    );
    mountPersonHighlight(
      "stYoungest",
      stats.youngestPerson?.person || null,
      stats.youngestPerson
        ? `${stats.youngestPerson.birthYear}${stats.youngestPerson.age !== null ? ` · ${stats.youngestPerson.age} ${t("yearsShort")}` : ""}`
        : "",
    );

    // Generation distribution bars
    const genMount = document.getElementById("stGenBars");
    if (genMount) {
      genMount.replaceChildren();
      const maxCount = Math.max(1, ...stats.generationBreakdown.map((g) => g.count));
      if (!stats.generationBreakdown.length) {
        const empty = document.createElement("div");
        empty.className = "st-empty";
        empty.textContent = t("noData");
        genMount.appendChild(empty);
      } else {
        for (const item of stats.generationBreakdown) {
          const row = document.createElement("div");
          row.className = "st-bar-row";
          const lbl = document.createElement("span");
          lbl.className = "st-bar-lbl";
          lbl.textContent = t("generationFmt", item.generation);
          const track = document.createElement("div");
          track.className = "st-bar-track";
          const fill = document.createElement("div");
          fill.className = "st-bar-fill";
          fill.style.width = `${Math.max(4, Math.round((item.count / maxCount) * 100))}%`;
          track.appendChild(fill);
          const cnt = document.createElement("strong");
          cnt.className = "st-bar-cnt";
          cnt.textContent = String(item.count);
          row.append(lbl, track, cnt);
          genMount.appendChild(row);
        }
      }
    }

    // Per-branch cards (counting BOTH men AND women!)
    const mount = document.getElementById("stClans");
    if (mount) {
      mount.replaceChildren();
      if (!stats.branches.length) {
        const empty = document.createElement("div");
        empty.className = "st-empty";
        empty.textContent = t("noData");
        mount.appendChild(empty);
      } else {
        const totalAll = Math.max(1, stats.total);
        for (const b of stats.branches) {
          const card = document.createElement("button");
          card.type = "button";
          card.className = "st-clan-card";
          const pct = Math.round((b.total / totalAll) * 100);

          const head = document.createElement("div");
          head.className = "st-clan-head";
          const left = document.createElement("div");
          left.className = "st-clan-title";
          const dot = document.createElement("span");
          dot.className = "st-dot";
          dot.style.background = b.color;
          const nm = document.createElement("span");
          nm.textContent = b.name;
          left.append(dot, nm);
          const totalEl = document.createElement("strong");
          totalEl.textContent = t("statsPeopleCount", b.total);
          head.append(left, totalEl);

          const meta = document.createElement("div");
          meta.className = "st-clan-meta";
          meta.textContent = `${t("statsMales")}: ${b.male} · ${t("statsFemales")}: ${b.female} · ${t("statsAlive")}: ${b.alive}${b.deceased ? ` · ${t("statsDeceased")}: ${b.deceased}` : ""} · ${t("statsGenerations")}: ${b.generations}`;

          const track = document.createElement("div");
          track.className = "st-bar-track";
          const fill = document.createElement("div");
          fill.className = "st-bar-fill";
          fill.style.width = `${Math.max(4, pct)}%`;
          fill.style.background = b.color;
          track.appendChild(fill);

          card.append(head, meta, track);
          if (b.founderId && stats.graph.byId.has(b.founderId)) {
            card.addEventListener("click", () => jumpToPerson(stats.graph.byId.get(b.founderId), people));
          }
          mount.appendChild(card);
        }
      }
    }
  }

  function runMobile() {
    const K = window.FTKinship;
    const stats = K.computeTreeStats(
      getPeople(), getBranches(), window.FTAppState?.getRootId?.() || localStorage.getItem("ft_root_id_v1")
    );
    setText("stTotal", stats.total);
    setText("stAlive", stats.alive);
    setText("stMale", stats.male);
    setText("stFemale", stats.female);
    setText("stDeadNote", `(${stats.deceased} ${t("deadShort")})`);
    setText("stSub", `${stats.generationsCount} ${t("genLabelShort")} · ${stats.branchCount} ${t("branchSuffix")}`);

    const mount = document.getElementById("stClans");
    mount.replaceChildren();
    if (!stats.branches.length) {
      const empty = document.createElement("div");
      empty.className = "st-empty";
      empty.textContent = t("noData");
      mount.appendChild(empty);
    }
    for (const branch of stats.branches) {
      const ls = K.computeLineageStats(getPeople(), getBranches(), window.FTAppState?.getRootId?.() || localStorage.getItem("ft_root_id_v1"), branch.key);
      const row = document.createElement("div");
      row.className = "st-clan";
      row.style.borderLeft = "4px solid " + branch.color;
      const name = document.createElement("div");
      name.className = "st-clan-name";
      name.textContent = branch.name;
      const meta = document.createElement("div");
      meta.className = "st-clan-meta";
      meta.textContent = `${branch.total} ${t("statsTotal").toLowerCase()} · ${branch.alive} ${t("aliveShort")} · ${branch.deceased} ${t("deadShort")} · ${branch.male} ${t("maleShort")} / ${branch.female} ${t("femaleShort")} · ${branch.generations} ${t("genLabelShort")}`;
      row.append(name, meta);
      if (ls?.surnames?.length) {
        const sur = document.createElement("div");
        sur.className = "st-clan-meta";
        sur.style.marginTop = "2px";
        sur.textContent = `${t("lineageTopSurnames")}: ` + ls.surnames.slice(0, 3).map((s) => `${s.surname} (${s.count})`).join(", ");
        row.appendChild(sur);
      }
      mount.appendChild(row);
    }
  }

  function run() {
    if (document.getElementById("desktop-stats") && window.FTKinship) {
      runDesktop();
    } else if (document.getElementById('stClans') && window.FTKinship) {
      runMobile();
    }
  }

  window.FTStats = { render: run };
  if (document.getElementById("desktop-stats")) return;
  window.FTGenSync?.ready?.then((ready) => {
    if (!ready) return;
    document.addEventListener("visibilitychange", () => { if (!document.hidden) run(); });
    run();
  });
})();
;
