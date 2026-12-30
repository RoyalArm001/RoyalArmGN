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
/* === js/core/daylight.js === */
// GEN follows Armenian civil time even if the device uses another timezone.
(() => {
  "use strict";
  const hours = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Yerevan", hour: "numeric", hourCycle: "h23" });
  function light(choice, now = new Date()) {
    if (choice === "dark" || choice === "light") return choice === "light";
    const hour = Number(hours.format(now));
    return hour >= 7 && hour < 19;
  }

  function watch(key, render) {
    let choice;
    function apply() {
      try { choice = localStorage.getItem(key); } catch {}
      if (choice !== "dark" && choice !== "light") choice = "auto";
      render(light(choice), choice);
    }
    apply();
    const refresh = () => { if (!document.hidden && choice === "auto") apply(); };
    setInterval(refresh, 60000);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("storage", e => { if (e.key === key || !e.key) apply(); });
    return {
      get choice() { return choice; },
      set(value) {
        choice = value;
        try { localStorage.setItem(key, value); } catch {}
        apply();
      },
    };
  }
  window.FTDaylight = { light, watch };
})();
;
/* === js/core/scheme.js === */
/* Layout for the desktop descendant chart. Every family owns a rectangle,
   including its partner cards, children and the rails connecting them. */
(function (root) {
  "use strict";
  const width = 176, height = 148, gap = 24, rail = 24;
  const step = height + 58, partnerStep = width + 18;

  // Keep siblings in birth order. Balance columns by the height of their
  // subtrees so a large family doesn't force every sibling onto a single row.
  function columnsFor(blocks, isRoot) {
    if (!blocks.length) return [];
    const total = blocks.reduce((n, b) => n + b.h + gap, 0);
    let best, score = Infinity;
    const limit = Math.min(blocks.length, Math.ceil(2 * Math.sqrt(blocks.length)));
    for (let count = 1; count <= limit; count++) {
      const cols = [];
      let i = 0, remaining = total;
      for (let n = count; n; n--) {
        const target = remaining / n;
        const col = { items: [], w: 0, h: 0 };
        do {
          const b = blocks[i++];
          col.items.push(b);
          col.w = Math.max(col.w, b.w);
          col.h += b.h + gap;
        } while (i <= blocks.length - n &&
          (n === 1 || col.h + (blocks[i].h + gap) / 2 < target));
        remaining -= col.h;
        col.h -= gap;
        if (col.items.length > 1) col.w += rail;
        cols.push(col);
      }
      const w = cols.reduce((x, col) => x + col.w + gap, -gap);
      const h = step + Math.max(...cols.map(c => c.h));
      const cost = Math.max(w / (isRoot ? 1.85 : 1.45), h) + Math.sqrt(w * h) * 0.35;
      if (cost < score) { best = cols; score = cost; }
    }
    return best;
  }

  function layout(rootId, children, partners) {
    const positions = new Map();
    function measure(id) {
      const family = partners.get(id) || [];
      const kids = (children.get(id) || []).map(child => measure(String(child.id)));
      const cols = columnsFor(kids, id === rootId);
      const span = cols.reduce((x, c) => x + c.w + gap, -gap);
      const w = Math.max(width + family.length * partnerStep, span);
      const h = cols.length ? step + Math.max(...cols.map(c => c.h)) : height;
      // In very wide trees keep the parent above a visible line of descent,
      // instead of centering over several screens of empty space.
      let left = -span / 2, nearest = Infinity;
      for (const col of cols) {
        col.center = left + (col.w + (col.items.length > 1 ? rail : 0)) / 2;
        // In a mixed column line up short sibling cards with the first
        // expanded family, even if it is thousands of pixels wide.
        col.axis = col.items.find(b => b.cols.length)?.anchor || 0;
        const offset = col.center + col.axis;
        if (Math.abs(offset) < Math.abs(nearest)) nearest = offset;
        left += col.w + gap;
      }
      const room = (w - width - family.length * partnerStep) / 2;
      const anchor = cols.length && Math.abs(nearest) > width * 1.35
        ? Math.max(-room, Math.min(room, nearest)) : 0;
      return { id, cols, span, w, h, family, anchor };
    }
    function place(block, center, y, depth, via) {
      const { id, family, cols, span } = block;
      const x = center + block.anchor - family.length * partnerStep / 2;
      positions.set(id, { x, y, depth, via });
      family.forEach((p, i) => positions.set(String(p.person.id), {
        x: x + (i + 1) * partnerStep, y, depth, partnerId: id,
        isSpouse: p.isUnion, isCoParent: !p.isUnion, union: p.union,
      }));
      let left = center - span / 2;
      for (const col of cols) {
        const stacked = col.items.length > 1;
        const childX = center + col.center;
        let top = y + step;
        for (const child of col.items) {
          const room = (col.w - (stacked ? rail : 0) - child.w) / 2;
          const shift = Math.min(room, Math.max(-room, col.axis - child.anchor));
          place(child, childX + shift, top, depth + 1, stacked ? left : null);
          top += child.h + gap;
        }
        left += col.w + gap;
      }
    }
    const rootBlock = measure(rootId);
    place(rootBlock, rootBlock.family.length * partnerStep / 2 - rootBlock.anchor, 0, 0, null);
    return positions;
  }

  // Grow towards negative Y. Reserve space for short siblings below the
  // crown, so their widths never accumulate along a single open lineage.
  function roots(rootId, children, partners, crown) {
    const positions = new Map();
    function measure(id) {
      const family = partners.get(id) || [];
      const kids = (children.get(id) || []).map(kid => measure(String(kid.id)));
      const tips = kids.filter(kid => !kid.hasKids && !kid.family.length);
      const limbs = kids.filter(kid => kid.hasKids || kid.family.length);
      const cols = columnsFor(limbs, id === rootId);
      const span = cols.reduce((total, c) => total + c.w + gap, -gap);
      const lower = [];
      let base = 0, extent = 0;
      // A renderer can supply its own crown silhouette. Both views use
      // the same packing for expanded subtrees and connected partners.
      if (crown) {
        base = crown(tips, lower, limbs.length, id === rootId);
      } else {
        // Each band has two offset rows. The centre stays open for the stem.
        for (let i = 0; i < tips.length; i += 9) {
          const row = tips.slice(i, i + 9);
          const split = limbs.length || i + row.length < tips.length;
          const stagger = row.length > (split ? 4 : 5);
          const pitch = stagger ? 122 : 194;
          const half = Math.ceil(row.length / 2);
          row.forEach((kid, n) => {
            const rank = n < half ? half - n - 1 : n - half;
            const x = split ? (n < half ? -1 : 1) * (132 + pitch * rank)
              : (n - (row.length - 1) / 2) * pitch;
            const high = stagger && (split ? rank : n) % 2 === 1;
            const rise = base + 280 - Math.abs(x) * 0.085 + (high ? 194 : 0);
            lower.push({ kid, x, rise, high, base });
          });
          base += stagger ? 472 : 282;
        }
      }
      for (const tip of lower) extent = Math.max(extent, Math.abs(tip.x) + width / 2);
      const fork = base && limbs.length > 1 ? base + 24 : 0;
      const rise = base && limbs.length === 1 ? base + 156 : fork + 266;
      const w = Math.max(width + family.length * partnerStep, 2 * extent, span);
      const h = Math.max(height, ...lower.map(t => t.rise + height), ...cols.map(c => rise + c.h));
      return { id, family, lower, cols, w, h, span, rise, fork, hasKids: kids.length > 0 };
    }

    function grow(block, center, y, depth, route = {}) {
      const { id, family, cols, span } = block;
      const x = center - family.length * partnerStep / 2;
      positions.set(id, { x, y, depth, ...route });
      family.forEach((p, index) => positions.set(String(p.person.id), {
        x: x + (index + 1) * partnerStep, y, depth, partnerId: id,
        isSpouse: p.isUnion, isCoParent: !p.isUnion, union: p.union,
      }));
      for (const tip of block.lower) {
        grow(tip.kid, center + tip.x, y - tip.rise, depth + 1,
          { longRoot: tip.high, fork: tip.base, stem: center });
      }
      let left = center - span / 2;
      for (const col of cols) {
        const stacked = col.items.length > 1;
        const childX = left + (col.w + (stacked ? rail : 0)) / 2;
        let top = y - block.rise;
        for (const kid of col.items) {
          grow(kid, childX, top, depth + 1, {
            stem: center, fork: block.fork, via: stacked ? left + 6 : null,
          });
          top -= kid.h + gap;
        }
        left += col.w + gap;
      }
    }
    const start = measure(rootId);
    grow(start, start.family.length * partnerStep / 2, 0, 0);
    return positions;
  }

  const api = { layout, roots, width, height, step, partnerStep };
  if (typeof module !== "undefined") module.exports = api;
  else root.FTScheme = api;
})(globalThis);
;
/* === js/core/tree-view.js === */
(() => {
  // Move a composited copy of the outer SVG during a gesture. Commit the
  // exact vector transform once idle, so text remains sharp at every zoom.
  function camera(viewport, update) {
    const svg = viewport.ownerSVGElement;
    let frame, idle, base;
    function commit(x, y, s) {
      cancelAnimationFrame(frame);
      clearTimeout(idle);
      frame = 0;
      base = {x, y, s};
      viewport.classList.toggle("wood-compact", s < .38 && viewport.querySelector(".wood-art") !== null);
      svg.style.removeProperty("transform");
      viewport.setAttribute("transform", `translate(${x},${y}) scale(${s})`);
    }
    function move() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update(true);
        clearTimeout(idle);
        idle = setTimeout(() => update(false), 160);
      });
    }
    function preview(x, y, s) {
      if (!base) return commit(x, y, s);
      const k = s / base.s;
      svg.style.transform = `translate3d(${x - base.x * k}px,${y - base.y * k}px,0) scale(${k})`;
    }
    return {commit, move, preview};
  }
  window.FTTreeView = { camera };

  const key = "ft_hide_controls_v1";
  const root = document.documentElement;
  const eye = document.createElement("button");
  eye.type = "button";
  eye.id = "gen-eye";
  eye.setAttribute("aria-keyshortcuts", "H Escape");
  eye.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="slash" d="m3 3 18 18"/></svg>';
  document.body.append(eye);
  const hidden = () => root.classList.contains("gen-controls-hidden");
  function label() {
    const labels = {
      en: ["Hide controls", "Show controls"],
      ru: ["Скрыть управление", "Показать управление"],
      hy: ["Թաքցնել գործիքները", "Ցույց տալ գործիքները"]
    };
    const lang = window.FTI18N?.getLang?.() || root.lang;
    eye.title = (labels[lang] || labels.hy)[Number(hidden())] + " (H)";
    eye.setAttribute("aria-label", eye.title);
  }
  function setHidden(value, persist = true) {
    if (value) {
      const profile = document.getElementById("profile-tools");
      if (profile?.hidePopover && profile.matches(":popover-open")) profile.hidePopover();
      window.FTAppUI?.panel?.closeContextMenu?.();
    }
    root.classList.toggle("gen-controls-hidden", value);
    label();
    if (persist) {
      try { localStorage.setItem(key, value ? "1" : "0"); } catch {}
      document.dispatchEvent(new Event("ft:controls"));
    }
  }
  let initial = false;
  try { initial = localStorage.getItem(key) === "1"; } catch {}
  setHidden(initial, false);
  document.addEventListener("change", e => {
    if (e.target.matches?.("#lang-select,#mLangSelect")) label();
  });
  new MutationObserver(label).observe(root, {attributes:true, attributeFilter:["lang"]});
  eye.addEventListener("click", () => setHidden(!hidden()));
  window.addEventListener("keydown", e => {
    if (e.defaultPrevented || e.repeat || e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
    const restore = e.key === "Escape" && hidden();
    const shortcut = e.code === "KeyH" || e.key?.toLowerCase() === "h";
    if (!restore && (!shortcut || e.target.isContentEditable ||
        e.target.closest?.("input,textarea,select") ||
        document.querySelector(".m-sheet.is-open,.modal:not(.hidden):not([hidden]),dialog[open]"))) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    setHidden(!hidden());
  }, true);
})();
;
/* === js/core/botanical.js === */
/* 2.5D Illustrated Armenian Oak Family Tree renderer (strictly planar).
   - Mighty bell-skirted sculpted oak trunk with unified sinuous roots, bark furrows & sunlit ridges.
   - Sweeping S-curved cubic Bezier boughs with staggered organic flank forks & graceful twig tips.
   - 4-layer detailed veined oak-leaf canopy (airy sage rim, deep shadow mass, olive mid, sunlit tips).
   - Engraved cream uppercase <textPath> names (always upright L->R) + compact +N / −N counters.
   - Delicate cream oval daughter pills hugging their father's branch on short curved woody twigs.
   - Zero hardcoded family names. Shared by desktop, mobile, and print preview. */
(function (root) {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const THETA_MIN = (-166 * Math.PI) / 180;
  const THETA_MAX = (-14 * Math.PI) / 180;
  const TOTAL_SPAN = THETA_MAX - THETA_MIN;

  function svg(type, attrs, text) {
    const el = document.createElementNS(NS, type);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    if (text != null) el.textContent = text;
    return el;
  }

  const tr = (key, ...args) => root.FTI18N?.t ? root.FTI18N.t(key, ...args) : key;
  const r1 = (n) => Math.round(n * 10) / 10;
  const pt = (x, y) => r1(x) + "," + r1(y);

  function randomFor(seedStr) {
    let seed = 2166136261 | 0;
    const s = String(seedStr || "oak");
    for (let i = 0; i < s.length; i++) {
      seed ^= s.charCodeAt(i);
      seed = Math.imul(seed, 16777619) | 0;
    }
    return () => {
      seed = (Math.imul(1664525, seed) + 1013904223) | 0;
      return (seed >>> 0) / 4294967296;
    };
  }

  function createState() {
    let key, parents, counts, foldable;
    const closed = new Set();
    function sync(model) {
      const { layoutRootId, treeChildren, attachedPartners, placed } = model;
      const reset = key !== layoutRootId;
      if (reset) closed.clear();
      key = layoutRootId;
      parents = new Map();
      counts = new Map();
      const previous = foldable;
      foldable = new Set();
      for (const [id, children] of [...treeChildren].reverse()) {
        let count = 0;
        for (const kid of children) {
          const child = String(kid.id);
          parents.set(child, id);
          count += 1 + (counts.get(child) || 0);
        }
        for (const p of attachedPartners.get(id) || []) parents.set(String(p.person.id), id);
        counts.set(id, count);
        if (children.length && id !== key) {
          foldable.add(id);
          if (placed.size > 18 && (reset || !previous?.has(id))) closed.add(id);
        }
      }
      for (const id of closed) if (!foldable.has(id)) closed.delete(id);

      if (reset && placed.size > 100) {
        const rootKids = treeChildren.get(key) || [];
        let vis = 1 + rootKids.length;
        const ranked = rootKids
          .map((k) => ({ id: String(k.id), kids: (treeChildren.get(String(k.id)) || []).length, cnt: counts.get(String(k.id)) || 0 }))
          .filter((it) => it.kids > 0)
          .sort((a, b) => b.cnt - a.cnt);
        let opened = 0;
        for (const it of ranked) {
          if (opened >= 2) break;
          if (vis + it.kids <= 36 || opened === 0) {
            closed.delete(it.id);
            vis += it.kids;
            opened++;
          }
        }
      }
    }
    return {
      sync,
      reset() { key = undefined; closed.clear(); },
      count(id) { return counts.get(id) || 0; },
      collapsed(id) { return closed.has(id); },
      get hasBranches() { return Boolean(foldable?.size); },
      get allOpen() { return !closed.size; },
      toggle(id) {
        if (closed.delete(id)) return true;
        if (foldable.has(id)) closed.add(id);
        return false;
      },
      toggleAll() {
        if (closed.size) closed.clear();
        else for (const id of foldable) closed.add(id);
      },
      reveal(id, includeSelf = false) {
        let cur = includeSelf ? String(id) : parents?.get(String(id));
        while (cur) { closed.delete(cur); cur = parents?.get(cur); }
      },
    };
  }

  let measureCtx = null;
  function measureText(str, font, fallbackPx) {
    const s = String(str || "");
    if (!s) return 0;
    if (typeof document !== "undefined") {
      try {
        if (!measureCtx) measureCtx = document.createElement("canvas").getContext("2d");
        if (measureCtx) {
          measureCtx.font = font;
          return Math.ceil(measureCtx.measureText(s).width);
        }
      } catch {}
    }
    return Math.ceil(s.length * fallbackPx) + 6;
  }

  function displayFirstName(person, id) {
    if (!person) return String(id || "");
    const raw = String(person.name || [person.firstName, person.lastName].filter(Boolean).join(" ") || id || "").trim();
    return raw.split(/\s+/)[0] || raw;
  }

  function toUpperHy(str) {
    try { return String(str || "").toLocaleUpperCase("hy-AM"); }
    catch { return String(str || "").toUpperCase(); }
  }

  function normSex(person, K) {
    if (!person) return "M";
    if (K?.normSex) return K.normSex(person);
    const s = String(person.sex || person.gender || "").trim().toUpperCase();
    return s.startsWith("F") ? "F" : "M";
  }

  function isDaughterLeaf(id, model, state, full, K) {
    if (id === model.layoutRootId) return false;
    const person = model.graph?.byId?.get?.(id);
    if (!person) return false;
    const visKids = !full && state.collapsed(id) ? [] : model.treeChildren.get(id) || [];
    return normSex(person, K) === "F" && state.count(id) === 0 && visKids.length === 0;
  }

  function measurePerson(id, model, state, narrow, printing, isDaughter, isRoot, depth, K) {
    const person = model.graph?.byId?.get?.(id);
    const first = displayFirstName(person, id);
    const canFold = !isRoot && state.count(id) > 0 && !printing;
    const closed = canFold ? state.collapsed(id) : false;
    const count = canFold ? state.count(id) : 0;
    const counterText = canFold ? (closed ? "+" : "\u2212") + count : "";

    if (isDaughter) {
      const photo = person ? String(person.photoUrl || person.photo || "").trim() : "";
      const fs = 14;
      const nameFont = `650 ${fs}px system-ui, "Segoe UI", "Noto Sans Armenian", sans-serif`;
      const nameW = Math.max(32, Math.ceil(measureText(first, nameFont, fs * 0.68) * 1.04) + 4);
      const leftInset = photo ? 29 : 20;
      const rightPad = 12;
      const w = Math.ceil(leftInset + nameW + rightPad);
      const h = narrow ? 30 : 29;
      return { isDaughter: true, isRoot: false, first, label: first, canFold: false, closed: false, count: 0, counterText: "", counterW: 0, counterH: 0, photo, leftInset, rightPad, nameW, fs, w, h };
    }

    const label = toUpperHy(first);
    const fs = isRoot
      ? (narrow ? 23 : 27)
      : depth <= 1
        ? (narrow ? 16 : 18)
        : depth <= 2
          ? (narrow ? 14 : 15)
          : depth <= 4
            ? (narrow ? 12.5 : 13.5)
            : 12;
    const nameFont = `800 ${fs}px system-ui, "Segoe UI", "Noto Sans Armenian", sans-serif`;
    const counterFs = depth <= 1 ? 12.5 : (depth <= 2 ? 11.5 : 10.5);
    const counterFont = `700 ${counterFs}px system-ui, "Segoe UI", sans-serif`;
    const nameW = Math.max(42, Math.ceil(measureText(label, nameFont, fs * 0.72) * 1.07) + 8);
    const counterW = canFold ? Math.max(32, measureText(counterText, counterFont, counterFs * 0.68) + 14) : 0;
    const counterH = canFold ? (depth <= 1 ? 23 : depth <= 2 ? 21 : 19) : 0;
    const gap = canFold ? 8 : 0;
    const w = Math.ceil(nameW + gap + counterW + 20);
    const h = Math.max(fs + 14, counterH + 8);
    return { isDaughter: false, isRoot, first, label, canFold, closed, count, counterText, counterW, counterH, counterFs, gap, photo: "", leftInset: 0, rightPad: 0, nameW, fs, w, h };
  }

  // Adaptive branch widths: monotonically tapering from mighty trunk boughs to slender twigs.
  function branchWidths(depth, fs, childContCount) {
    const minTextW = fs + 11;
    let w0, w1;
    if (depth === 1) {
      w0 = Math.max(minTextW + 14, 48);
      w1 = childContCount >= 3 ? Math.max(minTextW + 8, 38) : childContCount >= 1 ? Math.max(minTextW + 4, 34) : Math.max(fs * 0.78, 12.5);
    } else if (depth === 2) {
      w0 = Math.max(minTextW + 4, 33);
      w1 = childContCount >= 3 ? Math.max(minTextW, 28) : childContCount >= 1 ? Math.max(fs + 8, 25) : Math.max(fs * 0.72, 10.5);
    } else if (depth === 3) {
      w0 = Math.max(fs + 10, 24);
      w1 = childContCount >= 1 ? Math.max(fs + 5, 20) : Math.max(fs * 0.68, 8.8);
    } else if (depth === 4) {
      w0 = Math.max(fs + 6, 19);
      w1 = childContCount >= 1 ? Math.max(fs + 2, 15.5) : 8.5;
    } else {
      w0 = Math.max(fs + 3, 14.5);
      w1 = childContCount >= 1 ? Math.max(fs, 11.5) : 7.0;
    }
    return [w0, w1];
  }

  function cubicPoint(p0, c1, c2, p3, t) {
    const u = 1 - t, uu = u * u, tt = t * t;
    return [
      uu * u * p0[0] + 3 * uu * t * c1[0] + 3 * u * tt * c2[0] + tt * t * p3[0],
      uu * u * p0[1] + 3 * uu * t * c1[1] + 3 * u * tt * c2[1] + tt * t * p3[1],
    ];
  }

  function cubicTangent(p0, c1, c2, p3, t) {
    const u = 1 - t;
    return [
      3 * u * u * (c1[0] - p0[0]) + 6 * u * t * (c2[0] - c1[0]) + 3 * t * t * (p3[0] - c2[0]),
      3 * u * u * (c1[1] - p0[1]) + 6 * u * t * (c2[1] - c1[1]) + 3 * t * t * (p3[1] - c2[1]),
    ];
  }

  function sampleCubic(p0, c1, c2, p3, steps = 26) {
    const pts = [];
    let total = 0;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const p = cubicPoint(p0, c1, c2, p3, t);
      if (i > 0) total += Math.hypot(p[0] - pts[i - 1].x, p[1] - pts[i - 1].y);
      pts.push({ t, x: p[0], y: p[1], s: total });
    }
    return { pts, length: total };
  }

  function pointAtArc(sampled, targetS) {
    const s = Math.max(0, Math.min(sampled.length, targetS));
    const { pts } = sampled;
    for (let i = 1; i < pts.length; i++) {
      if (pts[i].s >= s) {
        const a = pts[i - 1], b = pts[i];
        const f = b.s - a.s > 0.001 ? (s - a.s) / (b.s - a.s) : 0;
        return {
          x: a.x + (b.x - a.x) * f,
          y: a.y + (b.y - a.y) * f,
          ang: Math.atan2(b.y - a.y, b.x - a.x),
        };
      }
    }
    const last = pts[pts.length - 1], prev = pts[pts.length - 2];
    return { x: last.x, y: last.y, ang: Math.atan2(last.y - prev.y, last.x - prev.x) };
  }

  // Smooth filled tapered cubic Bezier limb.
  // For terminal limbs (`keepTextBand=true`), holds comfortable width across the inscribed text
  // zone (0..0.68) and then gracefully narrows down into organic twig thickness over (0.68..1.0)!
  function taperedCubicPath(p0, c1, c2, p3, startFullW, endFullW, steps = 22, flareAmp = 0.24, keepTextBand = false) {
    const left = [], right = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const [x, y] = cubicPoint(p0, c1, c2, p3, t);
      const [tx, ty] = cubicTangent(p0, c1, c2, p3, t);
      const len = Math.hypot(tx, ty) || 1;
      const nx = -ty / len, ny = tx / len;
      let baseW;
      if (keepTextBand) {
        // Hold cozy readable channel through t=0.68, then gracefully taper to slim twig base!
        const holdW = Math.max(endFullW + 9, startFullW * 0.64);
        if (t <= 0.66) baseW = startFullW + (holdW - startFullW) * (t / 0.66);
        else {
          const u = (t - 0.66) / 0.34;
          baseW = holdW + (endFullW - holdW) * Math.pow(u, 0.85);
        }
      } else {
        baseW = startFullW + (endFullW - startFullW) * Math.pow(t, 0.82);
      }
      const collar = flareAmp > 0 ? 1 + flareAmp * Math.pow(1 - t, 3.8) : 1;
      const half = Math.max(0.45, baseW * 0.5 * collar);
      left.push([x + nx * half, y + ny * half]);
      right.push([x - nx * half, y - ny * half]);
    }
    const [tx0, ty0] = cubicTangent(p0, c1, c2, p3, 0);
    const l0 = Math.hypot(tx0, ty0) || 1;
    const ux0 = tx0 / l0, uy0 = ty0 / l0;
    const capBack = Math.max(3, startFullW * 0.30);

    const [tx1, ty1] = cubicTangent(p0, c1, c2, p3, 1);
    const l1 = Math.hypot(tx1, ty1) || 1;
    const ux1 = tx1 / l1, uy1 = ty1 / l1;
    const tipExt = Math.max(1.5, endFullW * 0.25);

    let d = "M" + pt(left[0][0], left[0][1]);
    for (let i = 1; i < left.length; i++) d += "L" + pt(left[i][0], left[i][1]);
    d += `Q${pt(p3[0] + ux1 * tipExt, p3[1] + uy1 * tipExt)} ${pt(right[right.length - 1][0], right[right.length - 1][1])}`;
    for (let i = right.length - 2; i >= 0; i--) d += "L" + pt(right[i][0], right[i][1]);
    d += `Q${pt(p0[0] - ux0 * capBack, p0[1] - uy0 * capBack)} ${pt(left[0][0], left[0][1])}Z`;
    return d;
  }

  function barkGrainPath(p0, c1, c2, p3, startFullW, endFullW, sideFrac, wobbleAmp = 0, seedStr = "", keepTextBand = false) {
    const rnd = seedStr ? randomFor(seedStr) : null;
    let d = "";
    const steps = 12;
    for (let i = 0; i <= steps; i++) {
      const t = 0.05 + (i / steps) * 0.88;
      const [x, y] = cubicPoint(p0, c1, c2, p3, t);
      const [tx, ty] = cubicTangent(p0, c1, c2, p3, t);
      const len = Math.hypot(tx, ty) || 1;
      const holdW = Math.max(endFullW + 9, startFullW * 0.64);
      const wHere = keepTextBand
        ? (t <= 0.66 ? startFullW + (holdW - startFullW) * (t / 0.66) : holdW + (endFullW - holdW) * ((t - 0.66) / 0.34))
        : (startFullW + (endFullW - startFullW) * t);
      const wob = wobbleAmp ? Math.sin(t * Math.PI * 2.5) * wobbleAmp + (rnd ? (rnd() - 0.5) * wobbleAmp * 0.7 : 0) : 0;
      const off = wHere * 0.5 * sideFrac + wob;
      const gx = x + (-ty / len) * off, gy = y + (tx / len) * off;
      d += (i === 0 ? "M" : "L") + pt(gx, gy);
    }
    return d;
  }

  function centerlinePath(p0, c1, c2, p3) {
    const reverse = p3[0] < p0[0] - 0.5;
    if (reverse) {
      return {
        reverse: true,
        d: `M${pt(p3[0], p3[1])}C${pt(c2[0], c2[1])} ${pt(c1[0], c1[1])} ${pt(p0[0], p0[1])}`,
        sampled: sampleCubic(p3, c2, c1, p0, 28),
      };
    }
    return {
      reverse: false,
      d: `M${pt(p0[0], p0[1])}C${pt(c1[0], c1[1])} ${pt(c2[0], c2[1])} ${pt(p3[0], p3[1])}`,
      sampled: sampleCubic(p0, c1, c2, p3, 28),
    };
  }

  function segIntersect(a, b, c, d) {
    const cross = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
    const d1 = cross(a, b, c), d2 = cross(a, b, d);
    const d3 = cross(c, d, a), d4 = cross(c, d, b);
    return ((d1 > 1e-4 && d2 < -1e-4) || (d1 < -1e-4 && d2 > 1e-4)) &&
           ((d3 > 1e-4 && d4 < -1e-4) || (d3 < -1e-4 && d4 > 1e-4));
  }

  function checkCrossings(curvesMap) {
    const entries = [...curvesMap.entries()].map(([id, info]) => {
      const { p0, c1, c2, p3 } = info.curve;
      const pts = sampleCubic(p0, c1, c2, p3, 14).pts.map((p) => [p.x, p.y]);
      return { id, parentId: info.parentId, pts };
    });
    const hits = [];
    for (let i = 0; i < entries.length; i++) {
      const A = entries[i];
      for (let j = i + 1; j < entries.length; j++) {
        const B = entries[j];
        if (A.parentId === B.parentId || A.parentId === B.id || B.parentId === A.id) continue;
        let hit = false;
        for (let si = 0; si < A.pts.length - 1 && !hit; si++) {
          for (let sj = 0; sj < B.pts.length - 1 && !hit; sj++) {
            if (segIntersect(A.pts[si], A.pts[si + 1], B.pts[sj], B.pts[sj + 1])) hit = true;
          }
        }
        if (hit) hits.push([A.id, B.id]);
      }
    }
    return hits;
  }

  // Six immutable SVG templates, independent of account, theme and geometry.
  const leafTemplates = [];
  function createOakDefs(defs, uid) {
    const mkWood = (id, x1, y1, x2, y2, mode) => {
      const g = svg("linearGradient", { id, x1, y1, x2, y2 });
      const stops = mode === "trunk"
        ? [["0%", "#492A1B"], ["20%", "#663A22"], ["48%", "#78472B"], ["76%", "#A16B42"], ["92%", "#855233"], ["100%", "#492A1B"]]
        : mode === "left"
          ? [["0%", "#492A1B"], ["28%", "#683D24"], ["62%", "#78472B"], ["86%", "#A16B42"], ["100%", "#603821"]]
          : [["0%", "#5D351E"], ["20%", "#A16B42"], ["54%", "#78472B"], ["84%", "#5D351F"], ["100%", "#492A1B"]];
      for (const [offset, color] of stops) g.append(svg("stop", { offset, "stop-color": color }));
      defs.append(g);
    };
    mkWood(uid + "-trunk", "0%", "0%", "100%", "0%", "trunk");
    mkWood(uid + "-limb-l", "0%", "100%", "100%", "0%", "left");
    mkWood(uid + "-limb-r", "0%", "0%", "100%", "100%", "right");

    if (leafTemplates.length) {
      leafTemplates.forEach((template, idx) => {
        const sym = template.cloneNode(true);
        sym.id = `${uid}-oak-${idx}`;
        defs.append(sym);
      });
      return;
    }
    const oakLeafD = (x, y, angDeg, len, wid, asym = 0) => {
      const rad = (angDeg * Math.PI) / 180;
      const ux = Math.sin(rad), uy = -Math.cos(rad);
      const nx = -uy, ny = ux;
      const P = (a, s) => pt(x + ux * len * a + nx * wid * (s + asym * a * (1 - a)), y + uy * len * a + ny * wid * (s + asym * a * (1 - a)));
      return (
        "M" + P(0, 0) +
        "C" + P(0.08, 0.25) + " " + P(0.16, 0.50) + " " + P(0.24, 0.44) +
        "C" + P(0.30, 0.40) + " " + P(0.30, 0.22) + " " + P(0.35, 0.26) +
        "C" + P(0.41, 0.32) + " " + P(0.46, 0.72) + " " + P(0.56, 0.64) +
        "C" + P(0.62, 0.58) + " " + P(0.60, 0.30) + " " + P(0.66, 0.36) +
        "C" + P(0.72, 0.42) + " " + P(0.75, 0.68) + " " + P(0.84, 0.54) +
        "C" + P(0.92, 0.42) + " " + P(0.96, 0.22) + " " + P(1.0, 0) +
        "C" + P(0.95, -0.22) + " " + P(0.91, -0.44) + " " + P(0.83, -0.54) +
        "C" + P(0.74, -0.68) + " " + P(0.71, -0.40) + " " + P(0.65, -0.34) +
        "C" + P(0.59, -0.28) + " " + P(0.61, -0.58) + " " + P(0.54, -0.65) +
        "C" + P(0.45, -0.73) + " " + P(0.40, -0.30) + " " + P(0.34, -0.24) +
        "C" + P(0.29, -0.20) + " " + P(0.29, -0.40) + " " + P(0.23, -0.46) +
        "C" + P(0.15, -0.52) + " " + P(0.08, -0.25) + " " + P(0, 0) + "Z"
      );
    };
    const oakVeinD = (x, y, angDeg, len, wid, asym = 0) => {
      const rad = (angDeg * Math.PI) / 180;
      const ux = Math.sin(rad), uy = -Math.cos(rad);
      const nx = -uy, ny = ux;
      const P = (a, s) => pt(x + ux * len * a + nx * wid * (s + asym * a * (1 - a)), y + uy * len * a + ny * wid * (s + asym * a * (1 - a)));
      return (
        "M" + P(0.04, 0) + "Q" + P(0.50, asym * 0.1) + " " + P(0.92, 0) +
        "M" + P(0.20, 0) + "L" + P(0.28, 0.28) + "M" + P(0.20, 0) + "L" + P(0.28, -0.28) +
        "M" + P(0.42, 0) + "L" + P(0.53, 0.48) + "M" + P(0.42, 0) + "L" + P(0.53, -0.48) +
        "M" + P(0.65, 0) + "L" + P(0.77, 0.40) + "M" + P(0.65, 0) + "L" + P(0.77, -0.40)
      );
    };

    const specs = [
      { stem: "M0,26 Q-2,2 0,-22 M-1,8 L-16,-6 M1,4 L16,-8", leaves: [[0, -18, 0, 36, 16, 0.08], [-15, -5, -50, 31, 14, -0.1], [15, -7, 48, 32, 14.5, 0.1], [-10, 10, -78, 26, 12.5, 0.05], [10, 10, 76, 26, 12.5, -0.05]] },
      { stem: "M0,28 Q4,4 0,-24 M2,6 L-13,-4 M1,-6 L14,-14", leaves: [[0, -20, -5, 38, 16.5, -0.08], [-13, -3, -44, 32, 14.5, 0.08], [13, -12, 42, 33, 14.5, -0.08], [0, 8, 66, 28, 13, 0.05]] },
      { stem: "M0,26 L0,-18 M0,4 L-19,-4 M0,4 L19,-4 M0,-8 L-12,-18 M0,-8 L12,-18", leaves: [[0, -16, 4, 35, 16, 0.05], [-17, -4, -64, 32, 15, -0.08], [17, -4, 62, 32, 15, 0.08], [-11, -16, -30, 30, 13.5, 0.06], [11, -16, 32, 30, 13.5, -0.06], [-8, 12, -108, 27, 12.5, 0], [8, 12, 108, 27, 12.5, 0]] },
      { stem: "M-4,26 Q6,4 10,-22 M2,8 L-16,-2 M6,-4 L22,-8", leaves: [[9, -19, 16, 37, 16, 0.1], [-15, -1, -56, 33, 15, -0.06], [20, -7, 56, 30, 13.5, 0.08], [-4, -12, -26, 31, 14, 0.06], [4, 12, 86, 27, 12.5, -0.05]] },
      { stem: "M0,22 L0,-12", leaves: [[0, -10, -6, 35, 16.5, 0], [-10, 0, -52, 32, 15, 0.08], [10, 0, 52, 32, 15, -0.08], [-12, 10, -96, 29, 13.5, 0], [12, 10, 96, 29, 13.5, 0], [0, 12, 172, 26, 12.5, 0]] },
      { stem: "M0,24 Q0,2 0,-18 M0,4 L-12,-4 M0,4 L12,-4", leaves: [[0, -16, 2, 34, 15, 0.05], [-11, -3, -44, 28, 13, -0.06], [11, -3, 46, 28, 13, 0.06]] },
    ];

    specs.forEach((sp, idx) => {
      const sym = svg("symbol", { id: `${uid}-oak-${idx}`, viewBox: "-60 -68 120 112", overflow: "visible" });
      let leavesD = "", veinsD = "";
      for (const [lx, ly, a, l, w, asym] of sp.leaves) {
        leavesD += oakLeafD(lx, ly, a, l, w, asym);
        veinsD += oakVeinD(lx, ly, a, l, w, asym);
      }
      sym.append(
        svg("path", { d: leavesD, class: "oak-sym-leaf" }),
        svg("path", { d: veinsD, class: "oak-sym-vein" }),
        svg("path", { d: sp.stem, class: "oak-sym-stem" }),
      );
      leafTemplates.push(sym.cloneNode(true));
      defs.append(sym);
    });
  }

  // Unified bell-skirted sculpted 2.5D oak trunk + sinuous undulating roots (ZERO stick legs!).
  function drawTrunk(woodGroup, x, rootY, forkY, botHalfW, topHalfW, uid) {
    const gY = rootY + 108;
    const g = svg("g", { class: "wood-trunk-group" });
    const grad = `${uid}-trunk`;
    const bw = botHalfW;
    const tw = topHalfW;

    // Whisper-soft contact ground shadow under rippling roots.
    g.append(svg("ellipse", {
      cx: r1(x), cy: r1(gY + 12), rx: r1(bw * 2.55), ry: 12,
      class: "wood-ground-shadow",
    }));

    // Single continuous organic silhouette: curved crown shoulders -> sturdy waist ->
    // wide sinuous bell-skirted buttress roots rippling naturally left & right!
    const trunkD =
      // Outer far-left sweeping root toe (rounded!)
      `M${pt(x - bw * 2.42, gY + 8)}` +
      `C${pt(x - bw * 2.08, gY - 2)} ${pt(x - bw * 1.78, gY - 2)} ${pt(x - bw * 1.48, gY - 14)}` +
      `C${pt(x - bw * 1.18, gY - 26)} ${pt(x - bw * 0.98, gY - 58)} ${pt(x - tw - 14, rootY - 22)}` +
      // Left waist up into flared crown shoulder
      `C${pt(x - tw - 10, (rootY + forkY) * 0.56)} ${pt(x - tw - 26, forkY + 34)} ${pt(x - tw - 18, forkY + 12)}` +
      `Q${pt(x - tw * 0.5, forkY - 18)} ${pt(x, forkY - 20)}` +
      `Q${pt(x + tw * 0.5, forkY - 18)} ${pt(x + tw + 18, forkY + 12)}` +
      // Right waist flaring down into right sweeping root
      `C${pt(x + tw + 26, forkY + 34)} ${pt(x + tw + 10, (rootY + forkY) * 0.56)} ${pt(x + tw + 14, rootY - 22)}` +
      `C${pt(x + bw * 0.98, gY - 58)} ${pt(x + bw * 1.18, gY - 26)} ${pt(x + bw * 1.48, gY - 14)}` +
      `C${pt(x + bw * 1.78, gY - 2)} ${pt(x + bw * 2.08, gY - 2)} ${pt(x + bw * 2.42, gY + 8)}` +
      // Undulating sculpted bottom root edge with deep organic arch hollows!
      `C${pt(x + bw * 2.24, gY + 18)} ${pt(x + bw * 1.88, gY + 8)} ${pt(x + bw * 1.54, gY + 12)}` +
      `C${pt(x + bw * 1.32, gY + 14)} ${pt(x + bw * 1.16, gY - 2)} ${pt(x + bw * 1.02, gY + 10)}` +
      `C${pt(x + bw * 0.90, gY + 22)} ${pt(x + bw * 0.66, gY + 28)} ${pt(x + bw * 0.44, gY + 18)}` +
      `C${pt(x + bw * 0.28, gY + 10)} ${pt(x + bw * 0.16, gY - 2)} ${pt(x + 2, gY + 10)}` +
      `C${pt(x - 14, gY + 22)} ${pt(x - bw * 0.30, gY + 24)} ${pt(x - bw * 0.48, gY + 12)}` +
      `C${pt(x - bw * 0.64, gY)} ${pt(x - bw * 0.78, gY + 18)} ${pt(x - bw * 1.04, gY + 24)}` +
      `C${pt(x - bw * 1.24, gY + 28)} ${pt(x - bw * 1.38, gY + 4)} ${pt(x - bw * 1.62, gY + 10)}` +
      `C${pt(x - bw * 1.92, gY + 16)} ${pt(x - bw * 2.24, gY + 18)} ${pt(x - bw * 2.42, gY + 8)}Z`;

    // Clip ALL interior shading, bark furrows, sunlit ridges & knots strictly inside the trunk silhouette!
    const clipId = `${uid}-trunk-clip`;
    const clip = svg("clipPath", { id: clipId });
    clip.append(svg("path", { d: trunkD }));
    g.append(clip);

    g.append(svg("path", { class: "wood-log", d: trunkD, fill: `url(#${grad})` }));

    const detail = svg("g", { "clip-path": `url(#${clipId})` });
    // Soft sculpted 2.5D shading: cool left shadow + warm right sunlit flank.
    detail.append(
      svg("path", {
        class: "wood-trunk-shade",
        d: `M${pt(x - bw * 1.48, gY - 2)}C${pt(x - bw * 0.92, gY - 38)} ${pt(x - tw - 12, forkY + 26)} ${pt(x - tw * 0.64, forkY)}L${pt(x - tw * 0.18, forkY)}C${pt(x - tw * 0.38, rootY)} ${pt(x - bw * 0.36, gY - 18)} ${pt(x - bw * 0.42, gY + 10)}Z`,
      }),
      svg("path", {
        class: "wood-trunk-sun",
        d: `M${pt(x + bw * 0.24, gY + 10)}C${pt(x + bw * 0.34, gY - 22)} ${pt(x + tw * 0.30, rootY)} ${pt(x + tw * 0.26, forkY - 4)}L${pt(x + tw * 0.86, forkY + 8)}C${pt(x + tw + 10, rootY)} ${pt(x + bw * 0.94, gY - 34)} ${pt(x + bw * 1.50, gY - 2)}Z`,
      }),
    );

    // Rich S-flowing 2.5D bark furrows curving naturally down into the wide wavy roots!
    const rootFurrows = [
      // Left sweeping root flow
      `M${pt(x - tw * 0.82, forkY + 18)}C${pt(x - tw * 0.86, rootY - 16)} ${pt(x - bw * 0.96, gY - 36)} ${pt(x - bw * 2.02, gY + 6)}`,
      `M${pt(x - tw * 0.58, forkY + 10)}C${pt(x - tw * 0.64, rootY - 12)} ${pt(x - bw * 0.72, gY - 28)} ${pt(x - bw * 1.24, gY + 16)}`,
      `M${pt(x - tw * 0.36, forkY + 8)}C${pt(x - tw * 0.38, rootY + 4)} ${pt(x - bw * 0.42, gY - 20)} ${pt(x - bw * 0.56, gY + 10)}`,
      // Soft center bark lines behind trunk name
      `M${pt(x - tw * 0.14, forkY + 6)}C${pt(x - tw * 0.16, rootY)} ${pt(x - bw * 0.14, gY - 22)} ${pt(x - bw * 0.08, gY + 6)}`,
      `M${pt(x + tw * 0.14, forkY + 6)}C${pt(x + tw * 0.18, rootY)} ${pt(x + bw * 0.18, gY - 24)} ${pt(x + bw * 0.34, gY + 10)}`,
      // Right sweeping root flow
      `M${pt(x + tw * 0.36, forkY + 8)}C${pt(x + tw * 0.42, rootY)} ${pt(x + bw * 0.54, gY - 22)} ${pt(x + bw * 0.88, gY + 16)}`,
      `M${pt(x + tw * 0.60, forkY + 10)}C${pt(x + tw * 0.68, rootY - 12)} ${pt(x + bw * 0.82, gY - 28)} ${pt(x + bw * 1.48, gY + 6)}`,
      `M${pt(x + tw * 0.82, forkY + 18)}C${pt(x + tw * 0.86, rootY - 16)} ${pt(x + bw * 1.02, gY - 36)} ${pt(x + bw * 2.04, gY + 6)}`,
    ];
    rootFurrows.forEach((d, idx) => {
      const sw = idx === 0 || idx === 7 ? 2.6 : (idx === 3 || idx === 4 ? 1.25 : 2.1);
      detail.append(svg("path", { class: "wood-bark-furrow", d, "stroke-width": String(sw) }));
    });

    // Paired warm sunlit bark crest ridges!
    const rootRidges = [
      `M${pt(x - tw * 0.72, forkY + 20)}C${pt(x - tw * 0.74, rootY - 14)} ${pt(x - bw * 0.82, gY - 32)} ${pt(x - bw * 1.76, gY + 2)}`,
      `M${pt(x - tw * 0.46, forkY + 12)}C${pt(x - tw * 0.48, rootY - 4)} ${pt(x - bw * 0.52, gY - 24)} ${pt(x - bw * 0.92, gY + 14)}`,
      `M${pt(x + tw * 0.46, forkY + 12)}C${pt(x + tw * 0.52, rootY - 4)} ${pt(x + bw * 0.64, gY - 24)} ${pt(x + bw * 1.12, gY + 14)}`,
      `M${pt(x + tw * 0.70, forkY + 20)}C${pt(x + tw * 0.74, rootY - 14)} ${pt(x + bw * 0.90, gY - 32)} ${pt(x + bw * 1.78, gY + 2)}`,
    ];
    for (const d of rootRidges) detail.append(svg("path", { class: "wood-bark-ridge", d, "stroke-width": "1.6" }));

    // Subtle dark root-arch crevice shadows & sculpted wood knots.
    detail.append(
      svg("ellipse", { cx: r1(x - bw * 0.72), cy: r1(gY + 10), rx: 14, ry: 5, class: "wood-knot" }),
      svg("ellipse", { cx: r1(x + bw * 0.62), cy: r1(gY + 11), rx: 13, ry: 4.5, class: "wood-knot" }),
      svg("ellipse", { cx: r1(x - bw * 0.36), cy: r1(gY - 18), rx: 5, ry: 8.5, class: "wood-knot" }),
      svg("path", { class: "wood-knot-ring", d: `M${pt(x - bw * 0.48, gY - 18)}Q${pt(x - bw * 0.36, gY - 32)} ${pt(x - bw * 0.24, gY - 16)}` }),
    );
    g.append(detail);

    woodGroup.append(g);
    return { groundY: gY, forkY, botHalfW: bw, topHalfW: tw };
  }

  function layout(model, state, narrow, full = false, K = root.FTKinship) {
    const visible = new Map();
    const parents = new Map();
    const depths = new Map();
    const daughtersOf = new Map();
    const continuersOf = new Map();
    const isDaughterSet = new Set();
    const visited = new Set([model.layoutRootId]);

    const queue = [model.layoutRootId];
    depths.set(model.layoutRootId, 0);
    for (const id of queue) {
      const rawKids = !full && state.collapsed(id) ? [] : model.treeChildren.get(id) || [];
      const kids = [];
      const dList = [], cList = [];
      const d = depths.get(id);
      for (const kid of rawKids) {
        const kidId = String(kid.id);
        if (visited.has(kidId)) continue;
        visited.add(kidId);
        kids.push(kid);
        parents.set(kidId, id);
        depths.set(kidId, d + 1);
        queue.push(kidId);
        if (isDaughterLeaf(kidId, model, state, full, K)) {
          isDaughterSet.add(kidId);
          dList.push(kid);
        } else {
          cList.push(kid);
        }
      }
      visible.set(id, kids);
      daughtersOf.set(id, dList);
      continuersOf.set(id, cList);
    }

    const totalNodes = queue.length;
    const metrics = new Map();
    const partnerIds = [];
    for (const id of queue) {
      const d = depths.get(id) || 0;
      const isD = isDaughterSet.has(id);
      metrics.set(id, measurePerson(id, model, state, narrow, full, isD, id === model.layoutRootId, d, K));
      for (const p of model.attachedPartners.get(id) || []) {
        const pid = String(p.person.id);
        if (visited.has(pid)) continue;
        visited.add(pid);
        metrics.set(pid, measurePerson(pid, model, state, narrow, full, true, false, d, K));
        partnerIds.push({ id: pid, hostId: id, info: p });
      }
    }

    const daughterPad = (id) => {
      const ds = daughtersOf.get(id) || [];
      if (!ds.length) return 0;
      const maxW = Math.max(...ds.map((k) => metrics.get(String(k.id))?.w || 64));
      return Math.min(230, maxW * 1.15 + ds.length * 16);
    };

    const branchLenBase = new Map();
    const branchW = new Map();
    const subtreeWeight = new Map();
    for (let i = queue.length - 1; i >= 0; i--) {
      const id = queue[i];
      if (isDaughterSet.has(id)) continue;
      const d = depths.get(id) || 0;
      const m = metrics.get(id);
      const conts = continuersOf.get(id) || [];
      const ds = daughtersOf.get(id) || [];
      const [w0, w1] = branchWidths(d, m.fs, conts.length);
      branchW.set(id, [w0, w1]);
      // Extra breathing length when peeling >=3 children off the upper flank!
      const forkExtra = conts.length >= 4 ? 46 : conts.length === 3 ? 26 : 0;
      const minLen = (d === 1 ? 196 : d === 2 ? 168 : d === 3 ? 142 : 120) + forkExtra;
      const daughterLen = ds.length ? Math.ceil(ds.length / 2) * 44 + 84 + m.nameW * 0.35 : 0;
      branchLenBase.set(id, Math.max(minLen, m.nameW + m.counterW + 64 + forkExtra, daughterLen));

      let w = w0 + 30 + daughterPad(id);
      for (const c of conts) w += subtreeWeight.get(String(c.id)) || 62;
      subtreeWeight.set(id, w);
    }

    const rootConts = continuersOf.get(model.layoutRootId) || [];
    const rootM = metrics.get(model.layoutRootId);

    let hubId = null;
    if (rootConts.length >= 1 && totalNodes <= 52) {
      const ranked = rootConts
        .map((k) => ({ id: String(k.id), w: subtreeWeight.get(String(k.id)) || 1, kc: (continuersOf.get(String(k.id)) || []).length }))
        .sort((a, b) => b.w - a.w);
      const top = ranked[0], second = ranked[1];
      if (top.kc >= 2 && (!second || (top.w >= (subtreeWeight.get(model.layoutRootId) || 1) * 0.42 && top.w >= second.w * 2.0))) {
        hubId = top.id;
      }
    }

    const hubM = hubId ? metrics.get(hubId) : null;
    const trunkTopHalfW = hubM
      ? Math.max(46, Math.min(68, hubM.w * 0.56))
      : Math.max(44, Math.min(62, rootM.w * 0.50));
    const trunkBotHalfW = Math.max(66, Math.min(88, Math.max(trunkTopHalfW + 18, rootM.w * 0.64)));
    const hubY = hubId ? -(narrow ? 94 : 104) : 0;
    const trunkForkY = hubId ? hubY - 34 : -(narrow ? 104 : 118);

    const crownRoots = [];
    for (const k of rootConts) {
      const kidId = String(k.id);
      if (kidId === hubId) {
        for (const hk of continuersOf.get(hubId) || []) crownRoots.push(String(hk.id));
      } else {
        crownRoots.push(kidId);
      }
    }

    const radiusAt = new Map();
    const needRad = new Map();
    const computeRadiiAndNeeds = (rScale, rBase) => {
      radiusAt.clear();
      needRad.clear();
      const setR = (id, rParent, sibIdx, sibCount) => {
        const baseL = branchLenBase.get(id) * (id === model.layoutRootId || id === hubId ? 1 : rScale);
        const stagger = sibCount >= 3 && rScale <= 1.6 ? (sibIdx % 2 === 1 ? 20 : -10) : 0;
        const r = rParent + Math.max(108, baseL + stagger);
        radiusAt.set(id, r);
        const kids = continuersOf.get(id) || [];
        kids.forEach((c, idx) => setR(String(c.id), r, idx, kids.length));
      };
      radiusAt.set(model.layoutRootId, 0);
      if (hubId) radiusAt.set(hubId, 0);
      crownRoots.forEach((cid, idx) => setR(cid, rBase, idx, crownRoots.length));

      const calcNeed = (id, rParent) => {
        const r = radiusAt.get(id);
        const rMid = Math.max(92, (rParent + r) * 0.54);
        const [w0] = branchW.get(id) || [22];
        const ds = daughtersOf.get(id) || [];
        const sidePad = ds.length ? Math.min(188, 60 + Math.ceil(ds.length / 2) * 32) : 0;
        const selfPx = w0 + 24 + sidePad;
        const selfRad = selfPx / rMid;
        let childSum = 0;
        for (const c of continuersOf.get(id) || []) childSum += calcNeed(String(c.id), r);
        const req = Math.max(selfRad, childSum);
        needRad.set(id, req);
        return req;
      };
      let total = 0;
      for (const cid of crownRoots) total += calcNeed(cid, rBase);
      return total;
    };

    const usableSpan = TOTAL_SPAN - 0.04;
    let rScale = 1.0;
    let totalNeed = computeRadiiAndNeeds(rScale, 0);
    if (totalNeed > usableSpan) {
      let lo = 1.0, hi = Math.max(2.0, (totalNeed / usableSpan) * 1.6);
      while (computeRadiiAndNeeds(hi, 0) > usableSpan && hi < 24) hi *= 1.5;
      for (let i = 0; i < 18; i++) {
        const mid = (lo + hi) * 0.5;
        if (computeRadiiAndNeeds(mid, 0) <= usableSpan) hi = mid;
        else lo = mid;
      }
      rScale = hi;
      totalNeed = computeRadiiAndNeeds(rScale, 0);
    }

    const fanSpan = Math.min(usableSpan, Math.max(totalNeed * 1.18, crownRoots.length <= 3 ? 1.62 : usableSpan));
    const fanCenter = -Math.PI / 2;
    const fanStart = Math.max(THETA_MIN, fanCenter - fanSpan * 0.5);
    const fanEnd = Math.min(THETA_MAX, fanCenter + fanSpan * 0.5);

    const positions = new Map();
    const wedgeOf = new Map();
    const curves = new Map();
    const forkHubs = [];

    positions.set(model.layoutRootId, { x: 0, y: 0, depth: 0, weight: subtreeWeight.get(model.layoutRootId) || 1, isContinuer: true });
    if (hubId) {
      positions.set(hubId, { x: 0, y: hubY, depth: 1, weight: subtreeWeight.get(hubId) || 1, parentId: model.layoutRootId, isHub: true, isContinuer: true });
    }
    forkHubs.push({ x: 0, y: trunkForkY, r: trunkTopHalfW * 0.85 });

    // Strictly monotonic angular wedge allocation with organic STAGGERED FLANK FORKS!
    // When a parent has >= 3 children, outer siblings peel gracefully off the parent's upper flank
    // (t = 0.78..0.98) instead of exploding like rigid rake spokes from a single pixel!
    const allocate = (kidIds, a0, a1, pCurve, pPos, rParent, parentId, isPrimary, parentAng, parentW1) => {
      if (!kidIds.length) return;
      const sumNeed = kidIds.reduce((s, id) => s + (needRad.get(id) || 0.08), 0) || 1;
      const avail = a1 - a0;
      const slack = Math.max(0, avail - sumNeed);
      if (!isPrimary && kidIds.length >= 2) forkHubs.push({ x: pPos[0], y: pPos[1], r: Math.max(26, parentW1 * 1.15) });

      let cursor = a0;
      const nKids = kidIds.length;
      const midIdx = (nKids - 1) * 0.5;

      kidIds.forEach((kidId, idx) => {
        const nr = needRad.get(kidId) || 0.08;
        const share = nr + slack * (nr / sumNeed);
        const w0Ang = cursor;
        const w1Ang = cursor + share;
        cursor = w1Ang;
        wedgeOf.set(kidId, [w0Ang, w1Ang]);

        let theta = (w0Ang + w1Ang) * 0.5;
        const vert = -Math.PI / 2;
        if (Math.abs(theta - vert) < 0.11 && share > 0.25) {
          theta = theta <= vert ? vert - 0.12 : vert + 0.12;
        }
        const r = radiusAt.get(kidId);
        const ex = r * Math.cos(theta);
        const ey = trunkForkY + r * Math.sin(theta);
        positions.set(kidId, {
          x: ex, y: ey,
          depth: depths.get(kidId) || 1,
          weight: subtreeWeight.get(kidId) || 1,
          parentId,
          isContinuer: true,
          theta,
          r,
        });

        let sx, sy, localRStart;
        if (isPrimary) {
          const u = Math.cos(theta);
          sx = u * Math.min(trunkTopHalfW * 0.72, 42);
          sy = trunkForkY + 28 * (u * u) + 6;
          localRStart = Math.min(36, Math.hypot(sx, sy - trunkForkY));
        } else if (nKids >= 3 && pCurve) {
          // Staggered organic peel along parent's upper flank (strictly past parent text zone!).
          const dist = Math.abs(idx - midIdx) / Math.max(1, midIdx);
          const tFork = 1.0 - dist * 0.20;
          const fp = cubicPoint(pCurve.p0, pCurve.c1, pCurve.c2, pCurve.p3, tFork);
          const ft = cubicTangent(pCurve.p0, pCurve.c1, pCurve.c2, pCurve.p3, tFork);
          const fl = Math.hypot(ft[0], ft[1]) || 1;
          const rnx = -ft[1] / fl, rny = ft[0] / fl;
          const sideFrac = (idx - midIdx) / Math.max(1, midIdx);
          const latOff = sideFrac * Math.min(parentW1 * 0.28, 7);
          sx = fp[0] + rnx * latOff;
          sy = fp[1] + rny * latOff;
          localRStart = Math.hypot(sx, sy - trunkForkY);
        } else if (nKids === 2) {
          const frac = idx === 0 ? -0.24 : 0.24;
          const rnx = -Math.sin(parentAng), rny = Math.cos(parentAng);
          sx = pPos[0] + rnx * frac * Math.min(parentW1 * 0.48, 10);
          sy = pPos[1] + rny * frac * Math.min(parentW1 * 0.48, 10);
          localRStart = rParent;
        } else {
          sx = pPos[0];
          sy = pPos[1];
          localRStart = rParent;
        }

        // Flowing organic S-curves strictly inside child's wedge [w0Ang, w1Ang].
        const pTheta = isPrimary ? theta : Math.atan2(sy - trunkForkY, sx);
        const rnd = randomFor(parentId + ">" + kidId);
        const lowSweep = isPrimary ? Math.pow(Math.abs(Math.cos(theta)), 1.5) : 0;
        const sAmp = Math.min(share * 0.25, 0.075) * (idx % 2 === 0 ? 1 : -1) * (0.80 + rnd() * 0.32);
        const clampW = (a) => Math.max(w0Ang + 0.003, Math.min(w1Ang - 0.003, a));

        const blendP = isPrimary ? theta - lowSweep * 0.09 * Math.sign(Math.cos(theta)) : pTheta + (theta - pTheta) * 0.28;
        const c1R = localRStart + (r - localRStart) * 0.34;
        const c2R = localRStart + (r - localRStart) * 0.68;
        const c1A = clampW(blendP + sAmp);
        const c2A = clampW(theta - sAmp * 0.62);

        const p0 = [sx, sy];
        const c1 = [c1R * Math.cos(c1A), trunkForkY + c1R * Math.sin(c1A)];
        const c2 = [c2R * Math.cos(c2A), trunkForkY + c2R * Math.sin(c2A)];
        const p3 = [ex, ey];

        const center = centerlinePath(p0, c1, c2, p3);
        const m = metrics.get(kidId);
        const [rawW0, rawW1] = branchW.get(kidId) || [22, 16];
        // Guarantee monotonic tapering so child limbs never balloon thicker than their parent tip.
        const maxChildW0 = isPrimary
          ? Math.max(rawW0, trunkTopHalfW * 0.92)
          : Math.max(7.5, parentW1 * (nKids >= 2 ? 0.88 : 0.95));
        const bw0 = Math.min(rawW0, maxChildW0);
        const bw1 = Math.min(rawW1, bw0 * 0.92);
        const kids = (continuersOf.get(kidId) || []).map((k) => String(k.id));

        const totalL = center.sampled.length;
        const halfTextBlock = (m.nameW + (m.canFold ? m.gap + m.counterW : 0)) * 0.5;
        // Reserve clear upper flank when >=3 children peel off at t = 0.80..1.0!
        const frac = kids.length >= 3 ? 0.45 : isPrimary ? 0.52 : 0.48;
        const maxS = kids.length >= 3 ? totalL * 0.72 - halfTextBlock : totalL - halfTextBlock - 18;
        let sCenter = totalL * frac;
        sCenter = Math.max(halfTextBlock + 14, Math.min(Math.max(halfTextBlock + 14, maxS), sCenter));
        const sName = sCenter - (m.canFold ? (m.gap + m.counterW) * 0.5 : 0);
        const namePt = pointAtArc(center.sampled, sName);
        const sBtn = sName + m.nameW * 0.5 + m.gap + m.counterW * 0.5;
        const btnPt = m.canFold ? pointAtArc(center.sampled, Math.min(totalL - 12, sBtn)) : null;

        const outAng = Math.atan2(p3[1] - c2[1], p3[0] - c2[0]);
        const myCurve = { p0, c1, c2, p3 };
        curves.set(kidId, {
          curve: myCurve,
          center,
          w0: bw0,
          w1: bw1,
          sName,
          namePt,
          btnPt,
          isPrimary,
          parentId,
          theta,
          r,
          outAng,
          childCount: kids.length,
          wedge: [w0Ang, w1Ang],
          hasMore: kids.length > 0,
        });

        allocate(kids, w0Ang, w1Ang, myCurve, p3, r, kidId, false, outAng, bw1);
      });
    };

    allocate(crownRoots, fanStart, fanEnd, null, [0, trunkForkY], 0, hubId || model.layoutRootId, true, -Math.PI / 2, trunkTopHalfW * 2);

    // Place every DAUGHTER pill hugging her own father's branch segment.
    const daughterMeta = new Map();
    const trunkDaughters = [];
    for (const dKid of daughtersOf.get(model.layoutRootId) || []) trunkDaughters.push({ kid: dKid, fatherId: model.layoutRootId });
    if (hubId) for (const dKid of daughtersOf.get(hubId) || []) trunkDaughters.push({ kid: dKid, fatherId: hubId });

    trunkDaughters.forEach((it, idx) => {
      const id = String(it.kid.id);
      const m = metrics.get(id);
      const side = idx % 2 === 0 ? -1 : 1;
      const tier = Math.floor(idx / 2);
      const y = (hubId ? hubY * 0.44 : -34) - tier * (m.h + 11);
      const ax = side * (trunkBotHalfW * 0.88);
      const ay = y + 5;
      const px = side * (trunkBotHalfW + 14 + m.w * 0.5 + (tier % 2) * 8);
      positions.set(id, { x: px, y, depth: depths.get(id) || 1, parentId: it.fatherId, isDaughter: true });
      daughterMeta.set(id, { fatherId: it.fatherId, ax, ay, side, isTrunk: true });
    });

    for (const [fatherId, dKids] of daughtersOf) {
      if (!dKids.length || fatherId === model.layoutRootId || fatherId === hubId) continue;
      const fc = curves.get(fatherId);
      if (!fc) continue;
      const n = dKids.length;
      const [bw0] = branchW.get(fatherId) || [24];
      dKids.forEach((kid, idx) => {
        const id = String(kid.id);
        const m = metrics.get(id);
        const frac = n === 1 ? 0.48 : 0.22 + (idx / (n - 1)) * 0.50;
        const ap = pointAtArc(fc.center.sampled, fc.center.sampled.length * frac);
        let nx = -Math.sin(ap.ang), ny = Math.cos(ap.ang);
        if (ny > 0) { nx = -nx; ny = -ny; }
        const sideSign = idx % 2 === 0 ? 1 : -1;
        const off = bw0 * 0.5 + m.h * 0.5 + 22 + Math.floor(idx / 2) * 10;
        const px = ap.x + nx * sideSign * off;
        const py = ap.y + ny * sideSign * off;
        positions.set(id, { x: px, y: py, depth: depths.get(id) || 2, parentId: fatherId, isDaughter: true });
        daughterMeta.set(id, { fatherId, ax: ap.x, ay: ap.y, side: Math.sign(px - ap.x) || 1, isTrunk: false });
      });
    }

    const hostSide = new Map();
    for (const pr of partnerIds) {
      if (!hostSide.has(pr.hostId)) hostSide.set(pr.hostId, (positions.get(pr.hostId)?.x || 0) < 0 ? -1 : 1);
    }
    const syncPartners = () => {
      const offMap = new Map();
      for (const pr of partnerIds) {
        const host = positions.get(pr.hostId);
        const hm = metrics.get(pr.hostId);
        const pm = metrics.get(pr.id);
        const cur = offMap.get(pr.hostId) || hm.w * 0.5;
        const dist = cur + 14 + pm.w * 0.5;
        offMap.set(pr.hostId, dist + pm.w * 0.5);
        const side = hostSide.get(pr.hostId) || 1;
        positions.set(pr.id, {
          x: host.x + side * dist, y: host.y, depth: host.depth,
          partnerId: pr.hostId, isDaughter: true, isSpouse: pr.info.isUnion,
          isCoParent: !pr.info.isUnion, union: pr.info.union,
        });
      }
    };
    syncPartners();

    // Multi-segment curved-branch OBBs with generous text-channel clearance!
    const makeOBB = (cx, cy, ang, hl, ht) => ({
      cx, cy, ux: Math.cos(ang), uy: Math.sin(ang), nx: -Math.sin(ang), ny: Math.cos(ang), hl, ht,
    });
    const obbHit = (a, b) => {
      const dx = b.cx - a.cx, dy = b.cy - a.cy;
      for (const [ax, ay] of [[a.ux, a.uy], [a.nx, a.ny], [b.ux, b.uy], [b.nx, b.ny]]) {
        const d = Math.abs(dx * ax + dy * ay);
        if (d >= a.hl * Math.abs(a.ux * ax + a.uy * ay) + a.ht * Math.abs(a.nx * ax + a.ny * ay) +
                 b.hl * Math.abs(b.ux * ax + b.uy * ay) + b.ht * Math.abs(b.nx * ax + b.ny * ay)) return false;
      }
      return true;
    };
    const branchOBBs = [
      makeOBB(0, 0, 0, trunkBotHalfW + 8, rootM.h * 0.5 + 12),
    ];
    if (hubId && hubM) branchOBBs.push(makeOBB(0, hubY, 0, trunkTopHalfW + 8, hubM.h * 0.5 + 12));
    for (const [, info] of curves) {
      const len = info.center.sampled.length;
      const segs = 4;
      const segL = len / segs;
      for (let s = 0; s < segs; s++) {
        const f = (s + 0.5) / segs;
        const mPt = pointAtArc(info.center.sampled, len * f);
        const wHere = info.w0 + (info.w1 - info.w0) * f;
        branchOBBs.push(makeOBB(mPt.x, mPt.y, mPt.ang, segL * 0.56, wHere * 0.5 + 11));
      }
    }

    // Keep collision resolution order, but only examine branches in the
    // same horizontal strip as the label. Labels are always axis-aligned.
    const rows = new Map();
    const strip = y => Math.floor(y / 128);
    let labelPad = 0;
    for (const m of metrics.values()) labelPad = Math.max(labelPad, m.h / 2 + 6);
    for (const bo of branchOBBs) {
      bo.ex = Math.abs(bo.ux) * bo.hl + Math.abs(bo.nx) * bo.ht;
      bo.ey = Math.abs(bo.uy) * bo.hl + Math.abs(bo.ny) * bo.ht;
      const last = strip(bo.cy + bo.ey + labelPad);
      for (let row = strip(bo.cy - bo.ey - labelPad); row <= last; row++) {
        if (!rows.has(row)) rows.set(row, []);
        rows.get(row).push(bo);
      }
    }
    const daughterIds = [...positions.keys()].filter((id) => positions.get(id).isDaughter && !positions.get(id).partnerId);
    const pushFromBranches = (id) => {
      const p = positions.get(id), m = metrics.get(id);
      const dm = daughterMeta.get(id);
      if (dm?.isTrunk) return false;
      let hit = false;
      for (const fh of forkHubs) {
        const vx = p.x - fh.x, vy = p.y - fh.y;
        const need = fh.r + m.h * 0.5 + 16;
        if (vx * vx + vy * vy >= need * need) continue;
        const dist = Math.hypot(vx, vy) || 1;
        if (dist < need) {
          const push = (need - dist) * 0.5;
          p.x += (vx / dist) * push;
          p.y += (vy / dist) * push;
          hit = true;
        }
      }
      const dObb = makeOBB(p.x, p.y, 0, m.w * 0.5 + 6, m.h * 0.5 + 6);
      for (const bo of rows.get(strip(dObb.cy)) || []) {
        if (Math.abs(bo.cx - dObb.cx) > bo.ex + dObb.hl ||
            Math.abs(bo.cy - dObb.cy) > bo.ey + dObb.ht) continue;
        if (!obbHit(dObb, bo)) continue;
        // Escape cleanly perpendicular to the branch so pills pop into open green space!
        const dx = p.x - bo.cx, dy = p.y - bo.cy;
        const sideDot = dx * bo.nx + dy * bo.ny;
        const sign = sideDot === 0 ? (dm?.side || 1) : Math.sign(sideDot);
        p.x += bo.nx * sign * 8;
        p.y += bo.ny * sign * 8;
        hit = true;
      }
      return hit;
    };

    for (let pass = 0; pass < 100; pass++) {
      let moved = false;
      for (const id of daughterIds) if (pushFromBranches(id)) moved = true;
      daughterIds.sort((a, b) => positions.get(a).x - positions.get(b).x);
      for (let i = 0; i < daughterIds.length; i++) {
        const idA = daughterIds[i], pA = positions.get(idA), mA = metrics.get(idA);
        for (let j = i + 1; j < daughterIds.length; j++) {
          const idB = daughterIds[j], pB = positions.get(idB), mB = metrics.get(idB);
          const reqX = (mA.w + mB.w) * 0.5 + 11;
          const dx = pB.x - pA.x;
          if (dx >= reqX + 120) break;
          if (dx >= reqX) continue;
          const reqY = (mA.h + mB.h) * 0.5 + 10;
          const dy = pB.y - pA.y;
          if (Math.abs(dy) >= reqY) continue;
          const ox = reqX - Math.abs(dx), oy = reqY - Math.abs(dy);
          const aT = daughterMeta.get(idA)?.isTrunk, bT = daughterMeta.get(idB)?.isTrunk;
          if (ox / reqX < oy / reqY && !aT && !bT) {
            const s = dx === 0 ? (i < j ? 1 : -1) : Math.sign(dx);
            pA.x -= s * ox * 0.5; pB.x += s * ox * 0.5;
          } else {
            const s = dy === 0 ? (pA.y <= pB.y ? 1 : -1) : Math.sign(dy);
            if (!aT) pA.y -= s * oy * (bT ? 1 : 0.5);
            if (!bT) pB.y += s * oy * (aT ? 1 : 0.5);
          }
          moved = true;
        }
      }
      syncPartners();
      if (!moved) break;
    }

    for (const id of daughterIds) {
      const dm = daughterMeta.get(id);
      if (dm && !dm.isTrunk) {
        const p = positions.get(id);
        if (p.y > trunkForkY + 2) p.y = trunkForkY + 2;
      }
    }

    // Final joint separation keeping pills clear of BOTH neighbor pills AND branch names!
    for (let pass = 0; pass < 75; pass++) {
      let moved = false;
      for (const id of daughterIds) if (pushFromBranches(id)) moved = true;
      daughterIds.sort((a, b) => positions.get(a).x - positions.get(b).x);
      for (let i = 0; i < daughterIds.length; i++) {
        const idA = daughterIds[i], pA = positions.get(idA), mA = metrics.get(idA);
        for (let j = i + 1; j < daughterIds.length; j++) {
          const idB = daughterIds[j], pB = positions.get(idB), mB = metrics.get(idB);
          const reqX = (mA.w + mB.w) * 0.5 + 11;
          const dx = pB.x - pA.x;
          if (dx >= reqX + 120) break;
          if (dx >= reqX) continue;
          const reqY = (mA.h + mB.h) * 0.5 + 10;
          const dy = pB.y - pA.y;
          if (Math.abs(dy) >= reqY) continue;
          const ox = reqX - Math.abs(dx), oy = reqY - Math.abs(dy);
          const s = dy === 0 ? (pA.y <= pB.y ? 1 : -1) : Math.sign(dy);
          if (Math.abs(pA.x) < 160 || ox / reqX >= oy / reqY) {
            pA.y -= s * oy * 0.52; pB.y += s * oy * 0.52;
          } else {
            const sx = dx === 0 ? (i < j ? 1 : -1) : Math.sign(dx);
            pA.x -= sx * ox * 0.52; pB.x += sx * ox * 0.52;
          }
          moved = true;
        }
      }
      syncPartners();
      if (!moved) break;
    }

    for (const [id, dm] of daughterMeta) {
      if (dm.isTrunk) continue;
      const fc = curves.get(dm.fatherId);
      if (!fc) continue;
      const p = positions.get(id);
      let bestD = Infinity, bestPt = null;
      const pts = fc.center.sampled.pts;
      for (let i = 2; i < pts.length - 2; i++) {
        const sp = pts[i];
        const d = (sp.x - p.x) ** 2 + (sp.y - p.y) ** 2;
        if (d < bestD) { bestD = d; bestPt = sp; }
      }
      if (bestPt) { dm.ax = bestPt.x; dm.ay = bestPt.y; dm.side = Math.sign(p.x - bestPt.x) || dm.side; }
    }

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const [id, p] of positions) {
      if (id === model.layoutRootId || id === hubId) continue;
      const dm = daughterMeta.get(id);
      if (dm?.isTrunk) continue;
      const m = metrics.get(id);
      minX = Math.min(minX, p.x - (m.isDaughter ? m.w * 0.5 : 54));
      maxX = Math.max(maxX, p.x + (m.isDaughter ? m.w * 0.5 : 54));
      minY = Math.min(minY, p.y - (m.isDaughter ? m.h * 0.5 : 58));
      maxY = Math.max(maxY, p.y + (m.isDaughter ? m.h * 0.5 : 42));
    }
    const padX = Math.max(114, Math.round(rScale * 68));
    const padTop = Math.max(106, Math.round(rScale * 62));
    const padBot = 58;
    const canopy = Number.isFinite(minX)
      ? {
          cx: (minX + maxX) * 0.5,
          cy: (minY - padTop + maxY + padBot) * 0.5,
          rx: Math.max(310, (maxX - minX) * 0.5 + padX),
          ry: Math.max(240, (maxY + padBot - (minY - padTop)) * 0.5),
          minX: minX - padX, maxX: maxX + padX, minY: minY - padTop, maxY: maxY + padBot,
        }
      : { cx: 0, cy: -270, rx: 330, ry: 240, minX: -330, maxX: 330, minY: -510, maxY: -30 };

    const meta = {
      hubId, hubY, trunkForkY, trunkBotHalfW, trunkTopHalfW,
      rootM, hubM, totalNodes, rScale, canopy,
      metrics, parents, curves, daughterMeta, continuersOf, daughtersOf,
      isDaughterSet, narrow,
    };
    return { visible, positions, meta };
  }

  function renderFoldPill(parent, x, y, angleDeg, m, name, printing, isTrunk) {
    if (!m.canFold || printing) return;
    const cw = m.counterW, ch = m.counterH;
    const transform = isTrunk ? `translate(${r1(x)},${r1(y)})` : `translate(${r1(x)},${r1(y)}) rotate(${r1(angleDeg)})`;
    const btn = svg("g", {
      class: "wood-fold" + (isTrunk ? " wood-fold-trunk" : " wood-fold-branch"),
      role: "button",
      tabindex: 0,
      "aria-expanded": !m.closed,
      "aria-label": tr(m.closed ? "expandBranch" : "collapseBranch") + " \u00b7 " + name,
      transform,
    });
    btn.append(
      svg("rect", { x: r1(-cw * 0.5), y: r1(-ch * 0.5), width: cw, height: ch, rx: r1(ch * 0.5) }),
      svg("text", { x: 0, y: 0.5, "text-anchor": "middle", "dominant-baseline": "central", style: `font-size:${m.counterFs}px` }, m.counterText),
    );
    parent.append(btn);
  }

  function daughterTag(person, pPos, m, opts) {
    const { K, color, id, printing } = opts;
    const name = person ? K.getFullName(person) : m.first;
    const dead = person ? K.isDeceased(person) : false;
    const dates = person && root.FTRadial?.formatDates ? root.FTRadial.formatDates(person, dead) : "";
    const full = [name, dates, tr("generationFmt", (pPos.depth || 0) + 1)].filter(Boolean).join(" \u00b7 ");
    const g = svg("g", {
      class: "wood-person wood-daughter" + (dead ? " deceased" : ""),
      "data-person-id": id,
      "data-depth": pPos.depth || 0,
      transform: `translate(${pt(pPos.x, pPos.y)})`,
      "aria-label": full,
      role: "group",
    });
    g.style.setProperty("--branch", color);
    const { w, h, leftInset, nameW, photo, first, fs } = m;
    const left = -w * 0.5;
    g.append(svg("rect", { x: r1(left), y: r1(-h * 0.5), width: w, height: h, rx: r1(h * 0.5), class: "wood-tag" }));
    if (photo) {
      const vp = svg("svg", { x: r1(left + 4), y: -11, width: 22, height: 22, class: "wood-photo" });
      const image = svg("image", { width: 22, height: 22, href: photo, preserveAspectRatio: "xMidYMid slice" });
      image.addEventListener("error", () => image.remove(), { once: true });
      vp.append(svg("circle", { cx: 11, cy: 11, r: 9, class: "wood-dot" }), image);
      g.append(vp);
    } else {
      g.append(svg("circle", { cx: r1(left + 10.5), cy: 0, r: 3.8, class: "wood-dot" }));
    }
    g.append(svg("text", {
      class: "wood-name",
      x: r1(left + leftInset + nameW * 0.5 - 2),
      y: 0.5,
      "text-anchor": "middle",
      "dominant-baseline": "central",
      style: `font-size:${fs}px`,
    }, first));
    if (!printing && person) {
      g.setAttribute("tabindex", "0");
    }
    return g;
  }

  // 4-layer lush illustrated oak-leaf canopy (zero ellipses/circles, zero oval haze halo!).
  function buildLayeredFoliage(uid, curves, canopy, totalNodes, rnd, airLayer, deepLayer, midLayer, frontLayer) {
    const placeUse = (layer, variant, x, y, rotDeg, scale, cls, opacity) => {
      const attrs = {
        href: `#${uid}-oak-${variant}`,
        x: -60,
        y: -68,
        width: 120,
        height: 112,
        class: cls,
        transform: `translate(${pt(x, y)}) rotate(${Math.round(rotDeg)}) scale(${Math.round(scale * 100) / 100})`,
      };
      if (opacity != null) attrs.opacity = String(Math.round(opacity * 100) / 100);
      layer.append(svg("use", attrs));
    };

    const { cx, cy, rx, ry } = canopy;
    const isSunlit = (x, y) => (x - cx) / Math.max(1, rx) * 0.65 - (y - cy) / Math.max(1, ry) * 0.45 > 0.04;
    const sprayScale = totalNodes > 250 ? 2.55 : totalNodes > 80 ? 1.98 : 1.24;
    const stride = totalNodes > 380 ? 2 : 1;

    const fillCount = totalNodes > 250 ? 400 : totalNodes > 80 ? 320 : 290;
    const golden = 2.399963229728653;
    const volScale = Math.max(sprayScale * 1.16, Math.min(totalNodes > 250 ? 7.4 : 3.7, Math.sqrt((rx * ry) / (fillCount * 1400))));

    for (let i = 0; i < fillCount; i++) {
      const f = (i + 0.5) / fillCount;
      const rNorm = Math.sqrt(f) * 0.96;
      const th = i * golden + (rnd() - 0.5) * 0.14;
      const wave = 1 + 0.06 * Math.sin(th * 5.0) + 0.04 * Math.cos(th * 9.0);
      const x = cx + Math.cos(th) * rx * rNorm * wave;
      const y = cy + Math.sin(th) * ry * rNorm * (Math.sin(th) > 0.25 ? 0.88 : 1.0);
      const outDeg = (Math.atan2(y - cy, x - cx) * 180) / Math.PI + 90 + (rnd() - 0.5) * 44;
      const sun = isSunlit(x, y);

      if (rNorm > 0.77) {
        placeUse(airLayer, i % 6, x + (rnd() - 0.5) * 24, y + (rnd() - 0.5) * 20, outDeg, volScale * (1.04 + rnd() * 0.34), "oak-l-air", 0.50 + rnd() * 0.20);
        if (i % 2 === 0) {
          placeUse(midLayer, (i + 2) % 6, x, y, outDeg, volScale * (1.0 + rnd() * 0.26), sun ? "oak-l-sun" : (i % 4 === 0 ? "oak-l-mid" : "oak-l-mid2"));
        }
      } else {
        placeUse(deepLayer, (i % 2 === 0 ? 2 : 4), x, y, outDeg, volScale * (1.62 + rnd() * 0.34), i % 3 === 0 ? "oak-l-deep2" : "oak-l-deep");
        if (i % 3 !== 0) {
          placeUse(midLayer, i % 5, x + (rnd() - 0.5) * 20, y + (rnd() - 0.5) * 18, outDeg + (rnd() - 0.5) * 32, volScale * (1.06 + rnd() * 0.28), sun && rnd() > 0.42 ? "oak-l-sun" : (i % 2 === 0 ? "oak-l-mid" : "oak-l-mid2"));
        }
      }
    }

    let idx = 0;
    for (const [, info] of curves) {
      idx++;
      const { curve, hasMore, outAng } = info;
      const outDeg = (outAng * 180) / Math.PI + 90;
      const sun = isSunlit(curve.p3[0], curve.p3[1]);

      if (idx % stride === 0) {
        const mPt = cubicPoint(curve.p0, curve.c1, curve.c2, curve.p3, 0.50);
        placeUse(deepLayer, 2, mPt[0] + (rnd() - 0.5) * 30, mPt[1] + (rnd() - 0.5) * 26, outDeg + (rnd() - 0.5) * 60, sprayScale * (1.42 + rnd() * 0.34), "oak-l-deep");
        placeUse(midLayer, idx % 5, mPt[0] + (rnd() - 0.5) * 42, mPt[1] + (rnd() - 0.5) * 34, outDeg + (rnd() - 0.5) * 76, sprayScale * (1.12 + rnd() * 0.30), sun ? "oak-l-mid" : "oak-l-mid2");
      }

      if (!hasMore) {
        const [ex, ey] = curve.p3;
        const ux = Math.cos(outAng), uy = Math.sin(outAng);
        const nx = -uy, ny = ux;
        for (let k = -1; k <= 1; k++) {
          const ang = outDeg + k * (24 + rnd() * 14);
          const rad = ((ang - 90) * Math.PI) / 180;
          const dist = (82 + rnd() * 46) * (totalNodes > 200 ? 1.35 : 1.0);
          placeUse(airLayer, (idx + k + 6) % 6, ex + Math.cos(rad) * dist, ey + Math.sin(rad) * dist, ang, sprayScale * (1.06 + rnd() * 0.32), "oak-l-air", 0.52 + rnd() * 0.22);
        }
        // Tuck foreground sunlit sprigs slightly OUT past the organic Y-twig forks so graceful
        // brown branching twigs remain clearly visible weaving into lush green leaves!
        const tipDist = totalNodes > 250 ? 44 : 84;
        placeUse(frontLayer, 1, ex + ux * tipDist + nx * (rnd() - 0.5) * 16, ey + uy * tipDist + ny * (rnd() - 0.5) * 16, outDeg + (rnd() - 0.5) * 20, sprayScale * (1.06 + rnd() * 0.24), sun ? "oak-l-sun-hi" : "oak-l-sun");
        placeUse(frontLayer, 0, ex + ux * (tipDist * 0.62) - nx * 44, ey + uy * (tipDist * 0.62) - ny * 44, outDeg - 40 + (rnd() - 0.5) * 16, sprayScale * (0.94 + rnd() * 0.20), "oak-l-mid");
        placeUse(frontLayer, 5, ex + ux * (tipDist * 0.62) + nx * 44, ey + uy * (tipDist * 0.62) + ny * 44, outDeg + 40 + (rnd() - 0.5) * 16, sprayScale * (0.94 + rnd() * 0.20), sun ? "oak-l-sun-hi" : "oak-l-sun");
        placeUse(deepLayer, 4, ex + ux * 24, ey + uy * 24, outDeg + (rnd() - 0.5) * 32, sprayScale * 1.28, "oak-l-deep2");
      }
    }
  }

  let seq = 0;
  let lastBloomRoot = null;
  let lastBloomIds = new Set();

  function render(group, model, state, options) {
    const { K, narrow = false, printing = false, highlight, selected } = options;
    const { layoutRootId, branchOfPerson, graph } = model;
    const { positions, meta } = layout(model, state, narrow, printing, K);
    const {
      hubId, hubY, trunkForkY, trunkBotHalfW, trunkTopHalfW,
      rootM, hubM, totalNodes, canopy, metrics, curves, daughterMeta,
    } = meta;

    const canBloom = !printing && positions.size - lastBloomIds.size < 70 && lastBloomRoot === layoutRootId && lastBloomIds.size > 0 && positions.size !== lastBloomIds.size;
    const prevIds = lastBloomIds;
    if (!printing) {
      lastBloomRoot = layoutRootId;
      lastBloomIds = new Set(positions.keys());
    }

    const uid = "oak-" + (++seq);
    const origin = positions.get(layoutRootId);

    const art = svg("g", { class: "wood-art", "aria-hidden": "true" });
    const defs = svg("defs", {});
    createOakDefs(defs, uid);
    art.append(defs);

    const foliageAir = svg("g", { class: "wood-foliage wood-foliage-air" });
    const foliageDeep = svg("g", { class: "wood-foliage wood-foliage-deep" });
    const foliageMid = svg("g", { class: "wood-foliage wood-foliage-mid" });
    const foliageFront = svg("g", { class: "wood-foliage wood-foliage-front" });
    const woodSkeleton = svg("g", { class: "wood-skeleton" });
    const daughterTwigs = svg("g", { class: "wood-daughter-twigs" });
    const labelsLayer = svg("g", { class: "wood-tags" });

    const dim = (id) => highlight && id !== layoutRootId && id !== highlight && String(branchOfPerson.get(id)?.founderId) !== highlight;
    const bloomCls = (id) => (canBloom && !prevIds.has(id) ? " wood-bloom" : "");

    const branchEls = [];
    const grainEls = [];
    const tipTwigEls = [];
    const tipTwigHighlights = [];

    for (const [kidId, info] of curves) {
      const { curve, w0, w1, hasMore, theta, outAng } = info;
      const isDim = dim(kidId);
      const grad = Math.cos(theta) < 0 ? `${uid}-limb-l` : `${uid}-limb-r`;
      const pEl = svg("path", {
        class: "wood-branch" + (isDim ? " is-dimmed" : "") + bloomCls(kidId),
        d: taperedCubicPath(curve.p0, curve.c1, curve.c2, curve.p3, w0, w1, 22, info.isPrimary ? 0.16 : 0.06, !hasMore),
        fill: `url(#${grad})`,
      });
      branchEls.push({ el: pEl, w: w0 });

      if (w0 >= 14) {
        const dimCls = isDim ? " is-dimmed" : "";
        const litSide = Math.cos(theta) < 0 ? 0.62 : -0.62;
        grainEls.push(
          svg("path", { class: "wood-bark-furrow" + dimCls, d: barkGrainPath(curve.p0, curve.c1, curve.c2, curve.p3, w0, w1, -litSide, 0.85, kidId + "f", !hasMore), "stroke-width": String(w0 >= 28 ? 2.1 : 1.4) }),
          svg("path", { class: "wood-bark-ridge" + dimCls, d: barkGrainPath(curve.p0, curve.c1, curve.c2, curve.p3, w0, w1, litSide, 0.55, kidId + "r", !hasMore), "stroke-width": String(w0 >= 28 ? 1.5 : 1.0) }),
        );
      }

      // Graceful undulating multi-forked oak twig extensions visible weaving into the sunlit leaf canopy!
      if (!hasMore && totalNodes <= 280) {
        const rndT = randomFor(kidId + ":twig");
        const ux = Math.cos(outAng), uy = Math.sin(outAng);
        const nx = -uy, ny = ux;
        const startX = curve.p3[0] - ux * 6, startY = curve.p3[1] - uy * 6;
        const mainL = 94 + rndT() * 34;
        const curveSign = rndT() > 0.5 ? 1 : -1;
        const c1p = [startX + ux * mainL * 0.36 + nx * curveSign * 16, startY + uy * mainL * 0.36 + ny * curveSign * 16];
        const c2p = [startX + ux * mainL * 0.72 - nx * curveSign * 12, startY + uy * mainL * 0.72 - ny * curveSign * 12];
        const endP = [startX + ux * mainL + nx * curveSign * 8, startY + uy * mainL + ny * curveSign * 8];
        const startTW = Math.max(6.2, w1 * 0.94);
        tipTwigEls.push(svg("path", {
          class: "wood-twigs" + (isDim ? " is-dimmed" : ""),
          d: taperedCubicPath([startX, startY], c1p, c2p, endP, startTW, 1.5, 16, 0.14, false),
          fill: `url(#${grad})`,
        }));
        tipTwigHighlights.push(barkGrainPath([startX, startY], c1p, c2p, endP, startTW, 1.5, 0.28));

        for (const [tFork, angOff, lenMul, wMul] of [[0.18, -0.60, 0.70, 0.62], [0.42, 0.56, 0.64, 0.50], [0.68, -0.46, 0.44, 0.34]]) {
          const bp = cubicPoint([startX, startY], c1p, c2p, endP, tFork);
          const bt = cubicTangent([startX, startY], c1p, c2p, endP, tFork);
          const ba = Math.atan2(bt[1], bt[0]) + angOff + (rndT() - 0.5) * 0.16;
          const sl = mainL * lenMul;
          const snx = -Math.sin(ba), sny = Math.cos(ba);
          const bend = (angOff > 0 ? -1 : 1) * 12;
          const sc1 = [bp[0] + Math.cos(ba) * sl * 0.42 + snx * bend, bp[1] + Math.sin(ba) * sl * 0.42 + sny * bend];
          const sc2 = [bp[0] + Math.cos(ba) * sl * 0.76 - snx * bend * 0.5, bp[1] + Math.sin(ba) * sl * 0.76 - sny * bend * 0.5];
          const se = [bp[0] + Math.cos(ba) * sl, bp[1] + Math.sin(ba) * sl];
          tipTwigEls.push(svg("path", {
            class: "wood-twigs" + (isDim ? " is-dimmed" : ""),
            d: taperedCubicPath(bp, sc1, sc2, se, Math.max(3.4, startTW * wMul), 1.2, 10, 0.16, false),
            fill: `url(#${grad})`,
          }));
        }
      }
    }

    drawTrunk(woodSkeleton, origin.x, origin.y, trunkForkY, trunkBotHalfW, trunkTopHalfW, uid);
    branchEls.sort((a, b) => b.w - a.w);
    const trunkGroup = woodSkeleton.firstChild;
    for (const te of tipTwigEls) woodSkeleton.insertBefore(te, trunkGroup);
    for (const item of branchEls) woodSkeleton.insertBefore(item.el, trunkGroup);
    if (tipTwigHighlights.length) {
      woodSkeleton.append(svg("path", { class: "wood-bark-ridge wood-twig-lit", d: tipTwigHighlights.join("") }));
    }
    for (const ge of grainEls) woodSkeleton.append(ge);

    for (const [id, dm] of daughterMeta) {
      const p = positions.get(id);
      const m = metrics.get(id);
      const side = Math.sign(p.x - dm.ax) || dm.side || 1;
      const ex = p.x - side * (m.w * 0.44);
      const ey = p.y;
      const c1 = [dm.ax + (ex - dm.ax) * 0.42, dm.ay + (ey - dm.ay) * 0.12 - 3];
      const c2 = [dm.ax + (ex - dm.ax) * 0.72, ey + 2];
      const dCls = (dim(id) ? " is-dimmed" : "") + bloomCls(id);
      daughterTwigs.append(
        svg("path", { class: "wood-daughter-twig" + dCls, d: `M${pt(dm.ax, dm.ay)}C${pt(c1[0], c1[1])} ${pt(c2[0], c2[1])} ${pt(ex, ey)}` }),
        svg("circle", { class: "wood-twig-collar" + dCls, cx: r1(dm.ax), cy: r1(dm.ay), r: dm.isTrunk ? 2.6 : 2.1 }),
      );
    }

    buildLayeredFoliage(uid, curves, canopy, totalNodes, randomFor(layoutRootId + ":fol"), foliageAir, foliageDeep, foliageMid, foliageFront);
    art.append(foliageAir, foliageDeep, foliageMid, woodSkeleton, daughterTwigs, foliageFront);

    const rootPerson = graph.byId.get(layoutRootId);
    const rootName = rootPerson ? K.getFullName(rootPerson) : rootM.first;
    const rootG = svg("g", {
      class: "wood-person wood-founder wood-inscribed" + (selected === layoutRootId ? " wood-selected" : ""),
      "data-person-id": layoutRootId,
      "data-depth": 0,
      transform: `translate(${pt(origin.x, origin.y + 4)})`,
      "aria-label": [rootName, tr("generationFmt", 1), tr("patriarch")].filter(Boolean).join(" \u00b7 "),
      role: "group",
    });
    rootG.style.setProperty("--branch", branchOfPerson.get(layoutRootId)?.color || "#5aa069");
    rootG.append(svg("text", {
      class: "wood-trunk-name",
      x: 0, y: 1,
      "text-anchor": "middle",
      "dominant-baseline": "central",
      style: `font-size:${rootM.fs}px`,
    }, rootM.label));
    if (!printing && rootPerson) {
      rootG.setAttribute("tabindex", "0");
    }
    labelsLayer.append(rootG);

    if (hubId && hubM) {
      const hp = graph.byId.get(hubId);
      const hName = hp ? K.getFullName(hp) : hubM.first;
      const dead = hp ? K.isDeceased(hp) : false;
      const hG = svg("g", {
        class: "wood-person wood-inscribed" + (dead ? " deceased" : "") + (dim(hubId) ? " is-dimmed" : "") + (selected === hubId ? " wood-selected" : "") + bloomCls(hubId),
        "data-person-id": hubId,
        "data-depth": 1,
        transform: `translate(${pt(0, hubY)})`,
        "aria-label": [hName, tr("generationFmt", 2), state.count(hubId) && tr("descendants") + " " + state.count(hubId)].filter(Boolean).join(" \u00b7 "),
        role: "group",
      });
      hG.style.setProperty("--branch", branchOfPerson.get(hubId)?.color || "#5aa069");
      const shift = hubM.canFold && !printing ? -(hubM.counterW * 0.5 + 4) : 0;
      hG.append(svg("text", {
        class: "wood-trunk-name", x: r1(shift), y: 1, "text-anchor": "middle", "dominant-baseline": "central",
        style: `font-size:${hubM.fs}px`,
      }, hubM.label));
      if (!printing && hp) {
        hG.setAttribute("tabindex", "0");
      }
      renderFoldPill(hG, shift + hubM.nameW * 0.5 + hubM.gap + hubM.counterW * 0.5, 0, 0, hubM, hName, printing, true);
      labelsLayer.append(hG);
    }

    for (const [kidId, info] of curves) {
      const person = graph.byId.get(kidId);
      const m = metrics.get(kidId);
      const pPos = positions.get(kidId);
      const name = person ? K.getFullName(person) : m.first;
      const dead = person ? K.isDeceased(person) : false;
      const count = state.count(kidId);
      const dates = person && root.FTRadial?.formatDates ? root.FTRadial.formatDates(person, dead) : "";
      const full = [name, dates, tr("generationFmt", (pPos.depth || 1) + 1), count && tr("descendants") + " " + count].filter(Boolean).join(" \u00b7 ");

      const pathId = uid + "-tp-" + kidId.replace(/[^a-zA-Z0-9_-]/g, "_");
      defs.append(svg("path", { id: pathId, d: info.center.d }));

      const g = svg("g", {
        class: "wood-person wood-branch-person wood-inscribed" + (dead ? " deceased" : "") + (dim(kidId) ? " is-dimmed" : "") + (selected === kidId ? " wood-selected" : "") + bloomCls(kidId),
        "data-person-id": kidId,
        "data-depth": pPos.depth || 1,
        "aria-label": full,
        role: "group",
      });
      g.style.setProperty("--branch", branchOfPerson.get(kidId)?.color || "#5aa069");

      const textEl = svg("text", { class: "wood-branch-name", "dominant-baseline": "central", style: `font-size:${m.fs}px` });
      textEl.append(svg("textPath", { href: "#" + pathId, startOffset: r1(info.sName), "text-anchor": "middle" }, m.label));
      g.append(textEl);

      if (!printing && person) {
        g.setAttribute("tabindex", "0");
      }

      if (info.btnPt) {
        let deg = (info.btnPt.ang * 180) / Math.PI;
        if (deg > 90) deg -= 180;
        else if (deg < -90) deg += 180;
        renderFoldPill(g, info.btnPt.x, info.btnPt.y, deg, m, name, printing, false);
      }
      labelsLayer.append(g);
    }

    for (const [id, pPos] of positions) {
      if (!pPos.isDaughter) continue;
      if (pPos.partnerId) {
        const host = positions.get(pPos.partnerId);
        if (host) art.append(svg("path", { class: "wood-union", d: "M" + pt(host.x, host.y) + "H" + r1(pPos.x) }));
      }
      const person = graph.byId.get(id);
      const m = metrics.get(id);
      const tag = daughterTag(person, pPos, m, { ...options, id, color: branchOfPerson.get(id)?.color || "#5aa069" });
      if (dim(id)) tag.classList.add("is-dimmed");
      if (selected === id) tag.classList.add("wood-selected");
      if (canBloom && !prevIds.has(id)) tag.classList.add("wood-bloom");
      labelsLayer.append(tag);
    }

    const focusPositions = new Map(positions);
    for (const [kidId, info] of curves) {
      const p = focusPositions.get(kidId);
      if (p) focusPositions.set(kidId, { ...p, x: info.namePt.x, y: info.namePt.y });
    }

    if (!printing) {
      // Delegate both input paths once per live layer, including nested
      // counters. A discarded layer has no handlers on persistent targets.
      const activate = e => {
        const keyboard = e.type === "keydown";
        if (keyboard && (e.repeat || (e.key !== "Enter" && e.key !== " "))) return;
        const node = e.target.closest(".wood-person");
        if (!node) return;
        e.stopPropagation();
        if (keyboard) e.preventDefault();
        const id = node.dataset.personId;
        if (e.target.closest(".wood-fold")) return options.toggle(id, keyboard);
        const person = graph.byId.get(id);
        if (person) options.select(person, node);
      };
      labelsLayer.addEventListener("click", activate);
      labelsLayer.addEventListener("keydown", activate);
    }
    group.append(art, labelsLayer);
    return focusPositions;
  }

  const api = { createState, layout, render, checkCrossings };
  if (typeof module !== "undefined") module.exports = api;
  else root.FTBotanical = api;
})(globalThis);
;
/* === js/mobile.app.js === */
/* assets/js/mobile.app.js
   Mobile-only lightweight UI for Tohmatsar.
   - Focus Tree renderer (focused person + 1 generation)
   - Bottom navigation (Home/Search/Backup/Menu)
   - Drawer (menu) closes on dim click
   - Preferences stored in localStorage (clock, anim, legend, background)
   - Search list that can disambiguate same names by showing parent name

   IMPORTANT:
   This file is intentionally independent from the desktop boot pipeline.
*/
(function(){
  'use strict';

  const $  = (s, r=document)=>r.querySelector(s);
  const $$ = (s, r=document)=>Array.from(r.querySelectorAll(s));

  window.FTMobileUI = window.FTMobileUI || {};

  const K = window.FTKinship;
  const tr = (k, ...a) => (window.FTI18N?.t ? window.FTI18N.t(k, ...a) : k);
  let activeLineageKey = null; // strict mobile lineage filter
  let shareScopeTarget = null; // { key, name } | null

  const LS = {
    PEOPLE: 'ft_people_v1',
    FOCUS:  'ft_mobile_focus_id_v1',
    VIEW:   'ft_mobile_view_v1',
    ANIM: 'ft_ui_animations_v1',
    // clock is always shown on mobile now (no toggle)
    BG_MODE: 'ft_mobile_bg_mode_v1',
    BG_ANIM: 'ft_mobile_bg_anim_v1',
    COLOR_ROOT: 'ft_mobile_color_root_v1',
    COLOR_CHILD: 'ft_mobile_color_child_v1',
  };

  function escH(s){
    return String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  }

  function getSession(){
    return jparse(sessionStorage.getItem('ft_session_v1'), null);
  }

  function isMobileOwner(){
    const s = getSession();
    return Boolean(s && s.id !== 'share' && s.accessType !== 'collaborator' && s.role !== 'viewer' && !s.accessRole);
  }

  function isTreeMode(m){
    const view = m ?? getMobileView();
    return view === 'radial' || view === 'roots' || view === 'fan';
  }

  function canMobileEdit(person){
    if(getMobileView() === 'radial') return false;
    const s = getSession();
    if(!s) return false;
    if(s.role === 'viewer' || s.shareMode === 'view' || s.accessRole === 'view') return false;
    const allowed = Array.isArray(s.allowedClans) ? s.allowedClans : [];
    const scoped = Boolean(s.scopeClan) && !allowed.includes('*');
    if(!person) return !scoped || allowed.length > 0;
    if(!scoped && (s.role === 'admin' || s.role === 'user')) return true;
    return Boolean(person?.clan && (allowed.includes('*') || allowed.includes(person.clan)));
  }

  function isAdminOn(person){
    return person ? canMobileEdit(person) : canMobileEdit(null);
  }

  function toast(msg){

    try{
      const ib = document.getElementById('mInfobar');
      if(ib){
        ib.textContent = String(msg ?? '');
        ib.classList.add('is-pulse');
        ib.classList.add('is-show');
        clearTimeout(toast._hide);
        toast._hide = setTimeout(()=>{ try{ ib.classList.remove('is-show'); ib.textContent=''; }catch(e){} }, 2400);

        clearTimeout(toast._ib);
        toast._ib = setTimeout(()=>ib.classList.remove('is-pulse'), 650);
      }
    }catch(e){}

  }

  function jparse(s, fallback){ try{return JSON.parse(s);}catch{ return fallback; } }
  function readBool(key, def=true){
    const v = localStorage.getItem(key);
    if(v===null) return def;
    return v==='1' || v==='true';
  }
  function writeBool(key, on){ try{ localStorage.setItem(key, on ? '1':'0'); }catch{} }

  // ----- Account data -----
  function getBranches(){
    const list = jparse(sessionStorage.getItem('ft_branches_v1'), []);
    return Array.isArray(list) ? list : (window.FT?.branches || []);
  }

  function applyMobileLang(lang){
    const safeLang = (lang === 'en' || lang === 'ru') ? lang : 'hy';
    document.documentElement.lang = safeLang;
    try { localStorage.setItem('ft_lang_v1', safeLang); } catch {}
    document.querySelectorAll('[data-gen-i18n]').forEach(el=>{
      const k = el.getAttribute('data-gen-i18n');
      if(k && window.FTI18N) el.textContent = window.FTI18N.t(k);
    });
    const sel = $('#mLangSelect');
    if(sel) sel.value = safeLang;
    const ac = $('#mLnAutoCreate');
    if(ac) ac.textContent = '+ ' + tr('lineageAutoCreate');
    const as = $('#mLnAutoSurnames');
    if(as) as.textContent = tr('lineageAutoSurnames');
    renderMobileLineageDrawer();
    renderActiveTree({ keepTransform: true });
  }

  function getActiveScopedTree(people){
    if(!activeLineageKey) return null;
    const branches = getBranches();
    const rootId = localStorage.getItem('ft_root_id_v1') || null;
    const scoped = K.filterPeopleByLineage(people, branches, rootId, activeLineageKey);
    if(!scoped || !scoped.people.length){
      activeLineageKey = null;
      return null;
    }
    return scoped;
  }

  function syncMobileLineageChip(scoped){
    const chip = $('#mLineageChip');
    if(!chip) return;
    if(!scoped){ chip.hidden = true; return; }
    chip.hidden = false;
    chip.querySelector('.m-lc-dot').style.background = scoped.color || '#55C9A5';
    chip.querySelector('.m-lc-text').textContent = `${scoped.name} · ${scoped.people.length}`;
  }

  function openMobileShare(clanKey, clanName){
    if(!isAdminOn()) { toast('Նախ մուտք գործեք։'); return; }
    shareScopeTarget = clanKey ? { key: clanKey, name: clanName || clanKey } : null;
    const m = $('#mShareModal');
    if(!m) return;
    $('#mShareTitle').textContent = tr('mShareTitle');
    $('#mShareScopeName').textContent = shareScopeTarget
      ? `${tr('shareScopeLabel')}: ${shareScopeTarget.name}`
      : `${tr('shareScopeLabel')}: ${tr('shareScopeAll')}`;
    $('#mShareLabel').value = shareScopeTarget ? shareScopeTarget.name : '';
    $('#mShareUrl').value = '';
    $('#mShareResult').hidden = true;
    openDrawer(false);
    m.classList.add('is-open');
    m.setAttribute('aria-hidden', 'false');
    document.body.classList.add('m-modal-open');
  }

  function closeMobileShare(){
    const m = $('#mShareModal');
    if(!m) return;
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('m-modal-open');
  }

  async function submitMobileShare(){
    const label = ($('#mShareLabel').value || '').trim();
    if(!label) return toast(tr('shareLabelRequired'));
    const mode = $('#mShareMode').value === 'edit' ? 'edit' : 'view';
    const days = Number($('#mShareDays').value);
    const btn = $('#mShareCreate');
    btn.disabled = true;
    try{
      const payload = { action: 'create', label, mode, days };
      if(shareScopeTarget?.key){
        payload.scopeClan = shareScopeTarget.key;
        payload.scopeName = shareScopeTarget.name;
      }
      const res = await fetch('/api/gen/share', {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(()=>({}));
      if(!res.ok || !data?.ok || !data?.url){
        return toast(data?.error || tr('shareErrGeneric'));
      }
      $('#mShareUrl').value = data.url;
      $('#mShareResult').hidden = false;
      toast(tr('shareCreatedTitle'));
    }catch{
      toast(tr('shareErrGeneric'));
    }finally{
      btn.disabled = false;
    }
  }

  function renderMobileLineageDrawer(){
    const editLineage = canMobileEdit(null);
    for(const btn of $$('#mLnAutoCreate, #mLnAutoSurnames')) btn.hidden = !editLineage || !isMobileOwner();
    const pillsWrap = $('#mLineagePills');
    const listWrap = $('#mLineageList');
    const patEl = $('#mLineagePatriarch');
    if(!pillsWrap || !listWrap) return;

    const people = getPeople();
    const branches = getBranches();
    const savedRoot = localStorage.getItem('ft_root_id_v1') || null;
    const stats = K.computeTreeStats(people, branches, savedRoot);
    if(patEl){
      patEl.textContent = stats.patriarch
        ? `${tr('lineagePatriarch')}: ${K.getFullName(stats.patriarch)}`
        : tr('lineageNoPatriarch');
    }

    pillsWrap.replaceChildren();
    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'm-ln-pill' + (!activeLineageKey ? ' is-active' : '');
    allBtn.textContent = `${tr('mAllTree')} (${stats.total})`;
    allBtn.addEventListener('click', ()=>{
      activeLineageKey = null;
      resetView();
      RVIEW.manual = false;
      renderMobileLineageDrawer();
      renderActiveTree({ resetRadial: true });
      openDrawer(false);
    });
    pillsWrap.appendChild(allBtn);

    listWrap.replaceChildren();
    for(const b of stats.branches){
      const isAct = activeLineageKey && (activeLineageKey === b.key || activeLineageKey === String(b.founderId));
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'm-ln-pill' + (isAct ? ' is-active' : '');
      const dot = document.createElement('span');
      dot.className = 'dot';
      dot.style.background = b.color || '#55C9A5';
      pill.append(dot, document.createTextNode(`${b.name} (${b.total})`));
      pill.addEventListener('click', ()=>{
        activeLineageKey = b.key;
        if(b.founderId) try{ localStorage.setItem(LS.FOCUS, String(b.founderId)); }catch{}
        resetView();
        RVIEW.manual = false;
        renderMobileLineageDrawer();
        renderActiveTree({ resetRadial: true });
        openDrawer(false);
      });
      pillsWrap.appendChild(pill);

      const item = document.createElement('div');
      item.className = 'm-ln-item';
      item.style.setProperty('--ln-c', b.color || '#55C9A5');
      const top = document.createElement('div');
      top.className = 'm-ln-item-top';
      const title = document.createElement('strong');
      title.textContent = b.name;
      const cnt = document.createElement('span');
      cnt.className = 'm-ln-item-stats';
      cnt.textContent = `${b.total} · ${b.male}${tr('maleShort')}/${b.female}${tr('femaleShort')} · ${b.generations}${tr('genLabelShort')}`;
      top.append(title, cnt);

      const editRow = document.createElement('div');
      editRow.className = 'm-ln-item-edit';
      const nameInp = document.createElement('input');
      nameInp.type = 'text';
      nameInp.maxLength = 120;
      nameInp.value = b.name;
      nameInp.placeholder = tr('lineageNameLabel');
      const surInp = document.createElement('input');
      surInp.type = 'text';
      surInp.maxLength = 80;
      surInp.value = b.surname || '';
      surInp.placeholder = tr('lineageSurnamePlaceholder');
      const colInp = document.createElement('input');
      colInp.type = 'color';
      colInp.value = /^#[0-9a-f]{6}$/i.test(b.color || '') ? b.color : '#55C9A5';
      colInp.setAttribute('aria-label', tr('lineageColorLabel'));
      editRow.append(nameInp, surInp, colInp);

      const btns = document.createElement('div');
      btns.className = 'm-ln-item-btns';
      const saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      saveBtn.className = 'primary';
      saveBtn.textContent = tr('save');
      saveBtn.addEventListener('click', ()=>{
        const nextBranches = getBranches().map(x=>({...x}));
        const idx = nextBranches.findIndex(x => String(x.clan) === String(b.key));
        const nm = nameInp.value.trim() || b.key;
        const sr = surInp.value.trim();
        const entry = {
          ...(idx >= 0 ? nextBranches[idx] : { clan: b.key, founderId: b.founderId }),
          clan: b.key,
          name: nm,
          customName: true,
          color: colInp.value,
          customColor: true,
          surname: sr,
          autoSurname: Boolean(sr),
        };
        if(idx >= 0) nextBranches[idx] = entry;
        else nextBranches.push(entry);
        if(!setPeople(getPeople(), nextBranches)) return;
        notifySave(tr('lineageSaved'));
        renderMobileLineageDrawer();
        renderActiveTree({ keepTransform: true });
      });

      const shareBtn = document.createElement('button');
      shareBtn.type = 'button';
      shareBtn.textContent = tr('lineageShareBtn');
      shareBtn.addEventListener('click', ()=>openMobileShare(b.key, nameInp.value.trim() || b.name));

      saveBtn.hidden = !editLineage;
      editRow.hidden = !editLineage;
      colInp.disabled = !editLineage;
      shareBtn.hidden = !isMobileOwner();
      btns.append(saveBtn, shareBtn);
      item.append(top, editRow, btns);
      listWrap.appendChild(item);
    }
  }

  function getPeople(){
    const list = jparse(sessionStorage.getItem(LS.PEOPLE), []);
    return Array.isArray(list) ? K.fillSurnames(list.filter(Boolean)) : [];
  }

  function getRootId(people, graph = K.buildGraph(people)){
    const root = K.pickPatriarch(graph, localStorage.getItem('ft_root_id_v1'));
    return root ? String(root.id) : null;
  }

  // ----- Clock -----
  function tickClock(){
    const el = document.querySelector('[data-ft="mobile-time"]');
    if(!el) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2,'0');
    const mm = String(now.getMinutes()).padStart(2,'0');
    el.textContent = `${hh}:${mm}`;
  }


  // ----- Preferences (UI) -----
  function applyPrefs(){
    const animOn = readBool(LS.ANIM, true);
    document.documentElement.classList.toggle('no-anim', !animOn);

    // background
    const mode = background?.choice || 'auto';
    const anim = (localStorage.getItem(LS.BG_ANIM) || 'off').toLowerCase();
    document.body.classList.remove('bg-dark','bg-light','bg-anim1','bg-anim2');
    document.body.classList.add(window.FTDaylight.light(mode) ? 'bg-light' : 'bg-dark');
    if(anim==='anim1') document.body.classList.add('bg-anim1');
    if(anim==='anim2') document.body.classList.add('bg-anim2');

    // colors
    const cRoot = (localStorage.getItem(LS.COLOR_ROOT) || '#7dd3fc').trim();
    const cChild = (localStorage.getItem(LS.COLOR_CHILD) || '#c4b5fd').trim();
    document.documentElement.style.setProperty('--m-root', cRoot);
    document.documentElement.style.setProperty('--m-child', cChild);


    // sync segmented controls
    const modeSeg = document.querySelector('[data-bg-mode]');
    if(modeSeg){
      modeSeg.querySelectorAll('button[data-mode]').forEach(btn=>{
        btn.classList.toggle('is-active', (btn.getAttribute('data-mode')||'dark').toLowerCase() === mode);
      });
    }
    const animSeg = document.querySelector('[data-bg-anim]');
    if(animSeg){
      animSeg.querySelectorAll('button[data-anim]').forEach(btn=>{
        btn.classList.toggle('is-active', (btn.getAttribute('data-anim')||'off').toLowerCase() === (['off','anim1','anim2'].includes(anim)?anim:'off'));
      });
    }
  }

  function initSwitches(){
    const map = {
      ft_pref_anim: LS.ANIM,
    };
    $$('.m-switch[data-pref]').forEach(sw=>{
      const raw = sw.getAttribute('data-pref') || '';
      const key = map[raw] || raw;
      const def = (sw.getAttribute('data-default') || '1') !== '0';
      const on = readBool(key, def);
      sw.classList.toggle('is-on', on);
      sw.setAttribute('aria-checked', on ? 'true' : 'false');
      sw.addEventListener('click', ()=>{
        const next = !readBool(key, def);
        writeBool(key, next);
        sw.classList.toggle('is-on', next);
        sw.setAttribute('aria-checked', next ? 'true' : 'false');
        applyPrefs();
        try{ renderActiveTree({ keepTransform: true }); }catch{}
      });
    });
  }

  function initColorPickers(){
    $$('.m-color[data-color]').forEach(inp=>{
      const kind = (inp.getAttribute('data-color')||'').toLowerCase();
      const key = kind==='root' ? LS.COLOR_ROOT : LS.COLOR_CHILD;
      const val = localStorage.getItem(key);
      if(val) inp.value = val;
      inp.addEventListener('input', ()=>{
        try{ localStorage.setItem(key, inp.value); }catch{}
        applyPrefs();
        renderActiveTree({ keepTransform: true });
      });
    });
  }

  // ----- Drawer / Search -----
  function openDrawer(on){
    const dim = $('.m-dim');
    const dr  = $('.m-drawer');
    if(dim) dim.classList.toggle('is-open', !!on);
    if(dr){ dr.classList.toggle('is-open', !!on); dr.inert = !on; }
    if(dim) dim.setAttribute('aria-hidden', on ? 'false' : 'true');
    if(dr)  dr.setAttribute('aria-hidden', on ? 'false' : 'true');
  }

  let searchParent = null;
  function openSearch(on, parentId = null){
    searchParent = on ? parentId : null;
    const sheet = $('#mSearchSheet');
    if(!sheet) return;
    sheet.classList.toggle('is-open', !!on);
    sheet.setAttribute('aria-hidden', on ? 'false' : 'true');
    if(on){
      const inp = $('#mSearchInput');
      if(inp){ inp.value=''; if (!searchParent) inp.focus(); }
      $('.m-sheet-title').textContent = searchParent ? 'Բոլոր երեխաները' : 'Փնտրել';
      renderSearch('');
    }
  }

  function safeMobilePhotoUrl(raw){
    const s = String(raw || '').trim();
    if(!s || s.length > 240000) return '';
    if(/^data:image\/(?:jpeg|jpg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(s)) return s;
    if(/^https?:\/\//i.test(s) && s.length <= 2048) return s;
    return '';
  }

  function compressMobilePhoto(file){
    return new Promise((resolve, reject)=>{
      if(!file) return reject(new Error('Ֆայլ ընտրված չէ։'));
      if(!/^image\/(jpeg|png|webp|gif)$/i.test(file.type || '')){
        return reject(new Error('Թույլատրվում են միայն JPG, PNG, WebP կամ GIF նկարներ։'));
      }
      if(file.size > 8 * 1024 * 1024){
        return reject(new Error('Նկարի չափը գերազանցում է 8MB-ը։'));
      }
      const reader = new FileReader();
      reader.onerror = ()=>reject(new Error('Չհաջողվեց կարդալ ֆայլը։'));
      reader.onload = ()=>{
        const img = new Image();
        img.onerror = ()=>reject(new Error('Անվավեր նկարի ֆայլ։'));
        img.onload = ()=>{
          const maxSide = 240;
          const scale = Math.min(1, maxSide / Math.max(img.width || 1, img.height || 1));
          const w = Math.max(1, Math.round((img.width || 1) * scale));
          const h = Math.max(1, Math.round((img.height || 1) * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', 0.78));
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
  }

  // ----- Export current database (mobile) -----
function exportBackupMobile(){
  try{
    const DB_KEYS = {
      PEOPLE:   "ft_people_v1",
      BRANCHES: "ft_branches_v1",
    };
    const PREF_KEYS = [
      "ft_mobile_bg_mode_v1",
      "ft_mobile_bg_anim_v1",
      "ft_mobile_color_root_v1",
      "ft_mobile_color_child_v1",
      "ft_ui_animations_v1",
    ];
    const jread = (k, fallback)=>{
      try{
        const v = sessionStorage.getItem(k);
        if(v===null) return fallback;
        return JSON.parse(v);
      }catch(e){
        return fallback;
      }
    };

    const backup = {
      meta: {
        app: "royalarm-gen",
        version: 1,
        exportedAt: new Date().toISOString(),
      },
      data: {
        branches: jread(DB_KEYS.BRANCHES, []),
        people: jread(DB_KEYS.PEOPLE, []),
        prefs: PREF_KEYS.reduce((acc,k)=>{
          const v = localStorage.getItem(k);
          if(v!==null) acc[k]=v;
          return acc;
        }, {}),
      },
    };

    const blob = new Blob([JSON.stringify(backup, null, 2)], {type:"application/json"});
    const a = document.createElement("a");
    const ts = new Date().toISOString().replace(/[:.]/g,'-');
    a.download = `royalarm-gen-backup-${ts}.json`;
    a.href = URL.createObjectURL(blob);
    document.body.appendChild(a);
    a.click();
    setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 500);
    toast('Պատճենը պատրաստ է։');
  }catch(e){
    toast(e?.message || "Չստացվեց");
  }
}

document.addEventListener('click', (e)=>{
  const btn = e.target && e.target.closest ? e.target.closest('[data-action="export"]') : null;
  if(btn){
    e.preventDefault();
    exportBackupMobile();
  }
}, {passive:false});

// ----- Focus Tree Renderer -----
  let focusTimer;
  function setFocus(id, opts={}){
    clearTimeout(focusTimer);
    if(!id) return;
    if(isTreeMode()){
      const sid = String(id);
      try{ localStorage.setItem(LS.FOCUS, sid); }catch{}
      activeFoldState()?.reveal(sid);
      renderRadialTree({ highlightId: sid, keepTransform: !opts.fit });
      if(opts.fit) fitRadialView();
      else focusRadialPerson(sid);
      return;
    }
    const animate = opts.animate !== false && !document.documentElement.classList.contains('no-anim') && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const prev = localStorage.getItem(LS.FOCUS);
    if(prev === id){
      // ensure centered render
      resetView();
      renderFocusTree();
      return;
    }

    const nodesWrap = $('#mFocusNodes');
    if(animate && nodesWrap){
      // collapse existing nodes toward center
      const wrap = $('#mFocusTree');
      const r = wrap ? wrap.getBoundingClientRect() : null;
      const cx = r ? r.width/2 : 0;
      const cy = r ? Math.max(120, r.height*0.34) : 0;

      nodesWrap.querySelectorAll('.m-node').forEach((n,i)=>{
        const nid = n.dataset.id;
        // keep clicked node visible a bit longer
        if(nid === id){
          n.style.transition = 'transform .22s ease, opacity .22s ease';
          n.style.transform = 'translate(-50%, -50%) scale(1.03)';
          return;
        }
        try{
          const nb = n.getBoundingClientRect();
          const wb = wrap.getBoundingClientRect();
          const nx = (nb.left - wb.left) + nb.width/2;
          const ny = (nb.top  - wb.top)  + nb.height/2;
          const dx = (cx - nx);
          const dy = (cy - ny) + (i%6)*4; // stack slightly
          n.style.transition = 'transform .28s ease, opacity .28s ease';
          n.style.opacity = '0';
          n.style.transform = `translate(-50%, -50%) translate3d(${dx}px, ${dy}px, 0) scale(.86)`;
        }catch{
          n.style.transition = 'transform .28s ease, opacity .28s ease';
          n.style.opacity = '0';
          n.style.transform = 'translate(-50%, -50%) scale(.86)';
        }
      });

      // wait for transition then render new focus
      focusTimer = setTimeout(()=>{
        try{ localStorage.setItem(LS.FOCUS, id); }catch{}
        resetView();
        renderFocusTree({animateIn:true});
      }, 240);
      return;
    }

    try{ localStorage.setItem(LS.FOCUS, id); }catch{}
    resetView();
    renderFocusTree({animateIn:true});
  }

  function getFocusId(people, graph){
    const saved = localStorage.getItem(LS.FOCUS);
    if(saved && graph.byId.has(saved)) return saved;
    const root = getRootId(people, graph);
    if(root) localStorage.setItem(LS.FOCUS, root);
    return root;
  }

  function clearFocusTree(){
    const nodes = $('#mFocusNodes');
    const lines = $('#mFocusLines');
    if(nodes) nodes.innerHTML = '';
    if(lines) lines.innerHTML = '';
  }

  // ----- Pan / Zoom (touch) -----
  const VIEW = { x: 0, y: 0, scale: 1 };
  function applyView(){
    const nodesWrap = $('#mFocusNodes');
    const linesSvg = $('#mFocusLines');
    if(!nodesWrap || !linesSvg) return;
    const t = `translate(${VIEW.x}px, ${VIEW.y}px) scale(${VIEW.scale})`;
    nodesWrap.style.transform = t;
    nodesWrap.style.transformOrigin = '0 0';
    linesSvg.style.transform = t;
    linesSvg.style.transformOrigin = '0 0';
  }

  function resetView(){
    Object.assign(VIEW, {x:0,y:0,scale:1,manual:false});
    applyView();
  }

  function initPanZoom(){
    const wrap = $('#mFocusTree');
    const pointers = new Map();
    let start, drag;
    const point = e => {
      const rect = wrap.getBoundingClientRect();
      return {x:e.clientX-rect.left, y:e.clientY-rect.top};
    };
    function center(){
      const [a,b] = pointers.values();
      if(!b) return a;
      return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(b.x-a.x,b.y-a.y)};
    }
    function move(from,to,factor){
      VIEW.manual = true;
      const scale = Math.max(.3,Math.min(2.5,VIEW.scale*factor));
      VIEW.x = to.x - (from.x-VIEW.x)*scale/VIEW.scale;
      VIEW.y = to.y - (from.y-VIEW.y)*scale/VIEW.scale;
      VIEW.scale = scale;
      applyView();
    }
    wrap.addEventListener('pointerdown', e=>{
      if(e.button !== 0 || e.target.closest('.m-controls, .m-bubble')) return;
      if(!pointers.size){ start = point(e); drag = false; }
      else drag = true;
      pointers.set(e.pointerId,point(e));
      // Keep native click targeting for taps on relatives.
      (e.target.closest('.m-node') || wrap).setPointerCapture(e.pointerId);
    });
    wrap.addEventListener('pointermove', e=>{
      if(!pointers.has(e.pointerId)) return;
      const before = center(), p = point(e);
      if(!drag && Math.hypot(p.x-start.x,p.y-start.y)<8) return;
      drag = true;
      pointers.set(e.pointerId,p);
      const after = center();
      move(before,after,before.d ? after.d/before.d : 1);
    });
    for(const event of ['pointerup','pointercancel','lostpointercapture']){
      wrap.addEventListener(event,e=>pointers.delete(e.pointerId));
    }
    wrap.addEventListener('click',e=>{
      if(drag && e.detail && !e.target.closest('.m-controls, .m-bubble')) e.stopPropagation();
    },true);
    wrap.addEventListener('wheel',e=>{
      e.preventDefault();
      move(point(e),point(e),Math.exp(-.001*e.deltaY));
    },{passive:false});
  }

  function elNode(person, width, {focus=false,relation=''}={}){
    const id = String(person.id);
    const el = document.createElement(focus ? 'div' : 'button');
    el.className = 'm-node ' + (focus ? 'is-focus' : 'is-child');
    el.dataset.id = id;
    el.style.width = width+'px';
    let holdTimer = null;
    let holdStart = null;
    let longPressed = false;
    const clearHold = () => {
      if(holdTimer){ clearTimeout(holdTimer); holdTimer = null; }
      holdStart = null;
    };
    const triggerSheet = () => {
      clearHold();
      longPressed = true;
      try{ navigator.vibrate?.(18); }catch{}
      openMobilePersonSheet(person);
    };
    el.addEventListener('pointerdown', (e) => {
      if(e.button !== 0 && e.pointerType === 'mouse') return;
      longPressed = false;
      holdStart = { x: e.clientX, y: e.clientY };
      clearTimeout(holdTimer);
      holdTimer = setTimeout(triggerSheet, 460);
    });
    el.addEventListener('pointermove', (e) => {
      if(!holdStart || !holdTimer) return;
      if(Math.hypot(e.clientX - holdStart.x, e.clientY - holdStart.y) > 10) clearHold();
    });
    for(const ev of ['pointerup','pointercancel','pointerleave']) el.addEventListener(ev, clearHold);
    el.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      triggerSheet();
    });
    if(!focus){
      el.type = 'button';
      el.addEventListener('click', (e) => {
        if(longPressed){ e.preventDefault(); e.stopPropagation(); longPressed = false; return; }
        setFocus(id);
      });
    }else{
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'group');
      el.setAttribute('aria-label', K.getFullName(person));
      el.addEventListener('click', () => {
        if(longPressed){ longPressed = false; return; }
      });
      el.addEventListener('keydown', (e) => {
        if(e.target === el && (e.key === 'Enter' || e.key === ' ')){
          e.preventDefault();
          openMobilePersonSheet(person);
        }
      });
    }
    function label(target,cls,text){
      const span = document.createElement('span');
      span.className = cls;
      span.textContent = text;
      target.appendChild(span);
      return span;
    }
    if(relation) label(el,'m-relation',relation);
    const row = label(el,'m-name-row','');
    const photo = safeMobilePhotoUrl(person.photoUrl || person.photo);
    if(photo){
      const avatar = new Image();
      avatar.className = 'm-node-avatar';
      avatar.alt = '';
      avatar.draggable = false;
      avatar.addEventListener('error',()=>avatar.remove());
      avatar.src = photo;
      row.appendChild(avatar);
    }
    label(row,'m-name',K.getFullName(person));
    const death = person.deathYear || (person.deceased || person.status === 'deceased' ? 'Մահացած' : '');
    const meta = [person.birthYear,death].filter(Boolean).join(' – ');
    if(meta) label(el,'m-meta',meta);
    if(focus && person.spouse) label(el,'m-spouse','Կողակից՝ '+person.spouse);
    return el;
  }

  function setPeople(arr, branches = window.FT.branches || []){
    const previous = sessionStorage.getItem(LS.PEOPLE);
    try {
      const data = JSON.stringify(K.fillSurnames(arr));
      const branchData = JSON.stringify(branches);
      if (new Blob([data, branchData]).size > 2 * 1024 * 1024 - 256) {
        toast('Տվյալների չափը մեծ է։ Փոքրացրեք լուսանկարները։');
        return false;
      }
      sessionStorage.setItem(LS.PEOPLE, data);
      sessionStorage.setItem('ft_branches_v1', branchData);
    } catch {
      if (previous === null) sessionStorage.removeItem(LS.PEOPLE);
      else sessionStorage.setItem(LS.PEOPLE,previous);
      toast('Սարքում բավարար ազատ տեղ չկա։');
      return false;
    }
    window.FT.people = arr;
    window.FT.branches = branches;
    window.FTGenSync.scheduleSave();
    return true;
  }
  async function notifySave(message){
    if(await window.FTGenSync.pushNow()) toast(message);
  }

  function byId(arr, id){ return arr.find(p=>p && String(p.id)===String(id)); }

  function genMobileId(){
    return 'p_' + Math.random().toString(36).slice(2,8) + Date.now().toString(36).slice(2,6);
  }

  // ----- Mobile-friendly modals (Add / Edit / Confirm) -----
  let _modalMode = 'add'; // 'add' | 'edit'
  let _addParentId = null;
  let _editPersonId = null;
  let _confirmDeleteId = null;

  function setMobilePhotoPreview(url){
    const prev = $('#mAddPhotoPreview');
    const clr = $('#mAddPhotoClear');
    const safe = safeMobilePhotoUrl(url);
    if(prev){
      if(safe){ prev.src = safe; prev.style.display = 'block'; }
      else { prev.removeAttribute('src'); prev.style.display = 'none'; }
    }
    if(clr){ clr.style.display = safe ? 'inline-flex' : 'none'; }
  }

  let _mBulkContext = null;

  function setMobileAddCountUi(count){
    const isBulk = count > 1;
    const single = $('#mAddSingle');
    const list = $('#mBulkChildren');
    const saveBtn = $('#mAddSave');
    if(single) single.hidden = isBulk;
    if(list) list.hidden = !isBulk;
    if(saveBtn) saveBtn.textContent = isBulk ? tr('bulkSaveBtn', count) : tr('save');
    $$('#mBulkBar .m-bulk-pill').forEach(b => b.classList.toggle('is-active', Number(b.dataset.mbulk) === count));
    const cnt = $('#mChildCount');
    if(cnt && Number(cnt.value) !== count) cnt.value = String(count);
  }

  function snapMobileBulkRows(){
    return $$('#mBulkChildren .m-bulk-card').map(card => ({
      name: card.querySelector('.mb-name')?.value || '',
      surname: card.querySelector('.mb-sur')?.value || '',
      gender: card.querySelector('.mb-sex')?.value || '',
      birthYear: card.querySelector('.mb-birth')?.value || '',
    }));
  }

  function renderMobileBulkRows(nextCount, seedRows){
    const count = Math.max(1, Math.min(20, Math.round(Number(nextCount) || 1)));
    const list = $('#mBulkChildren');
    if(!list || !_mBulkContext){ setMobileAddCountUi(1); return; }
    const prev = Array.isArray(seedRows) ? seedRows : snapMobileBulkRows();
    if(count === 1){
      if(prev.length && $('#mAddName') && !$('#mAddName').value){
        const full = [prev[0].name, prev[0].surname].filter(Boolean).join(' ').trim();
        $('#mAddName').value = full;
        if(prev[0].gender) $('#mAddGender').value = prev[0].gender;
        if(prev[0].birthYear){
          $('#mAddBirth').value = prev[0].birthYear;
          _mDateState.birth.touched = true;
          _mDateState.birth.cleared = false;
          updateMobileDateHints();
        }
      }
      list.replaceChildren();
      setMobileAddCountUi(1);
      return;
    }
    const seeded = !prev.length && $('#mAddSingle') && !$('#mAddSingle').hidden
      ? [{ name: $('#mAddName')?.value || '', surname: _mBulkContext.defLastName || '', gender: $('#mAddGender')?.value || '', birthYear: $('#mAddBirth')?.value || '' }]
      : prev;
    list.replaceChildren();
    for(let i = 0; i < count; i += 1){
      const s = seeded[i] || {};
      const card = document.createElement('div');
      card.className = 'm-bulk-card';
      const head = document.createElement('div');
      head.className = 'm-bulk-card-head';
      const ttl = document.createElement('span');
      ttl.textContent = tr('bulkChildHeading', i + 1);
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'm-bulk-del';
      del.textContent = '×';
      del.hidden = count <= 2;
      del.addEventListener('click', () => {
        const rows = snapMobileBulkRows();
        rows.splice(i, 1);
        renderMobileBulkRows(rows.length, rows);
      });
      head.append(ttl, del);

      const r1 = document.createElement('div');
      r1.className = 'row';
      const w1 = document.createElement('div');
      const l1 = document.createElement('label'); l1.textContent = tr('firstName') + ' *';
      const i1 = document.createElement('input'); i1.type='text'; i1.maxLength=80; i1.className='mb-name'; i1.value = s.name || ''; i1.placeholder = tr('firstName');
      w1.append(l1, i1);
      const w2 = document.createElement('div');
      const l2 = document.createElement('label'); l2.textContent = tr('lastName');
      const i2 = document.createElement('input'); i2.type='text'; i2.maxLength=80; i2.className='mb-sur'; i2.value = s.surname !== undefined && s.surname !== '' ? s.surname : (_mBulkContext.defLastName || ''); i2.placeholder = tr('lastName');
      w2.append(l2, i2);
      r1.append(w1, w2);

      const r2 = document.createElement('div');
      r2.className = 'row';
      const w3 = document.createElement('div');
      const l3 = document.createElement('label'); l3.textContent = tr('sex');
      const sel = document.createElement('select'); sel.className='mb-sex';
      for(const [val, txt] of [['', tr('sexUnknown')], ['m', tr('male')], ['f', tr('female')]]){
        const o = document.createElement('option'); o.value = val; o.textContent = txt; sel.appendChild(o);
      }
      sel.value = s.gender || '';
      w3.append(l3, sel);
      const w4 = document.createElement('div');
      const l4 = document.createElement('label'); l4.textContent = tr('birthYear');
      const i4 = document.createElement('input'); i4.type='date'; i4.max=mobileTodayIso(); i4.className='mb-birth'; i4.value = isMobileIsoDate(s.birthYear) ? s.birthYear : '';
      w4.append(l4, i4);
      r2.append(w3, w4);

      card.append(head, r1, r2);
      list.appendChild(card);
    }
    if(count < 20){
      const moreBtn = document.createElement('button');
      moreBtn.type = 'button';
      moreBtn.className = 'm-mini-btn';
      moreBtn.textContent = '+ ' + tr('childCountLabel');
      moreBtn.addEventListener('click', () => renderMobileBulkRows(count + 1));
      list.appendChild(moreBtn);
    }
    setMobileAddCountUi(count);
  }

  function mobileTodayIso(){
    const now = new Date();
    return `${String(now.getFullYear()).padStart(4,'0')}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  }
  function isMobileIsoDate(v){ return /^\d{4}-\d{2}-\d{2}$/.test(String(v||'').trim()); }
  let _mDateState = {
    birth: { origYear: null, origDate: '', touched: false, cleared: false },
    death: { origYear: null, origDate: '', touched: false, cleared: false },
  };
  function updateMobileDateHints(){
    for(const [k, sel] of [['birth','#mAddBirthHint'],['death','#mAddDeathHint']]){
      const st = _mDateState[k];
      const el = $(sel);
      if(!el) continue;
      const show = !st.touched && !isMobileIsoDate(st.origDate) && (Boolean(st.origDate) || st.origYear != null);
      el.textContent = show ? `Նախկին՝ ${st.origDate || st.origYear}` : '';
      el.hidden = !show;
    }
  }
  function resolveMobileDate(k){
    const st = _mDateState[k];
    if(!st.touched) return { year: st.origYear, date: st.origDate };
    const el = k === 'birth' ? $('#mAddBirth') : $('#mAddDeath');
    const raw = String(el?.value || '').trim();
    if(st.cleared || !raw) return { year: null, date: '' };
    if(isMobileIsoDate(raw)) return { year: Number(raw.slice(0,4)), date: raw };
    return { year: K.parseYear(raw), date: raw };
  }

  function openAddModal(parentId, initialCount = 1){
    _modalMode = 'add';
    _addParentId = String(parentId||'');
    _editPersonId = null;
    const m = $('#mAddModal');
    if(!m) return;
    const parent = byId(getPeople(), _addParentId);
    if(!parent) return;
    if(!canMobileEdit(parent)) { toast('Այս գործողությունը թույլատրված չէ։'); return; }
    const pSex = K.normSex(parent);
    const pParts = K.splitLegacyName(parent);
    const br = parent.clan ? getBranches().find(b => b && b.clan === parent.clan) : null;
    const defLastName = pParts.lastName || br?.surname || '';
    const relation = { M:'Հայր', F:'Մայր', U:'Ծնող' }[pSex];
    $('#mAddContext').textContent = relation + '՝ ' + K.getFullName(parent);
    $('#mAddSpouse').readOnly = false;
    $('#mAddGender').disabled = false;
    const safeCount = Math.max(1, Math.min(20, Math.round(Number(initialCount) || 1)));
    const title = $('#mAddTitle');
    if(title) title.textContent = safeCount > 1 ? tr('addMultipleChildren').replace(/^\+\s*/, '') : 'Ավելացնել երեխա';
    $('#mAddName').value = '';
    $('#mAddBirth').max = mobileTodayIso();
    $('#mAddDeath').max = mobileTodayIso();
    $('#mAddBirth').value = '';
    $('#mAddDeath').value = '';
    _mDateState = {
      birth: { origYear: null, origDate: '', touched: false, cleared: false },
      death: { origYear: null, origDate: '', touched: false, cleared: false },
    };
    updateMobileDateHints();
    $('#mAddGender').value = '';
    if($('#mAddDeceased')) $('#mAddDeceased').value = 'false';
    if($('#mAddSpouse')) $('#mAddSpouse').value = '';
    if($('#mAddPhoto')) $('#mAddPhoto').value = '';
    if($('#mAddPhotoFile')) $('#mAddPhotoFile').value = '';
    if($('#mAddNote')) $('#mAddNote').value = '';
    setMobilePhotoPreview('');
    _mBulkContext = { parent, pSex, defLastName, patronymic: pSex === 'M' ? K.patronymicFromFather(parent) : '' };
    if($('#mBulkBar')) $('#mBulkBar').hidden = false;
    renderMobileBulkRows(safeCount, safeCount > 1 ? [] : undefined);
    m.classList.add('is-open');
    m.setAttribute('aria-hidden', 'false');
    document.body.classList.add('m-modal-open');
    m.querySelector('.m-form').scrollTop = 0;
    if(safeCount === 1) $('#mAddName').focus({preventScroll:true});
    else $('#mBulkChildren .mb-name')?.focus?.({preventScroll:true});
  }

  function openEditModal(personId){
    const p = byId(getPeople(), personId);
    if(!p) return;
    if(!canMobileEdit(p)) { toast('Այս գործողությունը թույլատրված չէ։'); return; }
    _modalMode = 'edit';
    _editPersonId = String(p.id);
    _addParentId = p.parentId || p.fatherId || null;
    const m = $('#mAddModal');
    if(!m) return;
    _mBulkContext = null;
    if($('#mBulkBar')) $('#mBulkBar').hidden = true;
    $('#mBulkChildren')?.replaceChildren();
    setMobileAddCountUi(1);
    const title = $('#mAddTitle');
    if(title) title.textContent = 'Խմբագրել անձին';
    $('#mAddContext').textContent = '';
    $('#mAddName').value = K.getFullName(p);
    $('#mAddSpouse').readOnly = !!p.unions?.length;
    $('#mAddGender').disabled = getPeople().some(child => child.fatherId === p.id || child.motherId === p.id);
    const rawBDate = String(p.birthDate || '').trim();
    const rawDDate = String(p.deathDate || '').trim();
    _mDateState = {
      birth: { origYear: p.birthYear ?? null, origDate: rawBDate, touched: false, cleared: false },
      death: { origYear: p.deathYear ?? null, origDate: rawDDate, touched: false, cleared: false },
    };
    $('#mAddBirth').max = mobileTodayIso();
    $('#mAddDeath').max = mobileTodayIso();
    $('#mAddBirth').value = isMobileIsoDate(rawBDate) ? rawBDate : '';
    $('#mAddDeath').value = isMobileIsoDate(rawDDate) ? rawDDate : '';
    updateMobileDateHints();
    const gender = K.normSex(p);
    $('#mAddGender').value = gender === 'U' ? '' : gender.toLowerCase();
    if($('#mAddDeceased')) $('#mAddDeceased').value = (p.deceased || p.deathYear || p.status === 'deceased') ? 'true' : 'false';
    if($('#mAddSpouse')) $('#mAddSpouse').value = p.spouse || '';
    const photoVal = p.photoUrl || p.photo || '';
    if($('#mAddPhoto')) $('#mAddPhoto').value = photoVal;
    if($('#mAddPhotoFile')) $('#mAddPhotoFile').value = '';
    if($('#mAddNote')) $('#mAddNote').value = p.note || '';
    setMobilePhotoPreview(photoVal);
    m.classList.add('is-open');
    m.setAttribute('aria-hidden', 'false');
    document.body.classList.add('m-modal-open');
    m.querySelector('.m-form').scrollTop = 0;
    $('#mAddName').focus({preventScroll:true});
  }

  function closeAddModal(){
    cancelPhoto();
    const m = $('#mAddModal');
    if(!m) return;
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('m-modal-open');
    _addParentId = null;
    _editPersonId = null;
    _modalMode = 'add';
    _mBulkContext = null;
    if($('#mBulkBar')) $('#mBulkBar').hidden = true;
    $('#mBulkChildren')?.replaceChildren();
    setMobileAddCountUi(1);
  }

  function saveAddModal(){
    const bulkCards = $$('#mBulkChildren .m-bulk-card');
    if(_modalMode === 'add' && bulkCards.length > 1){
      if(!_addParentId) return;
      const people = getPeople();
      const parentObj = byId(people, _addParentId);
      if(!parentObj) return toast('Չհաջողվեց գտնել ընտրված անձին։');
      const role = K.normSex(parentObj);
      const graph = K.buildGraph(people);
      const baseOrder = (graph.childrenOf.get(_addParentId) || []).length;
      const rootId = getRootId(people, graph);
      const branches = jparse(sessionStorage.getItem('ft_branches_v1'), []) || [];
      const curYear = new Date().getFullYear();
      const parentParts = K.splitLegacyName(parentObj);
      const pat = role === 'M' ? K.patronymicFromFather(parentObj) : '';
      const defLast = parentParts.lastName || (_mBulkContext?.defLastName || '');
      const addedIds = [];

      for(let i = 0; i < bulkCards.length; i += 1){
        const card = bulkCards[i];
        const fn = card.querySelector('.mb-name')?.value.trim() || '';
        const ln = card.querySelector('.mb-sur')?.value.trim() || '';
        const g = card.querySelector('.mb-sex')?.value || '';
        const by = card.querySelector('.mb-birth')?.value.trim() || '';
        if(!fn){
          card.querySelector('.mb-name')?.focus({preventScroll:true});
          return toast(tr('bulkFillNameErr', i + 1));
        }
        if(by && !isMobileIsoDate(by)){
          card.querySelector('.mb-birth')?.focus({preventScroll:true});
          return toast('Ընտրեք ճիշտ ամսաթիվ։');
        }
        const birthDate = isMobileIsoDate(by) ? by : '';
        const byN = birthDate ? Number(birthDate.slice(0,4)) : null;
        const dChk = K.validatePersonDates({ birthYear: byN, birthDate, deathYear: null, deathDate: '' });
        if(!dChk.ok) return toast(dChk.error);
        const id = genMobileId() + '_' + i;
        let clan = parentObj.clan || null;
        if(_addParentId === rootId && g === 'm'){
          clan = 'branch-' + id;
          branches.push({
            clan,
            name: fn,
            color: K.BRANCH_PALETTE[branches.length % K.BRANCH_PALETTE.length],
            founderId: id,
            autoCreated: true,
            customName: false,
            customColor: false,
            surname: '',
            autoSurname: false,
          });
        }
        const child = {
          id,
          name: K.composeName(fn, ln),
          firstName: fn,
          lastName: ln,
          patronymic: pat,
          parentId: _addParentId,
          fatherId: role === 'M' ? _addParentId : null,
          motherId: role === 'F' ? _addParentId : null,
          clan,
          orderIndex: baseOrder + i,
          gender: g,
          sex: g.toUpperCase(),
          birthYear: byN,
          birthDate,
          deathYear: null,
          deathDate: '',
          deceased: false,
          status: 'alive',
          spouse: '',
          photoUrl: '',
          note: '',
          autoPatronymic: Boolean(pat),
          autoLastName: Boolean(!ln || (defLast && ln === defLast)),
        };
        people.push(child);
        addedIds.push(id);
      }
      if(!setPeople(people, branches)) return;
      closeAddModal();
      notifySave(tr('bulkAddedMsg', addedIds.length));
      renderActiveTree({ animateIn:false, highlightId: addedIds[0], keepTransform:true });
      return;
    }

    const name = ($('#mAddName').value||'').trim();
    if(!name){ toast('Գրեք անունը'); return; }
    const bRes = resolveMobileDate('birth');
    const dRes = resolveMobileDate('death');
    const byN = bRes.year;
    const dyN = dRes.year;
    const bDate = bRes.date;
    const dDate = dRes.date;
    const g = $('#mAddGender').value;
    const decSel = $('#mAddDeceased') ? $('#mAddDeceased').value === 'true' : false;
    const spouse = ($('#mAddSpouse')?.value || '').trim();
    const photoUrl = safeMobilePhotoUrl($('#mAddPhoto')?.value || '');
    if(!photoUrl && $('#mAddPhoto').value.trim()) return toast('Ստուգեք լուսանկարի հղումը։');
    const note = ($('#mAddNote')?.value || '').trim();
    if(_mDateState.birth.touched || _mDateState.death.touched){
      const dChk = K.validatePersonDates({ birthYear: byN, birthDate: bDate, deathYear: dyN, deathDate: dDate });
      if(!dChk.ok) return toast(dChk.error);
    }
    const deceased = decSel || dyN !== null || Boolean(dDate);

    const people = getPeople();
    if(_modalMode === 'edit' && _editPersonId){
      const target = byId(people, _editPersonId);
      if(!target){ closeAddModal(); return; }
      const oldName = K.getFullName(target);
      const branches = window.FT.branches.map(branch=>
        target.clan === 'branch-'+target.id && branch.clan === target.clan && branch.name === oldName
          ? {...branch,name} : branch
      );
      if(name !== oldName){
        const parts = K.splitLegacyName({name});
        if (parts.lastName !== target.lastName) target.autoLastName = !parts.lastName;
        target.firstName = parts.firstName;
        target.lastName = parts.lastName;
        if(parts.patronymic) target.patronymic = parts.patronymic;
      }
      if(_mDateState.birth.touched){
        target.birthYear = byN;
        target.birthDate = bDate;
      }
      if(_mDateState.death.touched){
        target.deathYear = dyN;
        target.deathDate = dDate;
      }
      if(!decSel && _mDateState.death.touched && !dDate && dyN === null){
        target.deathYear = null;
        target.deathDate = '';
      }
      target.name = name;
      target.deceased = deceased;
      target.status = deceased ? 'deceased' : 'alive';
      target.gender = g;
      target.sex = g.toUpperCase();
      if (!target.unions?.length) target.spouse = spouse;
      for (const partner of people) {
        if (partner.unions?.some(u => u.partnerId === target.id)) K.syncSpouseLegacyString(people, partner);
      }
      target.photoUrl = photoUrl;
      target.note = note;
      if(!setPeople(people,branches)) return;
      closeAddModal();
      notifySave('Պահպանվեց');
      renderActiveTree({ animateIn:false, keepTransform:true });
      return;
    }

    if(!_addParentId) return;
    const parentObj = byId(people, _addParentId);
    if (!parentObj) return toast('Չհաջողվեց գտնել ընտրված անձին։');
    const role = K.normSex(parentObj);
    const id = genMobileId();
    const graph = K.buildGraph(people);
    const siblings = graph.childrenOf.get(_addParentId) || [];
    let clan = parentObj.clan || null;
    const branches = jparse(sessionStorage.getItem('ft_branches_v1'), []) || [];
    if (_addParentId === getRootId(people, graph) && g === 'm') {
      clan = 'branch-' + id;
      const parts = K.splitLegacyName({name});
      branches.push({
        clan,
        name: parts.firstName || name,
        color: K.BRANCH_PALETTE[branches.length % K.BRANCH_PALETTE.length],
        founderId: id,
        autoCreated: true,
        customName: false,
        customColor: false,
        surname: '',
        autoSurname: false,
      });
    }
    const parentParts = K.splitLegacyName(parentObj);
    const childParts = K.splitLegacyName({name});
    const child = {
      id,
      name,
      firstName: childParts.firstName,
      lastName: childParts.lastName,
      parentId: _addParentId,
      fatherId: role === 'M' ? _addParentId : null,
      motherId: role === 'F' ? _addParentId : null,
      clan,
      orderIndex: siblings.length,
      gender: g,
      sex: g.toUpperCase(),
      birthYear: byN,
      birthDate: bDate,
      deathYear: dyN,
      deathDate: dDate,
      deceased,
      status: deceased ? 'deceased' : 'alive',
      spouse,
      photoUrl,
      note,
      autoLastName: Boolean(!childParts.lastName || (parentParts.lastName && childParts.lastName === parentParts.lastName)),
    };

    people.push(child);
    if(!setPeople(people,branches)) return;
    closeAddModal();
    notifySave('Ավելացվեց');
    renderActiveTree({ animateIn:false, highlightId: child.id, keepTransform:true });
  }

  function openDeleteConfirm(id){
    _confirmDeleteId = String(id||'');
    const p = byId(getPeople(), _confirmDeleteId);
    if(!p || !canMobileEdit(p)) { toast('Այս գործողությունը թույլատրված չէ։'); return; }
    const label = K.getFullName(p);
    const m = $('#mConfirmModal');
    if(!m) { if(confirm(`Ջնջե՞լ՝ ${label} ?`)) quickDeletePerson(_confirmDeleteId); return; }
    $('#mConfirmText').textContent = `Ջնջե՞լ՝ ${label}։`;
    m.classList.add('is-open');
    m.setAttribute('aria-hidden', 'false');
    document.body.classList.add('m-modal-open');
  }
  function closeDeleteConfirm(){
    const m = $('#mConfirmModal');
    if(!m) return;
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('m-modal-open');
    _confirmDeleteId = null;
  }
  function confirmDelete(){
    if(!_confirmDeleteId) return;
    const id = _confirmDeleteId;
    closeDeleteConfirm();
    quickDeletePerson(id);
  }
  function quickDeletePerson(id){
    const people = getPeople();
    const p = byId(people, id);
    if(!p) return;
    const graph = K.buildGraph(people);
    if(id === getRootId(people,graph) || people.length === 1) return toast('Տոհմի հիմնական անձին ջնջել հնարավոր չէ։');
    if(graph.childrenOf.get(id)?.length) return toast('Անձն ունի երեխաներ։ Նախ ստուգեք կապերը։');
    if(graph.unionsOf.get(id)?.length) return toast('Նախ հեռացրեք ամուսնական կապը։');
    const next = people.filter(x=>String(x.id)!==String(id));
    const branches = window.FT.branches.filter(branch=>
      branch.clan !== 'branch-'+id || next.some(other=>other.clan === branch.clan)
    );
    if(!setPeople(next,branches)) return;

    // if deleted was focus -> fallback to parent or root
    const focus = localStorage.getItem(LS.FOCUS) || '';
    if(String(focus)===String(id)){
      const fallback = byId(next, p.parentId || p.fatherId || p.motherId) || next.find(x=>x.id) || null;
      if(fallback) localStorage.setItem(LS.FOCUS, String(fallback.id));
    }
    notifySave('Ջնջվեց');
    renderActiveTree({ keepTransform: true });
  }


  function elBubble(text, x, y, onClick){
    const b = document.createElement('button');
    b.type='button';
    b.className='m-bubble';
    b.style.left=`${x}px`;
    b.style.top=`${y}px`;
    b.textContent=text;
    b.addEventListener('click', onClick);
    return b;
  }

  function drawLine(x1,y1,x2,y2, opts={}){
    const svg = $('#mFocusLines');
    if(!svg) return;
    const p = document.createElementNS('http://www.w3.org/2000/svg','path');
    // smooth curve with a bit more bow (looks nicer on mobile)
    const midY = (y1+y2)/2;
    const dx = (x2-x1);
    const bow = Math.min(110, Math.max(30, Math.abs(dx)*0.35));
    const c1x = x1 + dx*0.30;
    const c2x = x2 - dx*0.30;
    const c1y = midY - bow*0.15;
    const c2y = midY + bow*0.15;
    const d = `M ${x1} ${y1} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${x2} ${y2}`;
    p.setAttribute('d', d);
    p.setAttribute('fill','none');
    const cRoot = getComputedStyle(document.documentElement).getPropertyValue('--m-root').trim() || '#7dd3fc';
    const cChild = getComputedStyle(document.documentElement).getPropertyValue('--m-child').trim() || '#c4b5fd';
    const activeStroke = `color-mix(in srgb, ${cRoot} 90%, #ffffff)`;
    const idleStroke = `color-mix(in srgb, ${cChild} 55%, rgba(15,23,42,.25))`;
    p.setAttribute('stroke', opts.active ? activeStroke : idleStroke);
    p.setAttribute('stroke-width', opts.active ? '4' : '3');
    p.setAttribute('stroke-linecap','round');
    p.classList.add('m-link');
    if(opts.active) p.classList.add('is-active');

    svg.appendChild(p);

    // animate draw using real path length (unless animations are disabled)
    try{
      const len = Math.max(1, Math.ceil(p.getTotalLength()));
      p.style.setProperty('--dash', String(len));
      p.classList.add('is-anim');
      if(!document.documentElement.classList.contains('anim-off')){
        // kick to end on next frame
        requestAnimationFrame(()=>{ p.style.strokeDashoffset = '0'; });
      }else{
        p.style.strokeDashoffset = '0';
      }
    }catch{}
  }
  // Mobile views: Card ("focus"), Roots ("roots"), Fan ("fan"). Legacy oak ("radial") is disabled on mobile.
  function createMobileFoldState(){
    let key, parents = new Map(), counts = new Map(), foldable = new Set(), closed = new Set();
    let lastChildren = new Map();
    function sync(model){
      const { layoutRootId, treeChildren, attachedPartners } = model;
      const reset = key !== layoutRootId;
      if(reset) closed.clear();
      const prevFoldable = foldable;
      key = layoutRootId;
      lastChildren = treeChildren;
      parents = new Map();
      counts = new Map();
      foldable = new Set();
      for(const [id, kids] of [...treeChildren].reverse()){
        let c = 0;
        for(const kid of kids){
          const cid = String(kid.id);
          parents.set(cid, id);
          c += 1 + (counts.get(cid) || 0);
        }
        for(const pt of attachedPartners.get(id) || []) parents.set(String(pt.person.id), id);
        counts.set(id, c);
        if(kids.length && id !== key){
          foldable.add(id);
          if(reset || !prevFoldable.has(id)) closed.add(id);
        }
      }
      for(const id of [...closed]) if(!foldable.has(id)) closed.delete(id);
    }
    return {
      sync,
      rootId: () => key,
      count: (id) => counts.get(String(id)) || 0,
      hasKids: (id) => foldable.has(String(id)),
      collapsed: (id) => closed.has(String(id)),
      get hasBranches(){ return foldable.size > 0; },
      get allOpen(){ return closed.size === 0; },
      get childrenOf(){ return lastChildren; },
      toggle(id){
        const k = String(id);
        if(closed.delete(k)) return true;
        if(foldable.has(k)){ closed.add(k); return false; }
        return false;
      },
      toggleAll(){
        if(closed.size) closed.clear();
        else for(const id of foldable) closed.add(id);
      },
      reveal(id){
        let cur = parents.get(String(id));
        while(cur){ closed.delete(cur); cur = parents.get(cur); }
      },
    };
  }
  const rootsFold = createMobileFoldState();
  const fanFold = createMobileFoldState();
  const mobileOak = window.FTBotanical ? window.FTBotanical.createState() : null;
  const activeFoldState = (m) => {
    const view = m ?? getMobileView();
    if(view === 'radial') return mobileOak;
    return view === 'fan' ? fanFold : rootsFold;
  };
  const RVIEW = { x: 0, y: 0, scale: 0.55, fit: 0.55, manual: false, box: null };
  let lastModel = null;

  function getMobileView(){
    const saved = localStorage.getItem(LS.VIEW);
    if(saved === 'focus' || saved === 'radial' || saved === 'roots' || saved === 'fan') return saved;
    return getPeople().length >= 6 ? 'roots' : 'focus';
  }

  function closeLineagePopover(){
    const pop = $('#mLineagePopover');
    const btn = $('#mBranchFoldBtn');
    if(pop) pop.hidden = true;
    if(btn) btn.setAttribute('aria-expanded', 'false');
  }

  function renderLineagePopover(){
    const pop = $('#mLineagePopover');
    const btn = $('#mBranchFoldBtn');
    if(!pop || !btn) return;
    const people = getPeople();
    const branches = getBranches();
    const savedRoot = localStorage.getItem('ft_root_id_v1') || null;
    const stats = K.computeTreeStats(people, branches, savedRoot);
    const active = stats.branches.find(b => activeLineageKey && (activeLineageKey === b.key || activeLineageKey === String(b.founderId)));

    btn.replaceChildren();
    if(active){
      const d = document.createElement('span');
      d.className = 'm-ln-btn-dot';
      d.style.background = active.color || '#55C9A5';
      btn.append(d);
    }
    const txt = document.createElement('span');
    txt.className = 'm-ln-btn-txt';
    txt.textContent = active ? active.name : 'Ազգեր';
    const caret = document.createElement('span');
    caret.className = 'm-ln-caret';
    caret.setAttribute('aria-hidden', 'true');
    caret.textContent = '▴';
    btn.append(txt, caret);

    pop.replaceChildren();
    const head = document.createElement('div');
    head.className = 'm-ln-pop-head';
    head.textContent = 'Ազգերի ցանկ';
    pop.appendChild(head);

    const pick = (key, founderId) => {
      activeLineageKey = key || null;
      if(founderId) try{ localStorage.setItem(LS.FOCUS, String(founderId)); }catch{}
      closeLineagePopover();
      resetView();
      RVIEW.manual = false;
      renderMobileLineageDrawer();
      renderActiveTree({ resetRadial: true, readable: getMobileView() !== 'radial' });
    };

    const makeItem = (name, count, color, isAct, onClick) => {
      const it = document.createElement('button');
      it.type = 'button';
      it.role = 'menuitem';
      it.className = 'm-ln-pop-item' + (isAct ? ' is-active' : '');
      const lbl = document.createElement('span');
      lbl.className = 'lbl';
      if(color){
        const dot = document.createElement('span');
        dot.className = 'dot';
        dot.style.background = color;
        lbl.appendChild(dot);
      }
      const nm = document.createElement('span');
      nm.textContent = name;
      lbl.appendChild(nm);
      const cnt = document.createElement('span');
      cnt.className = 'cnt';
      cnt.textContent = String(count);
      it.append(lbl, cnt);
      it.addEventListener('click', (e) => { e.stopPropagation(); onClick(); });
      return it;
    };

    pop.appendChild(makeItem(tr('mAllTree'), stats.total, '#076c66', !active, () => pick(null, null)));
    for(const b of stats.branches){
      const isAct = Boolean(active && active.key === b.key);
      pop.appendChild(makeItem(b.name, b.total, b.color || '#55C9A5', isAct, () => pick(b.key, b.founderId)));
    }
  }

  function syncFoldAllButton(){
    const btn = $('#mBranchFoldBtn');
    if(!btn) return;
    const mode = getMobileView();
    if(!isTreeMode(mode)){
      btn.hidden = true;
      closeLineagePopover();
      return;
    }
    btn.hidden = false;
    renderLineagePopover();
  }

  function setMobileView(mode, opts = {}){
    const next = (mode === 'radial' || mode === 'roots' || mode === 'fan' || mode === 'focus') ? mode : 'roots';
    closeLineagePopover();
    try{ localStorage.setItem(LS.VIEW, next); }catch{}
    $('#mFocusTree')?.classList.toggle('hidden', next !== 'focus');
    const radialWrap = $('#mRadialTree');
    radialWrap?.classList.toggle('hidden', !isTreeMode(next));
    radialWrap?.setAttribute('data-mview', next);
    $('#mRadialSvg')?.setAttribute('data-mview', next);
    $$('#mModeBar .m-mode-btn').forEach(btn => {
      const on = btn.dataset.mview === next;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    if(opts.render !== false){
      renderMobileLineageDrawer();
      renderActiveTree({
        resetRadial: opts.resetRadial !== false,
        readable: next !== 'radial' && opts.readable !== false,
        highlightId: localStorage.getItem(LS.FOCUS),
      });
    }
    syncFoldAllButton();
  }

  function renderActiveTree(opts = {}){
    if(isTreeMode()){
      renderRadialTree(opts);
    }else{
      renderFocusTree(opts);
      syncFoldAllButton();
    }
  }

  let radialCamera;
  function applyRadialView(moving = false){
    const vp = $('#mRadialViewport');
    if(!vp) return;
    radialCamera ??= window.FTTreeView.camera(vp, applyRadialView);
    const transform = moving ? radialCamera.preview : radialCamera.commit;
    transform(RVIEW.x, RVIEW.y, RVIEW.scale);
    const pct = $('#mZoomPct');
    const label = Math.max(1, Math.round(RVIEW.scale * 100)) + '%';
    if(pct && pct.textContent !== label) pct.textContent = label;
  }

  function fitRadialView(opts = {}){
    const wrap = $('#mRadialTree');
    const vp = $('#mRadialViewport');
    if(!wrap || !vp) return;
    const W = wrap.clientWidth, H = wrap.clientHeight;
    if(!W || !H) return;
    let bb = null;
    try{ bb = vp.getBBox(); }catch{}
    if(!bb || !bb.width || !bb.height){
      bb = RVIEW.box || { x: -420, y: -420, width: 840, height: 840 };
    }else{
      RVIEW.box = { x: bb.x, y: bb.y, width: bb.width, height: bb.height };
    }
    const mode = getMobileView();
    const fitScale = Math.max(0.05, Math.min(1.12, Math.min((W - 22) / bb.width, (H - 86) / bb.height)));
    RVIEW.fit = fitScale;
    const readableTarget = mode === 'fan' ? 0.44 : mode === 'roots' ? 0.54 : 0;
    if(opts.readable && readableTarget > 0 && fitScale < readableTarget && lastModel?.layoutRootId){
      const rootPt = window.FT_NODE_POS?.get?.(String(lastModel.layoutRootId));
      RVIEW.scale = readableTarget;
      if(rootPt){
        RVIEW.x = W / 2 - rootPt.x * RVIEW.scale;
        RVIEW.y = (mode === 'fan' ? H * 0.72 : H * 0.68) - rootPt.y * RVIEW.scale;
      }else{
        RVIEW.x = W / 2 - (bb.x + bb.width / 2) * RVIEW.scale;
        RVIEW.y = (H - 58) / 2 - (bb.y + bb.height / 2) * RVIEW.scale;
      }
    }else{
      RVIEW.scale = fitScale;
      RVIEW.x = W / 2 - (bb.x + bb.width / 2) * RVIEW.scale;
      RVIEW.y = (H - 56) / 2 - (bb.y + bb.height / 2) * RVIEW.scale;
    }
    RVIEW.manual = false;
    applyRadialView();
  }

  function focusFamily(id, opening){
    const wrap = $('#mRadialTree');
    const pt = window.FT_NODE_POS?.get?.(String(id));
    if(!wrap || !pt) return;
    const W = wrap.clientWidth, H = wrap.clientHeight;
    if(!W || !H) return;
    const mode = getMobileView();
    const minScale = mode === 'fan' ? 0.48 : 0.50;
    const targetScale = opening ? Math.max(minScale, Math.min(RVIEW.scale, 0.78)) : RVIEW.scale;
    RVIEW.scale = Math.min(3.4, Math.max(targetScale, RVIEW.scale < 0.35 ? minScale : RVIEW.scale));
    RVIEW.x = W / 2 - pt.x * RVIEW.scale;
    const anchorY = opening ? H * 0.66 : (H - 54) * 0.50;
    RVIEW.y = anchorY - pt.y * RVIEW.scale;
    RVIEW.manual = true;
    applyRadialView();
  }

  function zoomRadialBy(factor, cx, cy){
    const wrap = $('#mRadialTree');
    if(!wrap) return;
    const W = wrap.clientWidth, H = wrap.clientHeight;
    const fx = Number.isFinite(cx) ? cx : W / 2;
    const fy = Number.isFinite(cy) ? cy : H / 2;
    const nextScale = Math.max(Math.min(.08, RVIEW.fit || .08), Math.min(3.8, RVIEW.scale * factor));
    const ratio = nextScale / RVIEW.scale;
    RVIEW.x = fx - (fx - RVIEW.x) * ratio;
    RVIEW.y = fy - (fy - RVIEW.y) * ratio;
    RVIEW.scale = nextScale;
    RVIEW.manual = true;
    radialCamera?.move();
  }

  function focusRadialPerson(id){
    const wrap = $('#mRadialTree');
    const pt = window.FT_NODE_POS?.get?.(String(id));
    if(!wrap || !pt) return;
    const W = wrap.clientWidth, H = wrap.clientHeight;
    if(!W || !H) return;
    RVIEW.scale = Math.min(3.4, Math.max(RVIEW.scale, 0.66));
    RVIEW.x = W / 2 - pt.x * RVIEW.scale;
    RVIEW.y = (H - 54) / 2 - pt.y * RVIEW.scale;
    RVIEW.manual = true;
    applyRadialView();
  }

  function initRadialPanZoom(){
    const wrap = $('#mRadialTree');
    if(!wrap) return;
    const pointers = new Map();
    let start = null;
    let drag = false;

    const ptOf = e => {
      const r = wrap.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const centerOf = () => {
      const vals = Array.from(pointers.values());
      if(vals.length < 2) return vals[0];
      const [a, b] = vals;
      return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(b.x - a.x, b.y - a.y) };
    };

    wrap.addEventListener('pointerdown', e => {
      if(e.button !== 0 || e.target.closest('#mRadialZoomBar,#mBranchFoldBtn,#mLineagePopover')) return;
      if(!$('#mLineagePopover')?.hidden) closeLineagePopover();
      if(!pointers.size){ start = ptOf(e); drag = false; }
      else drag = true;
      pointers.set(e.pointerId, ptOf(e));
      if(!e.target.closest('.node,.r-node,.r-daughter-chip,.collapse-badge,.m-fold-pill,.wood-person,.wood-fold')){
        try{ wrap.setPointerCapture(e.pointerId); }catch{}
      }
    });
    wrap.addEventListener('pointermove', e => {
      if(!pointers.has(e.pointerId)) return;
      const before = centerOf();
      const cur = ptOf(e);
      if(!drag && start && Math.hypot(cur.x - start.x, cur.y - start.y) < 8) return;
      drag = true;
      pointers.set(e.pointerId, cur);
      const after = centerOf();
      if(!before || !after) return;
      RVIEW.manual = true;
      const factor = before.d ? after.d / Math.max(1, before.d) : 1;
      const nextScale = Math.max(Math.min(.08, RVIEW.fit || .08), Math.min(3.8, RVIEW.scale * factor));
      const ratio = nextScale / RVIEW.scale;
      RVIEW.x = after.x - (before.x - RVIEW.x) * ratio;
      RVIEW.y = after.y - (before.y - RVIEW.y) * ratio;
      RVIEW.scale = nextScale;
      radialCamera?.move();
    });
    for(const ev of ['pointerup', 'pointercancel', 'lostpointercapture']){
      wrap.addEventListener(ev, e => pointers.delete(e.pointerId));
    }
    wrap.addEventListener('click', e => {
      if(drag && e.detail && !e.target.closest('#mRadialZoomBar,#mBranchFoldBtn,#mLineagePopover')) e.stopPropagation();
    }, true);
    wrap.addEventListener('wheel', e => {
      if(!isTreeMode() || e.target.closest('#mLineagePopover')) return;
      e.preventDefault();
      const p = ptOf(e);
      zoomRadialBy(Math.exp(-0.0012 * e.deltaY), p.x, p.y);
    }, { passive: false });

    $('#mZoomIn')?.addEventListener('click', () => zoomRadialBy(1.32));
    $('#mZoomOut')?.addEventListener('click', () => zoomRadialBy(1 / 1.32));
    $('#mZoomFit')?.addEventListener('click', () => fitRadialView({ readable: false }));
    $('#mBranchFoldBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const pop = $('#mLineagePopover');
      const btn = $('#mBranchFoldBtn');
      if(!pop || !btn) return;
      const openNow = pop.hidden;
      if(openNow) renderLineagePopover();
      pop.hidden = !openNow;
      btn.setAttribute('aria-expanded', String(openNow));
    });
  }

  function svgEl(tag, attrs = {}, text = null){
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for(const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
    if(text != null) node.textContent = text;
    return node;
  }

  function buildVisChildren(model, fold){
    const vis = new Map();
    const walk = (id) => {
      const kids = fold.collapsed(id) ? [] : (model.treeChildren.get(id) || []);
      vis.set(id, kids);
      for(const k of kids) walk(String(k.id));
    };
    walk(model.layoutRootId);
    return vis;
  }

  function mobileToggleFamily(id){
    const st = activeFoldState();
    const opening = st.toggle(id);
    renderRadialTree({ keepTransform: true, resetRadial: false });
    focusFamily(id, opening);
  }

  function renderMobileRootsTree(vp, defs, model, fold){
    const { layoutRootId, chosenPatriarchId, graph, branchOfPerson, treeChildren, attachedPartners, extraParentLinks } = model;
    const { width, partnerStep: SPOUSE_GAP } = window.FTScheme;
    const SHIFT = { x: 0, y: 0 };
    const visChildren = buildVisChildren(model, fold);
    const pos = window.FTScheme.roots(layoutRootId, visChildren, attachedPartners);
    const colorOf = (id) => (id === chosenPatriarchId || id === layoutRootId ? '#f5c96a' : (branchOfPerson.get(id)?.color || '#55C9A5'));
    const splitName = (nm) => window.FTRadial.splitName2(nm);
    const fmtDates = (p, dead) => window.FTRadial.formatDates(p, dead);
    const measureCtx = document.createElement('canvas').getContext('2d');
    const fitCardText = (val, type, maxW = width - 14) => {
      if(!measureCtx) return val;
      measureCtx.font = (type === 'given-name' ? '700 17px' : '500 14px') + ' system-ui, sans-serif';
      const fits = (s) => measureCtx.measureText(s).width <= maxW;
      if(fits(val)) return val;
      let s = val;
      while(s && !fits(s + '…')) s = s.slice(0, -1);
      return s + '…';
    };
    const textBottom = (id) => {
      const p = graph.byId.get(id);
      if(!p) return 47;
      const surname = splitName(K.getFullName(p))[1];
      const dates = fmtDates(p, K.isDeceased(p));
      return 47 + (surname ? 19 : 0) + (dates ? 19 : 0);
    };

    const gLinks = svgEl('g', { class: 'links' });
    const gUnions = svgEl('g', { class: 'unions' });
    const gNodes = svgEl('g', { class: 'nodes' });
    vp.append(gLinks, gUnions, gNodes);

    const joined = new Map();
    for(const { parentId, childId } of extraParentLinks){
      const partner = pos.get(parentId);
      if(!partner?.isSpouse) continue;
      const main = pos.get(partner.partnerId);
      if(main && partner.x - main.x === SPOUSE_GAP && graph.parentsOf.get(childId)?.all.includes(partner.partnerId)){
        joined.set(childId, (main.x + partner.x) / 2);
      }
    }
    const drawnStems = new Set();
    const connect = (parent, child, secondary = false) => {
      const a = pos.get(parent), b = pos.get(child);
      if(!a || !b) return;
      const joint = joined.get(child);
      if(joint !== undefined && secondary) return;
      const x1 = SHIFT.x + (joint ?? a.x);
      const y1 = SHIFT.y + a.y + (joint != null ? 0 : -73);
      const x2 = SHIFT.x + b.x, y2 = SHIFT.y + b.y;
      const col = colorOf(child);
      const fork = secondary ? 0 : (b.fork || 0);
      const sx = fork ? SHIFT.x + b.stem : x1;
      const sy = y1 - fork;
      const stemKey = parent + '/' + fork + '/' + x1;
      if(fork && !drawnStems.has(stemKey)){
        drawnStems.add(stemKey);
        const stem = svgEl('path', { class: 'root-strand', d: `M${x1-9} ${y1} Q${sx-18} ${sy+fork/2} ${sx-4} ${sy} H${sx+4} Q${sx-3} ${sy+fork/2} ${x1+9} ${y1}Z` });
        stem.style.setProperty('--branch', colorOf(parent));
        gLinks.appendChild(stem);
      }
      const tip = y2 + textBottom(child);
      const dx = x2 - sx, dy = sy - tip;
      const bend = Math.abs(dx) < 35 ? 24 : dx * 0.08;
      const thickness = Math.max(2.5, 10 - a.depth * 1.5);
      const start = sy - Math.min(dy * 0.46, 72);
      const end = tip + dy * 0.52;
      const path = svgEl('path');
      if(secondary){
        path.setAttribute('class', 'coparent-link' + (K.isDeceased(graph.byId.get(child)) ? ' is-deceased-link' : ''));
        path.setAttribute('stroke', K.isDeceased(graph.byId.get(child)) ? '#64748b' : col);
        path.setAttribute('d', `M${sx} ${sy} C${sx} ${start} ${x2} ${end} ${x2} ${tip}`);
      }else{
        path.setAttribute('class', 'root-strand');
        path.style.setProperty('--branch', col);
        if(b.via != null){
          const via = SHIFT.x + b.via;
          const forkY = sy - 50, joinY = y2 - 28;
          path.setAttribute('d', `M${sx} ${sy} C${sx} ${forkY} ${via} ${forkY} ${via} ${forkY-36} V${joinY+34} Q${via} ${joinY} ${x2-45} ${joinY}`);
          path.classList.add('root-rail');
        }else if(b.longRoot){
          const elbow = sy - 110;
          path.setAttribute('d', `M${sx-thickness} ${sy} C${sx+bend-thickness} ${start} ${x2-5} ${sy-28} ${x2-5} ${elbow} C${x2-5} ${elbow-42} ${x2-28} ${tip+48} ${x2} ${tip} C${x2-16} ${tip+48} ${x2+5} ${elbow-42} ${x2+5} ${elbow} C${x2+5} ${sy-28} ${sx+bend+thickness} ${start} ${sx+thickness} ${sy}Z`);
        }else{
          path.setAttribute('d', `M${sx-thickness} ${sy} C${sx+bend-thickness} ${start} ${x2-bend-2} ${end} ${x2} ${tip} C${x2-bend+4} ${end} ${sx+bend+thickness} ${start} ${sx+thickness} ${sy}Z`);
        }
      }
      gLinks.appendChild(path);
    };

    const drawnPairs = new Set();
    for(const [pid, kids] of visChildren){
      for(const kid of kids){
        const cid = String(kid.id);
        drawnPairs.add(pid + '->' + cid);
        connect(pid, cid);
      }
    }
    for(const { parentId, childId } of extraParentLinks){
      if(pos.has(parentId) && pos.has(childId) && !drawnPairs.has(parentId + '->' + childId)){
        connect(parentId, childId, true);
      }
    }
    for(const [id, pt] of pos){
      if(!pt.isSpouse || !pt.partnerId) continue;
      const partnerPt = pos.get(pt.partnerId);
      if(!partnerPt) continue;
      const status = pt.union?.status || 'married';
      const uDead = K.isDeceased(graph.byId.get(id)) || K.isDeceased(graph.byId.get(pt.partnerId));
      gUnions.appendChild(svgEl('path', {
        class: 'union-link' + (status !== 'married' ? ' is-ended' : '') + (uDead ? ' is-deceased-union' : ''),
        d: `M ${partnerPt.x} ${partnerPt.y} L ${pt.x} ${pt.y}`,
      }));
    }

    let pIdx = 0;
    const nodePositions = new Map();
    for(const [id, pt] of pos){
      const p = graph.byId.get(id);
      if(!p) continue;
      nodePositions.set(id, { x: pt.x, y: pt.y });
    const isPat = id === layoutRootId;
    const isChosenPat = id === chosenPatriarchId;
    const dead = K.isDeceased(p);
    const dCount = fold.count(id);
    const isGold = !isPat && !isChosenPat && pt.depth >= 1 && pt.depth <= 3 && K.normSex(p) === 'M' && dCount > 0;
      const col = colorOf(id);
      const fullName = K.getFullName(p);
      const [first, last] = splitName(fullName);
      const dates = fmtDates(p, dead);
      const gen = (pt.depth || 0) + 1;
      const g = svgEl('g', {
        class: 'node' + (dead ? ' deceased' : '') + (isPat ? ' is-patriarch' : '') + (isGold ? ' is-golden-heir' : '') + (pt.isSpouse ? ' is-spouse' : '') + (!dead && gen >= 5 ? ' is-living' : ''),
        'data-person-id': id,
        transform: `translate(${pt.x.toFixed(1)},${pt.y.toFixed(1)})`,
        tabindex: '0',
        role: 'group',
        'aria-label': [fullName, dates, tr('generationFmt', gen)].filter(Boolean).join(' · '),
      });
      g.style.setProperty('--branch', col);
      g.appendChild(svgEl('circle', { class: 'person-surface', cy: -28, r: 45 }));
      const portrait = svgEl('g', { transform: 'translate(0,-28)' });
      portrait.appendChild(svgEl('circle', { class: 'portrait', r: 40 }));
      const initials = [first, last].filter(Boolean).map(s => Array.from(s)[0]).join('').toUpperCase();
      portrait.appendChild(svgEl('text', { class: 'monogram', 'text-anchor': 'middle', 'dominant-baseline': 'central', y: 0 }, initials));
      const photo = String(p.photoUrl || p.photo || '').trim();
      if(photo){
        const cid = 'm-root-p-' + (pIdx++);
        const cp = svgEl('clipPath', { id: cid });
        cp.appendChild(svgEl('circle', { cy: 0, r: 39 }));
        defs.appendChild(cp);
        const img = svgEl('image', { href: photo, x: -39, y: -39, width: 78, height: 78, preserveAspectRatio: 'xMidYMid slice', 'clip-path': `url(#${cid})` });
        img.addEventListener('error', () => img.remove(), { once: true });
        portrait.appendChild(img);
      }
      g.appendChild(portrait);
      if(!isPat){
        g.appendChild(svgEl('text', { class: 'scheme-generation', x: -50, y: -57, 'text-anchor': 'end', 'dominant-baseline': 'central' }, tr('generationShort', gen)));
      }
      const lines = [['given-name', first], ['family-name', last], ['life-dates', dates]].filter(([, v]) => v);
      lines.forEach(([type, val], i) => {
        const text = svgEl('text', { class: type, y: 33 + i * 19, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, fitCardText(val, type));
        g.appendChild(text);
      });
      if(dead) window.FTRadial.addRipBadge(g, 49, -54, 'rip-badge');
      else if(gen >= 5) g.appendChild(svgEl('circle', { class: 'living-mark', cx: 34, cy: -57, r: 7 }));

      if(isPat){
        const bg = svgEl('g', { class: 'patriarch-badge', transform: `translate(0,${42 + lines.length * 19})` });
        bg.append(
          svgEl('rect', { x: -68, y: -14, width: 136, height: 28, rx: 14 }),
          svgEl('path', { d: 'M-51 -4l4 3 4-6 4 6 4-3-2 9h-12z M-48 8h10' }),
          svgEl('text', { class: 'head-label', x: 10, y: 0, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, tr('patriarch')),
        );
        g.appendChild(bg);
      }else if(fold.hasKids(id) && dCount > 0){
        const isClosed = fold.collapsed(id);
        const w = Math.max(66, 44 + String(dCount).length * 9);
        const btn = svgEl('g', {
          class: 'collapse-badge' + (isClosed ? ' is-collapsed' : ''),
          transform: 'translate(56,-8)',
          role: 'button',
          tabindex: '0',
          'aria-expanded': String(!isClosed),
          'aria-label': tr(isClosed ? 'expandBranch' : 'collapseBranch') + ' · ' + fullName,
        });
        btn.append(
          svgEl('rect', { x: -w / 2, y: -16, width: w, height: 32, rx: 16 }),
          svgEl('path', { d: isClosed ? 'M-5 2L0 -3L5 2' : 'M-5 -2L0 3L5 -2', transform: `translate(${15 - w / 2},0)` }),
          svgEl('text', { class: 'collapse-label', x: 9, y: 0.5, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, String(dCount)),
        );
        const onFold = (e) => { e.stopPropagation(); mobileToggleFamily(id); };
        btn.addEventListener('click', onFold);
        btn.addEventListener('keydown', (e) => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); onFold(e); } });
        g.appendChild(btn);
      }
      g.addEventListener('click', (e) => {
        e.stopPropagation();
        try{ localStorage.setItem(LS.FOCUS, id); }catch{}
        if(!document.documentElement.classList.contains('gen-controls-hidden')) openMobilePersonSheet(p);
      });
      gNodes.appendChild(g);
    }
    window.FT_NODE_POS = nodePositions;
    window.FT_LAST_COUNT = nodePositions.size;
  }

  function renderMobileFanTree(vp, defs, model, fold){
    const visChildren = buildVisChildren(model, fold);
    // Keep depth-1 brothers evenly balanced around the semicircular fan even when one branch opens!
    window.FTRadial.renderRadialOrFan({
      mode: 'fan',
      group: vp,
      defs,
      layoutRootId: model.layoutRootId,
      chosenPatriarchId: model.layoutRootId,
      graph: model.graph,
      K,
      gens: model.gens,
      branchOfPerson: model.branchOfPerson,
      treeChildren: visChildren,
      attachedPartners: model.attachedPartners,
      extraParentLinks: model.extraParentLinks,
      minRootWeight: 6,
      state: {
        canQuickEdit: () => false,
        onInfo: (person) => {
          try{ localStorage.setItem(LS.FOCUS, String(person.id)); }catch{}
          if(!document.documentElement.classList.contains('gen-controls-hidden')) openMobilePersonSheet(person);
        },
      },
    });
    // Decorate every foldable node with its real total descendant count & clickable +N / −N pill,
    // positioned clear of both the node name and any adjacent wife dot/label!
    vp.querySelectorAll('.r-node').forEach(node => {
      const id = node.dataset.personId;
      if(!id || id === model.layoutRootId || !fold.hasKids(id)) return;
      const total = fold.count(id);
      if(!total) return;
      const isClosed = fold.collapsed(id);
      const isFounderSon = node.classList.contains('is-founder-son');
      const pill = node.querySelector('.r-founder-pill');
      const fLbl = node.querySelector('.r-founder-label');
      if(isFounderSon && fLbl){
        const person = model.graph.byId.get(id);
        const [first] = window.FTRadial.splitName2(person ? K.getFullName(person) : id);
        fLbl.textContent = first;
      }
      const txt = (isClosed ? '+' : '\u2212') + total;
      const bw = Math.max(40, 18 + txt.length * 8.5);
      const bh = 24;
      let px = 0, py = 0;
      if(isFounderSon && pill){
        const rightEdge = Number(pill.getAttribute('x')) + Number(pill.getAttribute('width'));
        px = rightEdge - bw / 2 + 8;
        py = Number(pill.getAttribute('y')) + Number(pill.getAttribute('height')) + 2;
      }else if(node.classList.contains('is-patriarch')){
        px = 0;
        py = 72;
      }else if(node.querySelector('.r-label-rot')){
        const ang = Number(node.dataset.angle);
        const rad = Number.isFinite(ang) ? ang : -Math.PI / 2;
        const lblEl = node.querySelector('.r-label-mid, .r-label-parent, .r-label');
        let radialDist = 30;
        if(lblEl && lblEl.getBBox){
          try{
            const tb = lblEl.getBBox();
            radialDist = Math.max(Math.abs(tb.x), Math.abs(tb.x + tb.width)) + bw / 2 + 8;
          }catch{}
        }
        px = Math.cos(rad) * radialDist;
        py = Math.sin(rad) * radialDist;
      }else{
        const lblEl = node.querySelector('.r-label-mid, .r-label-parent, .r-label');
        if(lblEl && lblEl.getBBox){
          try{
            const tb = lblEl.getBBox();
            const isLeft = lblEl.getAttribute('text-anchor') === 'end';
            px = isLeft ? tb.x - bw / 2 - 7 : tb.x + tb.width + bw / 2 + 7;
            py = tb.y + tb.height / 2;
          }catch{
            px = 0; py = 20;
          }
        }else{
          px = 0; py = 20;
        }
      }
      const btn = svgEl('g', {
        class: 'm-fold-pill',
        role: 'button',
        tabindex: '0',
        'aria-expanded': String(!isClosed),
        'aria-label': tr(isClosed ? 'expandBranch' : 'collapseBranch'),
        transform: `translate(${px.toFixed(1)},${py.toFixed(1)})`,
      });
      btn.append(
        svgEl('rect', { x: -bw / 2, y: -bh / 2, width: bw, height: bh, rx: bh / 2 }),
        svgEl('text', { x: 0, y: 0.5, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, txt),
      );
      const onFold = (e) => { e.stopPropagation(); mobileToggleFamily(id); };
      btn.addEventListener('click', onFold);
      btn.addEventListener('keydown', (e) => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); onFold(e); } });
      node.appendChild(btn);
    });
  }

  function renderMobileOakTree(vp, model, opts){
    if(!window.FTBotanical || !mobileOak) return;
    mobileOak.sync(model);
    if(opts.highlightId) mobileOak.reveal(opts.highlightId);
    const options = {
      K, narrow: ($('#mRadialTree')?.clientWidth || 390) < 720,
      selected: opts.highlightId || localStorage.getItem(LS.FOCUS),
      select: (person) => {
        options.selected = String(person.id);
        try{ localStorage.setItem(LS.FOCUS, options.selected); }catch{}
        if(!document.documentElement.classList.contains('gen-controls-hidden')) openMobilePersonSheet(person);
      },
      toggle(id, keyboard){
        const prev = window.FT_NODE_POS?.get?.(String(id));
        const anchor = prev ? { x: RVIEW.x + prev.x * RVIEW.scale, y: RVIEW.y + prev.y * RVIEW.scale } : null;
        mobileOak.toggle(id);
        paint();
        const next = window.FT_NODE_POS?.get?.(String(id));
        if(anchor && next){
          RVIEW.x = anchor.x - next.x * RVIEW.scale;
          RVIEW.y = anchor.y - next.y * RVIEW.scale;
          RVIEW.manual = true;
          applyRadialView();
        }
        syncFoldAllButton();
        if(keyboard) vp.querySelector('[data-person-id="' + CSS.escape(id) + '"] .wood-fold')?.focus({ preventScroll: true });
      },
    };
    function paint(){
      const fragment = document.createDocumentFragment();
      window.FT_NODE_POS = window.FTBotanical.render(fragment, model, mobileOak, options);
      vp.replaceChildren(fragment);
    }
    paint();
  }

  function renderRadialTree(opts = {}){
    const svg = $('#mRadialSvg');
    const vp = $('#mRadialViewport');
    const wrap = $('#mRadialTree');
    if(!svg || !vp || !wrap || !window.FTRadial || !window.FTScheme) return;
    if(!wrap.clientWidth || !wrap.clientHeight) return;

    const mode = getMobileView();
    if(!isTreeMode(mode)) return;
    svg.setAttribute('data-mview', mode);
    wrap.setAttribute('data-mview', mode);

    const fullPeople = getPeople();
    const scoped = getActiveScopedTree(fullPeople);
    syncMobileLineageChip(scoped);
    const people = scoped ? scoped.people : fullPeople;
    const branches = getBranches();
    const savedRoot = (scoped && scoped.rootId) ? scoped.rootId : (localStorage.getItem('ft_root_id_v1') || null);
    const model = window.FTRadial.buildSpanningModel(people, branches, savedRoot, K);
    let defs = svg.querySelector('#mRadialDefs');
    if(!defs){
      defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
      defs.id = 'mRadialDefs';
      svg.insertBefore(defs, vp);
    }
    defs.replaceChildren();
    vp.replaceChildren();
    if(!model) return;
    lastModel = model;

    if(mode === 'radial'){
      renderMobileOakTree(vp, model, opts);
      syncFoldAllButton();
      if(opts.resetRadial || !opts.keepTransform || !RVIEW.manual){
        fitRadialView({ readable: false });
      }else{
        applyRadialView();
      }
      return;
    }

    const fold = activeFoldState(mode);
    fold.sync(model);
    if(opts.highlightId) fold.reveal(opts.highlightId);

    if(mode === 'fan') renderMobileFanTree(vp, defs, model, fold);
    else renderMobileRootsTree(vp, defs, model, fold);
    syncFoldAllButton();

    if(opts.resetRadial || !opts.keepTransform || !RVIEW.manual){
      fitRadialView({ readable: opts.readable !== false });
    }else{
      applyRadialView();
    }
  }

  let _sheetPersonId = null;
  function closePersonSheet(){
    const sh = $('#mPersonSheet');
    if(!sh) return;
    sh.classList.remove('is-open');
    sh.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('m-modal-open');
    _sheetPersonId = null;
  }

  function openMobilePersonSheet(person){
    if(!person) return;
    const id = String(person.id);
    _sheetPersonId = id;
    try{ localStorage.setItem(LS.FOCUS, id); }catch{}

    const fullPeople = getPeople();
    const scoped = getActiveScopedTree(fullPeople);
    const people = scoped ? scoped.people : fullPeople;
    const graph = K.buildGraph(people);
    const live = graph.byId.get(id) || person;

    $('#mPsName').textContent = K.getFullName(live);
    const isDead = K.isDeceased(live);
    const years = [live.birthYear, isDead ? (live.deathYear || '†') : null].filter(Boolean).join(' – ');
    const sexLbl = K.normSex(live) === 'M' ? tr('male') : K.normSex(live) === 'F' ? tr('female') : '';
    const gens = K.computeGenerations(graph, getRootId(people, graph));
    const gNum = gens.get(id);
    $('#mPsMeta').textContent = [years, sexLbl, gNum != null ? tr('generationFmt', gNum + 1) : ''].filter(Boolean).join(' · ');

    const rows = [];
    const pInfo = graph.parentsOf.get(id);
    const father = pInfo?.fatherId ? graph.byId.get(pInfo.fatherId) : null;
    const mother = pInfo?.motherId ? graph.byId.get(pInfo.motherId) : null;
    const legacyParent = !father && !mother && pInfo?.legacyParentId ? graph.byId.get(pInfo.legacyParentId) : null;
    if(father) rows.push(`Հայր՝ <b>${escH(K.getFullName(father))}</b>`);
    if(mother) rows.push(`Մայր՝ <b>${escH(K.getFullName(mother))}</b>`);
    if(legacyParent) rows.push(`Ծնող՝ <b>${escH(K.getFullName(legacyParent))}</b>`);
    const kids = graph.childrenOf.get(id) || [];
    if(kids.length) rows.push(`Երեխաներ՝ <b>${kids.length}</b>`);
    if(live.spouse) rows.push(`Կողակից՝ <b>${escH(live.spouse)}</b>`);
    if(live.note) rows.push(`<span>${escH(live.note)}</span>`);
    $('#mPsDetails').innerHTML = rows.map(r => `<div>${r}</div>`).join('');

    const editable = canMobileEdit(live);
    const canDel = editable && !kids.length && !(graph.unionsOf.get(id)?.length) && id !== getRootId(people, graph) && people.length > 1;
    const mvState = K.getSiblingMoveState ? K.getSiblingMoveState(fullPeople, id) : { canLeft:false, canRight:false };
    $('#mPsEdit').hidden = !editable;
    $('#mPsAddChild').hidden = !editable;
    if($('#mPsAddMulti')) $('#mPsAddMulti').hidden = !(editable && !live.isSpouseCard);
    if($('#mPsMoveLeft')){
      $('#mPsMoveLeft').textContent = tr('moveBranchLeft');
      $('#mPsMoveLeft').hidden = !(editable && (mvState.canLeft || mvState.canRight));
      $('#mPsMoveLeft').disabled = !mvState.canLeft;
    }
    if($('#mPsMoveRight')){
      $('#mPsMoveRight').textContent = tr('moveBranchRight');
      $('#mPsMoveRight').hidden = !(editable && (mvState.canLeft || mvState.canRight));
      $('#mPsMoveRight').disabled = !mvState.canRight;
    }
    const tbBtn = $('#mPsToggleBranch');
    if(tbBtn){
      const st = activeFoldState();
      const mode = getMobileView();
      const showTb = isTreeMode(mode) && st && (mode === 'radial'
        ? (id !== lastModel?.layoutRootId && st.count(id) > 0)
        : (id !== st.rootId() && st.hasKids(id)));
      tbBtn.hidden = !showTb;
      if(showTb){
        const cnt = st.count(id);
        tbBtn.textContent = st.collapsed(id) ? `${tr('expandBranch')} (+${cnt})` : tr('collapseBranch');
      }
    }
    $('#mPsDelete').hidden = !canDel;

    const sh = $('#mPersonSheet');
    sh.classList.add('is-open');
    sh.setAttribute('aria-hidden', 'false');
    document.body.classList.add('m-modal-open');
  }

  async function moveMobileBranch(personId, dir){
    if(!K.moveSiblingOrder) return;
    const fullPeople = getPeople();
    const target = byId(fullPeople, personId);
    if(!target || !canMobileEdit(target)) return toast('Այս գործողությունը թույլատրված չէ։');
    const res = K.moveSiblingOrder(fullPeople, personId, dir);
    if(!res?.ok) return;
    if(!setPeople(res.people, getBranches())) return;
    notifySave(tr(dir < 0 ? 'branchMovedLeft' : 'branchMovedRight'));
    renderActiveTree({ highlightId: String(personId), keepTransform: true });
    if($('#mPersonSheet')?.classList.contains('is-open')) openMobilePersonSheet(target);
  }

  let mCollabItems = [];
  let mCollabBusy = false;
  let mCollabLastCreds = '';

  function genMobilePass(len = 14){
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$';
    const buf = new Uint8Array(len);
    (window.crypto || crypto).getRandomValues(buf);
    let out = '';
    for(let i = 0; i < len; i += 1) out += chars[buf[i] % chars.length];
    return out;
  }

  function mobileBranchOptions(chosenKey){
    const people = getPeople();
    const branches = getBranches();
    const savedRoot = localStorage.getItem('ft_root_id_v1') || null;
    const list = K?.computeTreeStats ? (K.computeTreeStats(people, branches, savedRoot)?.branches || []) : [];
    const opts = ['<option value="">Ամբողջ տոհմածառը</option>'];
    for(const b of list){
      opts.push(`<option value="${escH(b.key)}" data-name="${escH(b.name)}">${escH(b.name)} (${b.total})</option>`);
    }
    if(chosenKey && !list.some(b => b.key === chosenKey)){
      opts.push(`<option value="${escH(chosenKey)}">${escH(chosenKey)}</option>`);
    }
    return { html: opts.join(''), list };
  }

  function showMobileCollabSecret(username, password){
    const box = $('#mCollabSecret');
    const url = `${location.origin}/login`;
    mCollabLastCreds = `${url}\nՄուտքանուն: ${username}\nԳաղտնաբառ: ${password}`;
    if($('#mCollabSecUrl')) $('#mCollabSecUrl').textContent = url;
    if($('#mCollabSecUser')) $('#mCollabSecUser').textContent = username;
    if($('#mCollabSecPass')) $('#mCollabSecPass').textContent = password;
    if(box) box.hidden = false;
  }

  function renderMobileCollabList(){
    const listEl = $('#mCollabList');
    const countEl = $('#mCollabCount');
    if(countEl) countEl.textContent = `${mCollabItems.length} / 10`;
    if(!listEl) return;
    if(!mCollabItems.length){
      listEl.innerHTML = `<div class="m-hint">${escH(tr('collabEmpty'))}</div>`;
      return;
    }
    listEl.replaceChildren();
    for(const c of mCollabItems){
      const card = document.createElement('div');
      card.className = 'cu-card' + ((c.disabled || c.expired) ? ' is-paused' : '');
      const statusCls = c.expired ? 'is-exp' : c.disabled ? 'is-off' : 'is-on';
      const statusTxt = c.expired ? tr('collabStatusExpired') : c.disabled ? tr('collabStatusPaused') : tr('collabStatusActive');
      const roleCls = c.role === 'edit' ? 'is-edit' : 'is-view';
      const roleTxt = c.role === 'edit' ? tr('collabRoleEdit') : tr('collabRoleView');
      const scopeTxt = c.scopeName || c.scopeClan || 'Ամբողջ տոհմածառը';
      const { html: scopeOpts } = mobileBranchOptions(c.scopeClan || '');
      card.innerHTML = `
        <div class="cu-card-top">
          <div>
            <strong>${escH(c.fullName)}</strong>
            <span class="cu-user-handle">@${escH(c.username)}</span>
          </div>
          <div class="cu-badges">
            <span class="cu-badge ${roleCls}">${escH(roleTxt)}</span>
            <span class="cu-badge ${statusCls}">${escH(statusTxt)}</span>
          </div>
        </div>
        <div class="cu-meta-row">
          <span>${escH(scopeTxt)}</span>
          <span>•</span>
          <span>${c.expiresAt ? escH(new Date(c.expiresAt).toLocaleDateString()) : 'Անժամկետ'}</span>
        </div>
        <div class="cu-card-controls">
          <select class="cu-row-role" aria-label="Role">
            <option value="view">${escH(tr('collabRoleView'))}</option>
            <option value="edit">${escH(tr('collabRoleEdit'))}</option>
          </select>
          <select class="cu-row-scope" aria-label="Scope">${scopeOpts}</select>
          <button type="button" data-act="toggle">${escH(c.disabled ? tr('collabEnable') : tr('collabPause'))}</button>
          <button type="button" data-act="reset">${escH(tr('collabResetPass'))}</button>
          <button type="button" class="danger" data-act="revoke">${escH(tr('collabDelete'))}</button>
        </div>
      `;
      const rSel = card.querySelector('.cu-row-role');
      const sSel = card.querySelector('.cu-row-scope');
      if(rSel) rSel.value = c.role === 'edit' ? 'edit' : 'view';
      if(sSel) sSel.value = c.scopeClan || '';
      rSel?.addEventListener('change', () => runMobileCollabManage({ action: 'update', slot: c.slot, role: rSel.value === 'edit' ? 'edit' : 'view' }));
      sSel?.addEventListener('change', () => {
        const val = sSel.value || null;
        const nm = val ? (sSel.selectedOptions?.[0]?.dataset?.name || sSel.selectedOptions?.[0]?.textContent || val) : null;
        runMobileCollabManage({ action: 'update', slot: c.slot, scopeClan: val, scopeName: nm });
      });
      card.querySelector('[data-act="toggle"]')?.addEventListener('click', () => runMobileCollabManage({ action: 'update', slot: c.slot, disabled: !c.disabled }));
      card.querySelector('[data-act="reset"]')?.addEventListener('click', async () => {
        const nextPass = prompt(`Նոր գաղտնաբառ @${c.username} համար (10+ նիշ).`, genMobilePass());
        if(nextPass === null) return;
        if(nextPass.length < 10) return toast('Գաղտնաբառը պետք է լինի առնվազն 10 նիշ։');
        const res = await runMobileCollabManage({ action: 'reset_password', slot: c.slot, password: nextPass });
        if(res?.ok){ showMobileCollabSecret(c.username, nextPass); toast('Գաղտնաբառը թարմացվեց ✅'); }
      });
      card.querySelector('[data-act="revoke"]')?.addEventListener('click', async () => {
        if(!confirm(`Հեռացնե՞լ @${c.username} մուտքը։`)) return;
        await runMobileCollabManage({ action: 'revoke', slot: c.slot });
        toast('Հեռացվեց ✅');
      });
      listEl.appendChild(card);
    }
  }

  async function runMobileCollabManage(payload){
    if(mCollabBusy || !window.FTUsers?.manageCollaborators) return null;
    mCollabBusy = true;
    const submitBtn = $('#mCollabSubmit');
    const st = $('#mCollabStatus');
    if(submitBtn) submitBtn.disabled = true;
    if(st) st.textContent = 'Պահպանվում է…';
    try{
      const res = await window.FTUsers.manageCollaborators(payload);
      mCollabItems = Array.isArray(res?.collaborators) ? res.collaborators : mCollabItems;
      if(st) st.textContent = '';
      renderMobileCollabList();
      return res;
    }catch(err){
      const msg = err?.message || 'Սխալ';
      if(st) st.textContent = msg;
      toast(msg);
      return null;
    }finally{
      mCollabBusy = false;
      if(submitBtn) submitBtn.disabled = false;
    }
  }

  async function openMobileCollabModal(){
    if(!isMobileOwner()) { toast('Հասանելի է միայն հաշվի սեփականատիրոջը։'); return; }
    const m = $('#mCollabModal');
    if(!m) return;
    openDrawer(false);
    const scopeSel = $('#mCollabScope');
    if(scopeSel){
      scopeSel.innerHTML = mobileBranchOptions('').html;
    }
    const passInp = $('#mCollabPass');
    if(passInp && !passInp.value) passInp.value = genMobilePass();
    m.classList.add('is-open');
    m.setAttribute('aria-hidden', 'false');
    document.body.classList.add('m-modal-open');
    if(window.FTUsers?.listCollaborators){
      const st = $('#mCollabStatus');
      if(st) st.textContent = 'Բեռնվում է…';
      try{
        const res = await window.FTUsers.listCollaborators();
        mCollabItems = Array.isArray(res?.collaborators) ? res.collaborators : [];
        if(st) st.textContent = '';
        renderMobileCollabList();
      }catch(err){
        if(st) st.textContent = err?.message || 'Չհաջողվեց բեռնել';
      }
    }
  }

  function closeMobileCollabModal(){
    const m = $('#mCollabModal');
    if(!m) return;
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('m-modal-open');
  }

  function renderFocusTree({highlightId}={}){
    const wrap = $('#mFocusTree');
    const nodes = $('#mFocusNodes');
    const fullPeople = getPeople();
    const scoped = getActiveScopedTree(fullPeople);
    syncMobileLineageChip(scoped);
    const people = scoped ? scoped.people : fullPeople;
    const graph = K.buildGraph(people);
    const id = scoped && (!graph.byId.has(localStorage.getItem(LS.FOCUS))) ? scoped.rootId : getFocusId(people,graph);
    const focus = graph.byId.get(id);
    clearFocusTree();
    if(!focus) return;
    const W = wrap.clientWidth, H = wrap.clientHeight;
    if(!W || !H) return;
    const children = graph.childrenOf.get(id) || [];
    const parents = graph.parentsOf.get(id);
    const gap = 10;
    const columns = Math.min(5,Math.max(2,Math.floor((W-12)/158)));
    const width = Math.min(180,Math.floor((W-24-gap*(columns-1))/columns));
    const limit = columns * (H >= 540 ? 2 : 1);
    const shown = children.slice(0,limit);
    const highlight = children.find(p=>p.id === highlightId);
    if(highlight && !shown.includes(highlight)) shown[shown.length-1] = highlight;
    const canDelete = !children.length && !graph.unionsOf.get(id)?.length && id !== getRootId(people,graph);
    const main = elNode(focus,Math.min(W-24,280),{focus:true,canDelete});
    const rows = [];
    function row(cards,spacing){
      nodes.append(...cards);
      const height = Math.max(...cards.map(card=>card.offsetHeight || 82));
      rows.push({cards,height,spacing:rows.length ? spacing : 0});
    }
    if(children.length>shown.length){
      const more = elBubble('+'+(children.length-shown.length),0,0,()=>openSearch(true,id));
      more.setAttribute('aria-label','Բոլոր երեխաները՝ '+children.length);
      row([more],0);
    }
    for(let i=0;i<shown.length;i+=columns){
      row(shown.slice(i,i+columns).map(p=>elNode(p,width)),gap);
    }
    const space = H<430 ? 18 : 40;
    row([main],space);
    if(parents?.all.length){
      row(parents.all.map(pid=>{
        const p = graph.byId.get(pid);
        const relation = pid===parents.fatherId ? 'Հայր' : pid===parents.motherId ? 'Մայր' :
          {M:'Հայր',F:'Մայր',U:'Ծնող'}[K.normSex(p)];
        return elNode(p,width,{relation});
      }),space);
    }
    const total = rows.reduce((sum,r)=>sum+r.height+r.spacing,0);
    let top = (H-total)/2;
    const cx = W/2;
    let cy;
    const links = [];
    for(const {cards,height,spacing} of rows){
      const y = top+spacing+height/2;
      cards.forEach((el,i)=>{
        const x = cx+(i-(cards.length-1)/2)*(width+gap);
        el.style.left = x+'px';
        el.style.top = y+'px';
        if(el===main) cy = y;
        else if(el.classList.contains('m-node')) links.push({x,y});
      });
      top += height+spacing;
    }
    for(const {x,y} of links) drawLine(cx,cy,x,y,{active:y>cy});
    if (!VIEW.manual) {
      VIEW.scale = Math.max(.3,Math.min(1,(H-12)/total));
      VIEW.x = cx*(1-VIEW.scale);
      VIEW.y = H/2*(1-VIEW.scale);
    }
    applyView();
  }

  function renderSearch(q){
    const results = $('#mSearchResults');
    results.replaceChildren();
    const fullPeople = getPeople();
    const scoped = getActiveScopedTree(fullPeople);
    const people = scoped ? scoped.people : fullPeople;
    const graph = K.buildGraph(people);
    const pool = searchParent ? graph.childrenOf.get(searchParent) || [] : people;
    const query = q.trim().toLowerCase();
    if(query || searchParent){
      for(const p of pool){
        const name = K.getFullName(p);
        const parents = graph.parentsOf.get(String(p.id)).all.map(id=>K.getFullName(graph.byId.get(id)));
        if(query && ![name,...parents].some(s=>s.toLowerCase().includes(query))) continue;
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'm-res';
        const title = document.createElement('strong');
        title.textContent = name;
        const sub = document.createElement('small');
        sub.textContent = [p.birthYear,parents.join(' · ')].filter(Boolean).join('  /  ');
        item.append(title,sub);
        item.addEventListener('click',()=>{
          openSearch(false);
          setFocus(String(p.id));
        });
        results.appendChild(item);
      }
    }
    if(!results.childElementCount){
      results.textContent = query || searchParent ? 'Ոչինչ չի գտնվել։' : 'Մուտքագրեք անունը կամ ազգանունը։';
    }
  }

  let photoRequest = 0;
  function cancelPhoto(){
    photoRequest++;
    $('#mAddSave').disabled = false;
  }

  function wireUI(){
    $('#mAddSave').addEventListener('click',saveAddModal);
    $('#mAddCancel').addEventListener('click',closeAddModal);
    $('#mDeleteSave').addEventListener('click',confirmDelete);
    $('#mDeleteCancel').addEventListener('click',closeDeleteConfirm);
    $('#mAddModal .m-modal-dim').addEventListener('click',closeAddModal);
    $('#mConfirmModal .m-modal-dim').addEventListener('click',closeDeleteConfirm);
    document.addEventListener('keydown',e=>{
      if(e.key !== 'Escape' || document.querySelector('dialog[open]')) return;
      if($('#mLineagePopover') && !$('#mLineagePopover').hidden) closeLineagePopover();
      else if($('#mCollabModal.is-open')) closeMobileCollabModal();
      else if($('#mPersonSheet.is-open')) closePersonSheet();
      else if($('#mShareModal.is-open')) closeMobileShare();
      else if($('#mAddModal.is-open')) closeAddModal();
      else if($('#mConfirmModal.is-open')) closeDeleteConfirm();
      else if($('#mSearchSheet.is-open')) openSearch(false);
      else openDrawer(false);
    });
    document.addEventListener('click', async e=>{
      const link = e.target.closest('.m-drawer a[href],.m-nav[data-action="backup"]');
      if(!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      if(await window.FTGenSync.pushNow()) location.href = link.href || '/gen/backup.html?view=mobile';
    });
    $('#mAddBirth').addEventListener('change',e=>{
      _mDateState.birth.touched = true;
      _mDateState.birth.cleared = !e.target.value;
      updateMobileDateHints();
    });
    $('#mAddDeath').addEventListener('change',e=>{
      _mDateState.death.touched = true;
      _mDateState.death.cleared = !e.target.value;
      if(e.target.value) $('#mAddDeceased').value = 'true';
      updateMobileDateHints();
    });
    $$('[data-mclear-date]').forEach(btn=>{
      btn.addEventListener('click',()=>{
        const kind = btn.dataset.mclearDate === 'death' ? 'death' : 'birth';
        const inp = kind === 'death' ? $('#mAddDeath') : $('#mAddBirth');
        if(inp) inp.value = '';
        _mDateState[kind].touched = true;
        _mDateState[kind].cleared = true;
        updateMobileDateHints();
      });
    });
    $('#mAddDeceased').addEventListener('change',e=>{
      if(e.target.value === 'false'){
        $('#mAddDeath').value = '';
        _mDateState.death.touched = true;
        _mDateState.death.cleared = true;
        updateMobileDateHints();
      }
    });
    const photoFile = $('#mAddPhotoFile');
    const photoInput = $('#mAddPhoto');
    photoFile.addEventListener('change',async ()=>{
      const file = photoFile.files[0];
      if(!file) return;
      const request = ++photoRequest;
      $('#mAddSave').disabled = true;
      try{
        const url = await compressMobilePhoto(file);
        if(request !== photoRequest) return;
        photoInput.value = url;
        setMobilePhotoPreview(url);
        toast('Լուսանկարը պատրաստ է։');
      }catch(e){
        if(request === photoRequest){
          photoFile.value = '';
          toast(e?.message || 'Նկարի սխալ');
        }
      }finally{
        if(request === photoRequest) $('#mAddSave').disabled = false;
      }
    });
    photoInput.addEventListener('input',()=>{
      cancelPhoto();
      photoFile.value = '';
      setMobilePhotoPreview(photoInput.value);
    });
    $('#mAddPhotoClear').addEventListener('click',()=>{
      photoInput.value = '';
      photoInput.dispatchEvent(new Event('input'));
    });
    document.addEventListener('click', (e)=>{
      const act = e.target.closest('[data-action]')?.dataset.action;
      if(act==='menu') openDrawer(true);
      if(act==='search') openSearch(true);
      if(act==='home') setFocus(getRootId(getPeople()), { fit: true });
      if(act==='close-search') openSearch(false);
      if(act==='close-menu') openDrawer(false);
      if(act==='close-ps') closePersonSheet();

      const mviewBtn = e.target.closest && e.target.closest('#mModeBar [data-mview]');
      if(mviewBtn){
        setMobileView(mviewBtn.dataset.mview, { resetRadial: true });
        return;
      }

      // segmented background
      const modeBtn = e.target.closest && e.target.closest('[data-bg-mode] button[data-mode]');
      if(modeBtn){
        const mode = (modeBtn.getAttribute('data-mode')||'dark').toLowerCase();
        background.set(mode);
        applyPrefs();
        return;
      }
      const animBtn = e.target.closest && e.target.closest('[data-bg-anim] button[data-anim]');
      if(animBtn){
        const anim = (animBtn.getAttribute('data-anim')||'off').toLowerCase();
        localStorage.setItem(LS.BG_ANIM, (anim==='anim1'||anim==='anim2') ? anim : 'off');
        applyPrefs();
        return;
      }
    });

    const inp = $('#mSearchInput');
    if(inp){
      inp.addEventListener('input', ()=>renderSearch(inp.value));
    }

    $('#mLineageClear')?.addEventListener('click', ()=>{
      activeLineageKey = null;
      resetView();
      RVIEW.manual = false;
      renderMobileLineageDrawer();
      renderActiveTree({ resetRadial: true });
    });
    $('#mLangSelect')?.addEventListener('change', (e)=>applyMobileLang(e.target.value));
    $('#mLnAutoCreate')?.addEventListener('click', ()=>{
      if(!isMobileOwner() || !canMobileEdit(null)) return;
      const res = K.ensureSonLineages(getPeople().slice(), getBranches(), localStorage.getItem('ft_root_id_v1'));
      if(!setPeople(res.people, res.branches)) return;
      notifySave(tr('lineageCreatedMsg', res.createdCount));
      renderMobileLineageDrawer();
      renderActiveTree({ keepTransform: true });
    });
    $('#mLnAutoSurnames')?.addEventListener('click', ()=>{
      if(!isMobileOwner() || !canMobileEdit(null)) return;
      const curPeople = getPeople().slice();
      const curBranches = getBranches().map(x=>({...x}));
      const rootId = localStorage.getItem('ft_root_id_v1');
      const preview = K.applyLineageSurnames(curPeople, curBranches, rootId, { generateFromName: true, dryRun: true });
      if(!preview.changedCount) return toast(tr('lineageNoSurnamesMsg'));
      if(!confirm(tr('lineageApplyConfirm', preview.changedCount))) return;
      const nextBranches = curBranches.map(br=>({
        ...br,
        surname: br.surname || preview.branchSurnames[br.clan] || '',
        autoSurname: br.autoSurname === true || Boolean(preview.branchSurnames[br.clan]),
      }));
      const res = K.applyLineageSurnames(curPeople, nextBranches, rootId, { generateFromName: true });
      if(!setPeople(res.people, nextBranches)) return;
      notifySave(tr('lineageUpdatedSurnamesMsg', res.changedCount));
      renderMobileLineageDrawer();
      renderActiveTree({ keepTransform: true });
    });
    $('#mPsFocus')?.addEventListener('click', ()=>{
      const id = _sheetPersonId;
      closePersonSheet();
      setMobileView('focus', { render: false });
      if(id) setFocus(id, { animate: false });
      else renderFocusTree();
    });
    $('#mPsToggleBranch')?.addEventListener('click', ()=>{
      const id = _sheetPersonId;
      closePersonSheet();
      if(!id || !isTreeMode()) return;
      if(getMobileView() === 'radial' && mobileOak){
        mobileOak.toggle(id);
        renderRadialTree({ keepTransform: true, resetRadial: false });
      }else{
        mobileToggleFamily(id);
      }
    });
    $('#mPsEdit')?.addEventListener('click', ()=>{
      const id = _sheetPersonId;
      closePersonSheet();
      if(id) openEditModal(id);
    });
    $('#mPsAddChild')?.addEventListener('click', ()=>{
      const id = _sheetPersonId;
      closePersonSheet();
      if(id) openAddModal(id, 1);
    });
    $('#mPsAddMulti')?.addEventListener('click', ()=>{
      const id = _sheetPersonId;
      closePersonSheet();
      if(id) openAddModal(id, 2);
    });
    $('#mPsMoveLeft')?.addEventListener('click', ()=> _sheetPersonId && moveMobileBranch(_sheetPersonId, -1));
    $('#mPsMoveRight')?.addEventListener('click', ()=> _sheetPersonId && moveMobileBranch(_sheetPersonId, 1));
    $('#mBulkBar')?.querySelectorAll('[data-mbulk]').forEach(btn=>{
      btn.addEventListener('click', ()=> renderMobileBulkRows(Number(btn.dataset.mbulk) || 1));
    });
    $('#mChildCount')?.addEventListener('input', (e)=>{
      const n = Math.max(1, Math.min(20, Math.round(Number(e.target.value) || 1)));
      renderMobileBulkRows(n);
    });
    $('#mPsDelete')?.addEventListener('click', ()=>{
      const id = _sheetPersonId;
      closePersonSheet();
      if(id) openDeleteConfirm(id);
    });
    $('#mCollabOpen')?.addEventListener('click', openMobileCollabModal);
    $('#mCollabDim')?.addEventListener('click', closeMobileCollabModal);
    $('#mCollabClose')?.addEventListener('click', closeMobileCollabModal);
    $('#mCollabGen')?.addEventListener('click', ()=>{
      const inp = $('#mCollabPass');
      if(inp) inp.value = genMobilePass();
    });
    $('#mCollabCopy')?.addEventListener('click', async ()=>{
      if(!mCollabLastCreds) return;
      try{ await navigator.clipboard.writeText(mCollabLastCreds); toast('Պատճենվեց ✅'); }
      catch{ prompt('Պատճենեք մուտքի տվյալները.', mCollabLastCreds); }
    });
    $('#mCollabForm')?.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const fullName = ($('#mCollabName')?.value || '').trim();
      const username = ($('#mCollabUser')?.value || '').trim();
      const password = String($('#mCollabPass')?.value || '');
      const role = $('#mCollabRole')?.value === 'edit' ? 'edit' : 'view';
      const days = Number($('#mCollabDays')?.value || 30);
      const scopeSel = $('#mCollabScope');
      const scopeClan = scopeSel?.value ? scopeSel.value : null;
      const scopeName = scopeClan ? (scopeSel.selectedOptions?.[0]?.dataset?.name || scopeClan) : null;
      if(!fullName || !username) return toast('Լրացրեք անունը և մուտքանունը։');
      if(password.length < 10) return toast('Գաղտնաբառը պետք է լինի առնվազն 10 նիշ։');
      const res = await runMobileCollabManage({
        action: 'create',
        fullName,
        username,
        password,
        role,
        days: [0, 7, 30, 90].includes(days) ? days : 30,
        scopeClan,
        scopeName,
      });
      if(res?.ok){
        showMobileCollabSecret(res.collaborator?.username || username.toLowerCase(), password);
        if($('#mCollabName')) $('#mCollabName').value = '';
        if($('#mCollabUser')) $('#mCollabUser').value = '';
        if($('#mCollabPass')) $('#mCollabPass').value = genMobilePass();
        toast('Օգտատերը ստեղծվեց ✅');
      }
    });
    $('#mShareDim')?.addEventListener('click', closeMobileShare);
    $('#mShareCancel')?.addEventListener('click', closeMobileShare);
    $('#mShareCreate')?.addEventListener('click', submitMobileShare);
    $('#mShareCopy')?.addEventListener('click', async ()=>{
      const inp = $('#mShareUrl');
      if(!inp?.value) return;
      try { await navigator.clipboard.writeText(inp.value); toast(tr('shareCopied')); }
      catch { inp.select(); toast(tr('shareCopyManual')); }
    });
  }

  let background;
  async function boot(){
    background = window.FTDaylight.watch(LS.BG_MODE, (light, choice) => {
      document.body.classList.toggle('bg-light', light);
      document.body.classList.toggle('bg-dark', !light);
      document.querySelectorAll('[data-bg-mode] [data-mode]').forEach(button => {
        button.classList.toggle('is-active', button.dataset.mode === choice);
      });
    });
    if (!await window.FTGenSync.ready) return;
    LS.FOCUS += ":" + window.FTGenSync.getUserId();
    applyPrefs();
    try { applyMobileLang(localStorage.getItem('ft_lang_v1') || 'hy'); } catch {}

    initSwitches();
    initColorPickers();
    if(!isMobileOwner()){
      const collabBtn = $('#mCollabOpen');
      if(collabBtn) collabBtn.hidden = true;
      const navBk = $('.m-nav[data-action="backup"]');
      if(navBk) navBk.hidden = true;
      const expBtn = $('[data-action="export"]');
      if(expBtn) expBtn.hidden = true;
      const acBtn = $('#mLnAutoCreate');
      if(acBtn) acBtn.hidden = true;
      const asBtn = $('#mLnAutoSurnames');
      if(asBtn) asBtn.hidden = true;
    }
    setMobileView(getMobileView(), { render: false });
    renderMobileLineageDrawer();
    if(window.visualViewport){
      const viewport = window.visualViewport;
      function fitKeyboard(){
        document.body.style.setProperty('--screen-height',viewport.height+'px');
        document.body.style.setProperty('--screen-bottom',Math.max(0,window.innerHeight-viewport.height-viewport.offsetTop)+'px');
      }
      viewport.addEventListener('resize',fitKeyboard);
      viewport.addEventListener('scroll',fitKeyboard);
      fitKeyboard();
    }
    initPanZoom();
    initRadialPanZoom();
    wireUI();
    tickClock();
    setInterval(tickClock, 1000*20);
    // render after first frame so layout has sizes
    requestAnimationFrame(()=>{ renderActiveTree({ resetRadial: true }); });
    if(window.ResizeObserver){
      new ResizeObserver(()=>renderFocusTree()).observe($('#mFocusTree'));
      new ResizeObserver(()=>{
        if(isTreeMode()){
          if(!$('#mRadialViewport')?.childElementCount) renderRadialTree({ resetRadial: true, readable: true });
          else if(!RVIEW.manual) fitRadialView({ readable: true });
        }
      }).observe($('#mRadialTree'));
    }else window.addEventListener('resize', ()=>renderActiveTree({ keepTransform: true }));
  }

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
;
/* === js/register-sw.js === */
(function () {
  const host = location.hostname;
  if (host !== "gen.royalarm.uk" || !("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/gen/sw.js", { scope: "/gen/" }).then((reg) => {
      const notify = (worker) => {
        window.dispatchEvent(new CustomEvent("ft:sw-update", { detail: { registration: reg, worker } }));
      };
      if (reg.waiting && navigator.serviceWorker.controller) notify(reg.waiting);
      reg.addEventListener("updatefound", () => {
        const next = reg.installing;
        if (!next) return;
        next.addEventListener("statechange", () => {
          if (next.state === "installed" && navigator.serviceWorker.controller) notify(next);
        });
      });
    }).catch(() => {});
  });
})();
;
