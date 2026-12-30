/* === js/store.js === */
﻿// TODO: localStorage wrapper
;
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
/* === js/core/autobackup.js === */
/* assets/js/core/autobackup.js
   Session-isolated auto-backup + cloud MySQL sync (never stores private family data in shared localStorage).
*/
(function () {
  "use strict";
  const KEYS = {
    people: "ft_people_v1",
    branches: "ft_branches_v1",
  };
  const OUT_KEY = "ft_autobackup_v1";
  const OUT_TIME = "ft_autobackup_time";
  const OUT_COUNT = "ft_autobackup_counts";

  // Clean up any legacy private family backups left in shared localStorage
  try {
    localStorage.removeItem(OUT_KEY);
    localStorage.removeItem(OUT_TIME);
    localStorage.removeItem(OUT_COUNT);
  } catch {}

  const safeParse = (s, fb) => { try { return JSON.parse(s); } catch { return fb; } };
  const getArr = (k) => safeParse(sessionStorage.getItem(k) || "[]", []);

  function makeBackup() {
    const branches = getArr(KEYS.branches);
    const people = getArr(KEYS.people);
    return {
      meta: {
        app: "royalarm-gen",
        version: 1,
        savedAt: new Date().toISOString(),
      },
      data: { branches, people },
    };
  }

  let lastSave = 0;
  function saveNow({ force = false } = {}) {
    if (!window.FTGenSync?.getUserId?.()) return false;
    const now = Date.now();
    if (!force && now - lastSave < 1500) return false;
    lastSave = now;
    try {
      const b = makeBackup();
      sessionStorage.setItem(OUT_KEY, JSON.stringify(b));
      sessionStorage.setItem(OUT_TIME, b.meta.savedAt);
      sessionStorage.setItem(OUT_COUNT, JSON.stringify({
        branches: b.data.branches.length,
        people: b.data.people.length,
      }));
      if (window.FTGenSync?.pushNow) window.FTGenSync.pushNow();
      return true;
    } catch {
      return false;
    }
  }

  function start({ intervalMs = 60000 } = {}) {
    setInterval(() => saveNow(), intervalMs);
    window.addEventListener("beforeunload", () => saveNow({ force: true }));
    window.FT = window.FT || {};
    window.FT.autoBackupNow = () => saveNow({ force: true });
    window.FT.autoBackupInfo = () => ({
      time: sessionStorage.getItem(OUT_TIME),
      counts: safeParse(sessionStorage.getItem(OUT_COUNT) || "null", null),
      hasBackup: !!sessionStorage.getItem(OUT_KEY),
    });
  }

  if (document.readyState !== "loading") start({ intervalMs: 60000 });
  else document.addEventListener("DOMContentLoaded", () => start({ intervalMs: 60000 }));
})();
;
/* === js/modules/title.banner.js === */
// assets/js/modules/title.banner.js
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s);

  function update() {
    const el = $("#title-banner .subtitle");
    if (!el) return;
    const K = window.FTKinship;
    const people = window.FTAppState?.getPeople?.() || [];
    if (!K || !people.length) return;
    const savedRoot = window.FTAppState?.getRootId?.() || null;
    const stats = K.computeTreeStats(people, window.FTAppState?.getBranches?.() || [], savedRoot);
    const pat = stats.patriarch;
    if (!pat) return;
    const parts = [K.getFullName(pat)];
    if (pat.birthYear) parts.push(`(${pat.birthYear})`);
    if (stats.generationsCount > 1 && window.FTI18N) {
      parts.push(`· ${window.FTI18N.t("generationsCountFmt", stats.generationsCount)}`);
    }
    el.textContent = parts.join(" ");
  }

  const onReady = (fn) => (document.readyState !== "loading" ? fn() : document.addEventListener("DOMContentLoaded", fn, { once: true }));
  onReady(() => {
    update();
    setTimeout(update, 250);
  });
  window.addEventListener("ft:people", update);
  window.addEventListener("storage", (e) => { if (e?.key === "ft_people_v1") update(); });
})();
;
/* === js/ui/title.clock.ui.js === */
/* assets/js/ui/title.clock.ui.js
   Desktop clock under "Տոհմածառ" title (independent from mobile design)
*/
(function(){
  const LS = { showClock: "ft_desktop_showClock" };
  const el = document.getElementById("title-clock");
  if(!el) return;

  function readBool(key, def){
    const v = localStorage.getItem(key);
    if(v === null) return def;
    return v === "1";
  }

  function fmtTime(d){
    const hh = String(d.getHours()).padStart(2,"0");
    const mn = String(d.getMinutes()).padStart(2,"0");
    return `${hh}:${mn}`;
  }

  function applyVis(){
    const show = readBool(LS.showClock, true);
    el.style.display = show ? "" : "none";
  }

  function tick(){
    el.textContent = fmtTime(new Date());
  }

  // expose controls for Settings
  window.FTDesktopUI = window.FTDesktopUI || {};
  window.FTDesktopUI.setShowClock = (on)=>{ localStorage.setItem(LS.showClock, on ? "1":"0"); applyVis(); };
  window.FTDesktopUI.getShowClock = ()=> readBool(LS.showClock, true);

  applyVis();
  tick();
  setInterval(tick, 1000);

  // keep in sync if preference changes elsewhere
  window.addEventListener("storage", (e)=>{ if(e && e.key === LS.showClock) applyVis(); });
})();
;
/* === js/ui/toast.ui.js === */
(function(){
  function show(msg){
    const t=document.getElementById("toast");
    if(!t) return alert(msg);
    t.textContent=msg;
    t.classList.remove("hidden");
    clearTimeout(show._t);
    show._t=setTimeout(()=>t.classList.add("hidden"),1600);
  }
  window.FTAppUI = window.FTAppUI || {};
  window.FTAppUI.toast = { show };
})();
;
/* === js/core/app.state.js === */
(function(){
  const PEOPLE_KEY="ft_people_v1";
  const SESSION_KEY="ft_session_v1";
  const BRANCHES_KEY="ft_branches_v1";
  const ROOT_KEY="ft_root_id_v2";

  const jparse=(r,f)=>{try{return JSON.parse(r);}catch{return f;}};
  const jstore=(k,v)=>sessionStorage.setItem(k, JSON.stringify(v));
  function withFamilyNames(people) {
    window.FTKinship?.fillSurnames?.(people);
    return window.FTKinship?.fillPatronymics?.(people) ?? people;
  }

  function getSession(){ return jparse(sessionStorage.getItem(SESSION_KEY), null); }
  function getRootId(){
    const people = getPeople();
    const head = people.find((p) => p && p.isHead === true && p.id != null);
    if (head) return String(head.id);
    const saved = sessionStorage.getItem(ROOT_KEY);
    if (saved && people.some((p) => p && String(p.id) === saved)) return saved;
    return null;
  }
  function setRootId(id, opts){
    if (window.FTLayout?.getMode() === "radial") return;
    const targetId = id ? String(id).trim() : null;
    if (targetId) sessionStorage.setItem(ROOT_KEY, targetId);
    else sessionStorage.removeItem(ROOT_KEY);
    try {
      const sess = getSession();
      if (sess?.id && sess.id !== "share") {
        if (targetId) localStorage.setItem("ft_root_id_v1", targetId);
        else localStorage.removeItem("ft_root_id_v1");
      }
    } catch {}
    if (!opts?.localOnly) {
      const people = getPeople();
      if (Array.isArray(people) && people.length) {
        const next = people.map((p) => {
          if (!p) return p;
          const isH = Boolean(targetId && String(p.id) === targetId);
          return p.isHead === isH ? p : Object.assign({}, p, { isHead: isH });
        });
        setPeople(next);
      }
    }
  }
  function setBranches(list){
    if (window.FTLayout?.getMode() === "radial") return;
    const clean = Array.isArray(list) ? list : [];
    jstore(BRANCHES_KEY, clean);
    window.FT = window.FT || {};
    window.FT.branches = clean;
  }
  function setPeople(arr){
    if (window.FTLayout?.getMode() === "radial") return;
    withFamilyNames(arr);
    // Persist + keep in-memory FT.people in sync (some modules use fallback)
    jstore(PEOPLE_KEY, arr);
    window.FT = window.FT || {};
    window.FT.people = Array.isArray(arr) ? arr : [];
    const head = window.FT.people.find((p) => p && p.isHead === true && p.id != null);
    if (head) sessionStorage.setItem(ROOT_KEY, String(head.id));
    window.FTGenSync?.scheduleSave?.();
  }
  function getPeople(){
    // Mobile focus-mode override: when set, render only this subset (performance for 1000+ people)
    if(Array.isArray(window.__FT_MOBILE_PEOPLE_OVERRIDE)) return window.__FT_MOBILE_PEOPLE_OVERRIDE;

    const saved=jparse(sessionStorage.getItem(PEOPLE_KEY), null);
    if(Array.isArray(saved)){
      // sanitize legacy/demo photo URLs ("///" or embedded default avatar)
      let dirty = false;
      const cleaned = saved.map(p=>{
        if(!p) return p;
        const out = p;
        const raw = String(out.photoUrl || "").trim();
        if(raw === "///" || raw === "//" || raw === "/" ){
          out.photoUrl = "";
          dirty = true;
        }
        // Remove old default/test avatar URL (keep empty so real photos show)
        if(raw.includes("flaticon.com/512/7542/7542296.png")){
          out.photoUrl = "";
          dirty = true;
        }
        // Remove old embedded default avatar (data:image/svg+xml ... radialGradient id='g' ...)
        if(raw.startsWith("data:image/svg+xml") && raw.includes("radialGradient id='g'") && raw.includes("circle cx='64'") ){
          out.photoUrl = "";
          dirty = true;
        }
        return out;
      });
      if(dirty) jstore(PEOPLE_KEY, cleaned);
      return withFamilyNames(cleaned);
    }
    return withFamilyNames(JSON.parse(JSON.stringify(window.FT?.people || [])));
  }
  function getBranches(){
    const saved=jparse(sessionStorage.getItem(BRANCHES_KEY), null);
    return Array.isArray(saved) ? saved : (window.FT?.branches || []);
  }

  window.FTAppState = { getSession, getPeople, setPeople, getBranches, setBranches, getRootId, setRootId };
})();
;
/* === js/core/app.permissions.js === */
(function () {
  function canEdit(sess, person) {
    if (!sess || window.FTLayout?.getMode?.() === "radial") return false;
    if (sess.role === "viewer" || sess.shareMode === "view" || sess.accessRole === "view") return false;
    const allowed = Array.isArray(sess.allowedClans) ? sess.allowedClans : [];
    const scoped = Boolean(sess.scopeClan) && !allowed.includes("*");
    if (!scoped && (sess.role === "admin" || sess.role === "user")) return true;
    if (!person?.clan) return false;
    return allowed.includes("*") || allowed.includes(person.clan);
  }
  window.FTAppPerm = { canEdit };
})();
;
/* === js/ui/panel.ui.js === */
// assets/js/ui/panel.ui.js
// Compact side-by-side Desktop Person Card with full Armenian kinship info,
// auto-calculated generation/age/descendants, clickable family links,
// "+ Որդի", "+ Դուստր", "+ Կին / + Ամուսին", "Խմբագրել", and "⋯ Այլ գործողություններ".
(function () {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const panelEl = () => document.getElementById("panel");
  const t = (k, ...a) => (window.FTI18N?.t ? window.FTI18N.t(k, ...a) : k);

  function unionStatusLabel(st) {
    const map = {
      married: "unionMarried",
      divorced: "unionDivorced",
      widowed: "unionWidowed",
      separated: "unionSeparated",
      partner: "unionPartner",
    };
    return t(map[st] || "unionMarried");
  }

  function placeNearPerson(card, id) {
    if (!card) return;
    const node = id
      ? (document.querySelector(`#tree-group .node[data-person-id="${CSS.escape(String(id))}"] > .person-surface`)
         || document.querySelector(`#tree-group :is(.r-node,.wood-person)[data-person-id="${CSS.escape(String(id))}"]`)
         || document.querySelector(`#tree-group .r-daughter-chip[data-person-id="${CSS.escape(String(id))}"]`))
      : null;
    const r = node?.getBoundingClientRect();
    const edge = 12, gap = 14;
    if (card !== panelEl()) {
      const freeSide = r ? Math.max(r.left, innerWidth - r.right) - edge - gap : 0;
      card.style.maxWidth = freeSide >= 360 ? Math.floor(Math.min(480, freeSide)) + "px" : "";
    }
    const w = card.offsetWidth, h = card.offsetHeight;
    const maxX = innerWidth - edge - w, maxY = innerHeight - edge - h;
    const clamp = (n, max) => Math.max(edge, Math.min(n, max));
    const spotlightDock = card === panelEl() && Boolean(window.FTLayout?.getActiveBranch?.()) && innerWidth >= 900;
    let x = spotlightDock ? maxX - 8 : (innerWidth - w) / 2;
    let y = (innerHeight - h) / 2;
    if (!spotlightDock && r && r.right > 0 && r.bottom > 0 && r.left < innerWidth && r.top < innerHeight) {
      const midX = (r.left + r.right - w) / 2;
      const midY = (r.top + r.bottom - h) / 2;
      if (r.right + gap <= maxX) {
        x = r.right + gap;
        y = midY;
      } else if (r.left - gap - w >= edge) {
        x = r.left - gap - w;
        y = midY;
      } else {
        x = midX;
        y = r.top > innerHeight - r.bottom ? r.top - gap - h : r.bottom + gap;
      }
    }
    x = clamp(x, maxX);
    y = clamp(y, maxY);
    if (card === panelEl()) {
      for (const selector of ["#profile-toggle", "#title-banner"]) {
        const obs = $(selector)?.getBoundingClientRect();
        if (obs && x < obs.right && x + w > obs.left && y < obs.bottom + edge) {
          y = clamp(obs.bottom + edge, maxY);
        }
      }
    }
    card.style.left = Math.round(x) + "px";
    card.style.top = Math.round(y) + "px";
  }

  function isSafePhoto(v) {
    const s = String(v || "").trim();
    return /^data:image\/(?:jpeg|jpg|png|webp|gif);base64,/i.test(s) || /^https?:\/\//i.test(s);
  }

  function isSafeHttp(v) {
    return /^https?:\/\//i.test(String(v || "").trim());
  }

  function addRow(kv, label, content) {
    if (content === null || content === undefined) return;
    if (typeof content === "string" && !content.trim()) return;
    const k = document.createElement("div");
    k.className = "k";
    k.textContent = label;
    const v = document.createElement("div");
    v.className = "v";
    if (typeof content === "string" || typeof content === "number") {
      v.textContent = String(content);
    } else if (Array.isArray(content)) {
      if (!content.length) return;
      for (const el of content) v.appendChild(el);
    } else {
      v.appendChild(content);
    }
    kv.append(k, v);
  }

  function makePersonJumpLink(target, allPeople, suffix) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "kv-link";
    btn.textContent = window.FTKinship.getFullName(target);
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      window.FTApp?.focusPerson?.(target.id);
      open(target, allPeople);
    });
    if (!suffix) return btn;
    const wrap = document.createElement("span");
    wrap.appendChild(btn);
    const meta = document.createElement("span");
    meta.className = "kv-union-meta";
    meta.textContent = suffix;
    wrap.appendChild(meta);
    return wrap;
  }

  function open(person, peopleArg) {
    if (!person) return;
    const K = window.FTKinship;
    const people = Array.isArray(peopleArg) ? peopleArg : (window.FTAppState?.getPeople?.() || []);
    const branches = window.FTAppState?.getBranches?.() || [];
    const savedRoot = window.FTAppState?.getRootId?.() || null;

    const graph = K.buildGraph(people);
    const current = graph.byId.get(String(person.id)) || person;
    window.FTAppSelectedPerson = current;
    window.FT_SELECTED_PERSON = current;

    const patriarch = K.pickPatriarch(graph, savedRoot);
    const isPatriarch = patriarch && String(patriarch.id) === String(current.id);
    const gens = K.computeGenerations(graph, patriarch?.id);
    const genNum = gens.get(String(current.id));
    const { branchOfPerson } = K.computeBranchMap(graph, patriarch?.id, branches);
    const branchInfo = branchOfPerson.get(String(current.id));
    const desc = K.computeDescendantStats(current.id, graph);
    const parents = graph.parentsOf.get(String(current.id)) || {};
    const unions = graph.unionsOf.get(String(current.id)) || [];
    const sex = K.normSex(current);
    const dead = K.isDeceased(current);
    const ageInfo = K.calcAge(current);

    // Header: Photo + Name + Subtitle (Patriarch · Generation · Branch)
    const photoWrap = $("#panel-photo-wrap");
    if (photoWrap) {
      photoWrap.replaceChildren();
      const photoRaw = String(current.photoUrl || current.photo || "").trim();
      if (isSafePhoto(photoRaw)) {
        const img = document.createElement("img");
        img.className = "panel-photo-thumb";
        img.src = photoRaw;
        img.alt = K.getFullName(current);
        photoWrap.appendChild(img);
        photoWrap.hidden = false;
      } else {
        photoWrap.hidden = true;
      }
    }

    $("#panel-name").textContent = K.getFullName(current) || "—";
    const subParts = [];
    if (isPatriarch) subParts.push(t("patriarch"));
    if (genNum) subParts.push(t("generationFmt", genNum));
    if (!isPatriarch && branchInfo?.name) subParts.push(branchInfo.name);
    $("#panel-subtitle").textContent = subParts.join(" · ");

    // Build ONLY non-empty data rows
    const kv = $("#panel-kv");
    kv.replaceChildren();

    const birthDisp = K.formatDateDisplay(current.birthDate, current.birthYear);
    if (birthDisp) addRow(kv, t("birth"), birthDisp);

    if (dead) {
      const deathDisp = K.formatDateDisplay(current.deathDate, current.deathYear);
      addRow(kv, t("death"), deathDisp || t("deceased"));
    }

    if (ageInfo) {
      const approxPrefix = ageInfo.approximate ? "~" : "";
      addRow(kv, ageInfo.isLived ? t("lived") : t("age"), `${approxPrefix}${ageInfo.years} ${t("yearsShort")}`);
    }

    if (current.patronymic) addRow(kv, t("patronymic"), current.patronymic);
    if (current.birthPlace) addRow(kv, t("birthPlace"), current.birthPlace);
    if (current.residence) addRow(kv, t("residence"), current.residence);
    if (current.burialPlace) addRow(kv, t("burialPlace"), current.burialPlace);
    if (current.occupation) addRow(kv, t("occupation"), current.occupation);

    // Parents (strictly separate fatherId, motherId, and ambiguous legacy parentId!)
    if (parents.fatherId && graph.byId.has(parents.fatherId)) {
      addRow(kv, t("father"), makePersonJumpLink(graph.byId.get(parents.fatherId), people));
    }
    if (parents.motherId && graph.byId.has(parents.motherId)) {
      addRow(kv, t("mother"), makePersonJumpLink(graph.byId.get(parents.motherId), people));
    }
    if (parents.legacyParentId && graph.byId.has(parents.legacyParentId)) {
      addRow(kv, t("parentUnspecified"), makePersonJumpLink(graph.byId.get(parents.legacyParentId), people));
    }

    // Spouses (linked cards supporting multiple marriages, or legacy free-text fallback)
    if (unions.length) {
      const spouseEls = [];
      for (const u of unions) {
        const sp = graph.byId.get(String(u.partnerId));
        if (!sp) continue;
        const metaParts = [];
        if (u.status && u.status !== "married") metaParts.push(unionStatusLabel(u.status));
        if (u.startYear) metaParts.push(u.endYear ? `${u.startYear}–${u.endYear}` : `${u.startYear}`);
        const suffix = metaParts.length ? `(${metaParts.join(", ")})` : "";
        spouseEls.push(makePersonJumpLink(sp, people, suffix));
      }
      const spLabel = sex === "M" ? t("wife") : (sex === "F" ? t("husband") : t("spouse"));
      addRow(kv, spLabel, spouseEls);
    } else if (String(current.spouse || "").trim()) {
      const spLabel = sex === "M" ? t("wife") : (sex === "F" ? t("husband") : t("spouse"));
      addRow(kv, spLabel, String(current.spouse).trim());
    }

    // Auto-calculated descendant counts (non-zero rows only, zero double counting!)
    if (desc.sons > 0) addRow(kv, t("sons"), desc.sons);
    if (desc.daughters > 0) addRow(kv, t("daughters"), desc.daughters);
    if (desc.unknownChildren > 0) addRow(kv, t("children"), desc.childrenTotal);
    if (desc.grandchildren > 0) addRow(kv, t("grandchildren"), desc.grandchildren);
    if (desc.greatGrandchildren > 0) addRow(kv, t("greatGrandchildren"), desc.greatGrandchildren);

    if (current.biography) addRow(kv, t("biography"), current.biography);
    if (current.note) addRow(kv, t("note"), current.note);

    // Social links
    const links = Array.isArray(current.socialLinks) ? current.socialLinks.filter((l) => isSafeHttp(l?.url)) : [];
    if (!links.length && isSafeHttp(current.socialUrl)) {
      links.push({ label: "", url: current.socialUrl });
    }
    if (links.length) {
      const els = links.map((l) => {
        const a = document.createElement("a");
        a.className = "kv-link";
        a.href = l.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = l.label || (l.url.length > 34 ? l.url.slice(0, 31) + "…" : l.url);
        return a;
      });
      addRow(kv, t("socialLinks"), els);
    }

    // Documents
    const docs = Array.isArray(current.documents) ? current.documents.filter((d) => d && (d.title || d.url)) : [];
    if (docs.length) {
      const docEls = docs.map((d) => {
        const row = document.createElement("div");
        row.className = "kv-doc-item";
        if (isSafeHttp(d.url)) {
          const a = document.createElement("a");
          a.href = d.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = d.title || d.url;
          row.appendChild(a);
        } else {
          row.textContent = d.title || "";
        }
        return row;
      });
      addRow(kv, t("documents"), docEls);
    }

    if (current.source) addRow(kv, t("source"), current.source);

    // Action buttons matching the selected person
    const sess = window.FTAppState?.getSession?.() || null;
    const can = !!window.FTAppPerm?.canEdit?.(sess, current);
    const btnSon = $("#btn-add-son");
    const btnDaughter = $("#btn-add-daughter");
    const btnSpouse = $("#btn-add-spouse");
    const btnEdit = $("#btn-edit");

    btnSon.textContent = t("addSon");
    btnDaughter.textContent = t("addDaughter");
    btnSpouse.textContent = sex === "M" ? t("addWife") : (sex === "F" ? t("addHusband") : t("addSpouse"));
    btnEdit.textContent = t("edit");
    btnSon.disabled = btnDaughter.disabled = btnSpouse.disabled = btnEdit.disabled = !can;

    // More actions menu (cleanly holds ancestor, father, mother, links, patriarch, protected delete)
    const more = $("#panel-more");
    if (more) more.open = false;
    const btnAnc = $("#btn-add-ancestor");
    const btnFather = $("#btn-add-father");
    const btnMother = $("#btn-add-mother");
    const btnLinks = $("#btn-manage-links");
    const btnSetPat = $("#btn-set-patriarch");
    const btnDel = $("#btn-delete");

    btnAnc.textContent = t("addAncestor");
    btnFather.textContent = t("addFather");
    btnMother.textContent = t("addMother");
    btnLinks.textContent = t("changeLinks");
    btnSetPat.textContent = t("setPatriarch");
    btnDel.textContent = t("delete");

    btnAnc.hidden = !(can && isPatriarch);
    btnFather.hidden = !(can && !parents.fatherId);
    btnMother.hidden = !(can && !parents.motherId);
    btnLinks.hidden = !can;
    btnSetPat.hidden = !(can && !isPatriarch && !current.isSpouseCard);

    // Protect Patriarch from accidental deletion!
    if (isPatriarch) {
      btnDel.disabled = true;
      btnDel.title = t("cannotDeletePatriarch");
      btnDel.hidden = false;
    } else {
      btnDel.disabled = !can;
      btnDel.title = "";
      btnDel.hidden = !can;
    }

    const actions = document.querySelector(".panel-actions");
    if (actions) actions.style.display = can ? "" : "none";
    if (more) more.style.display = can ? "" : "none";

    const bulkBar = $("#panel-bulk-bar");
    if (bulkBar) bulkBar.hidden = true;

    const moveState = K.getSiblingMoveState ? K.getSiblingMoveState(people, current.id) : { canLeft: false, canRight: false };
    const orderRow = $("#panel-order-row");
    const btnLeft = $("#btn-move-left");
    const btnRight = $("#btn-move-right");
    if (btnLeft) {
      btnLeft.textContent = t("moveBranchLeft");
      btnLeft.disabled = !moveState.canLeft;
    }
    if (btnRight) {
      btnRight.textContent = t("moveBranchRight");
      btnRight.disabled = !moveState.canRight;
    }
    if (orderRow) orderRow.hidden = !(can && (moveState.canLeft || moveState.canRight));

    const pnl = panelEl();
    pnl.classList.remove("hidden");
    pnl.__justOpened = true;
    setTimeout(() => { try { pnl.__justOpened = false; } catch {} }, 0);
    pnl.scrollTop = 0;
    placeNearPerson(pnl, current.id);
  }

  function close() {
    $("#panel")?.classList.add("hidden");
  }

  function bubble(p, anchorEl) {
    let b = document.getElementById("node-bubble");
    if (!b) {
      b = document.createElement("div");
      b.id = "node-bubble";
      b.className = "node-bubble hidden";
      document.body.appendChild(b);
      document.addEventListener("click", () => b.classList.add("hidden"));
      b.addEventListener("click", (e) => e.stopPropagation());
    }
    const K = window.FTKinship;
    const people = window.FTAppState?.getPeople?.() || [];
    const graph = K.buildGraph(people);
    const desc = K.computeDescendantStats(p.id, graph);
    const r = anchorEl.getBoundingClientRect();
    const title = document.createElement("div");
    title.className = "ttl";
    title.textContent = K.getFullName(p) || "—";
    b.replaceChildren(title);
    const rows = [];
    if (p.birthYear) rows.push([t("birth"), p.birthYear]);
    if (K.isDeceased(p)) rows.push([t("status"), t("deceased")]);
    if (desc.sons) rows.push([t("sons"), desc.sons]);
    if (desc.daughters) rows.push([t("daughters"), desc.daughters]);
    for (const [lbl, val] of rows) {
      const row = document.createElement("div");
      row.className = "row";
      row.appendChild(document.createElement("span")).textContent = lbl;
      row.appendChild(document.createElement("b")).textContent = String(val);
      b.appendChild(row);
    }
    b.style.left = Math.round(r.right + 12) + "px";
    b.style.top = Math.round(r.top + r.height / 2 - 40) + "px";
    b.classList.remove("hidden");
  }

  let ctxMenuEl = null;

  function closeContextMenu() {
    if (!ctxMenuEl) return;
    ctxMenuEl.hidden = true;
    ctxMenuEl.replaceChildren();
  }

  function ensureContextMenu() {
    if (ctxMenuEl) return ctxMenuEl;
    const menu = document.createElement("div");
    menu.id = "person-ctx-menu";
    menu.className = "person-ctx-menu";
    menu.setAttribute("role", "menu");
    menu.hidden = true;
    menu.addEventListener("click", (e) => e.stopPropagation());
    menu.addEventListener("contextmenu", (e) => e.preventDefault());
    menu.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { e.preventDefault(); closeContextMenu(); return; }
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      const items = [...menu.querySelectorAll("button.ctx-item:not(:disabled)")];
      if (!items.length) return;
      e.preventDefault();
      const idx = items.indexOf(document.activeElement);
      const next = e.key === "ArrowDown"
        ? (idx + 1) % items.length
        : (idx <= 0 ? items.length - 1 : idx - 1);
      items[next]?.focus();
    });
    document.body.appendChild(menu);
    ctxMenuEl = menu;
    return menu;
  }

  function addCtxItem(menu, label, onClick, opts = {}) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ctx-item" + (opts.danger ? " is-danger" : "");
    btn.setAttribute("role", "menuitem");
    const span = document.createElement("span");
    span.textContent = label;
    btn.appendChild(span);
    if (opts.disabled) {
      btn.disabled = true;
      if (opts.title) btn.title = opts.title;
    } else {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeContextMenu();
        onClick?.();
      });
    }
    menu.appendChild(btn);
  }

  function addCtxSep(menu) {
    const sep = document.createElement("div");
    sep.className = "ctx-sep";
    sep.setAttribute("role", "separator");
    menu.appendChild(sep);
  }

  function openContextMenu(personId, clientX, clientY) {
    if (window.FTLayout?.getMode() === "radial") return closeContextMenu();
    const K = window.FTKinship;
    const people = window.FTAppState?.getPeople?.() || [];
    const graph = K.buildGraph(people);
    const current = graph.byId.get(String(personId));
    if (!current) return;

    const savedRoot = window.FTAppState?.getRootId?.() || null;
    const patriarch = K.pickPatriarch(graph, savedRoot);
    const isPatriarch = Boolean(patriarch && String(patriarch.id) === String(current.id));
    const gens = K.computeGenerations(graph, patriarch?.id);
    const genNum = gens.get(String(current.id));
    const parents = graph.parentsOf.get(String(current.id)) || {};
    const sex = K.normSex(current);
    const sess = window.FTAppState?.getSession?.() || null;
    const can = Boolean(window.FTAppPerm?.canEdit?.(sess, current));

    close();
    const menu = ensureContextMenu();
    menu.replaceChildren();

    const hdr = document.createElement("div");
    hdr.className = "ctx-header";
    const nm = document.createElement("div");
    nm.className = "ctx-name";
    nm.textContent = K.getFullName(current) || "—";
    hdr.appendChild(nm);
    const subParts = [];
    if (isPatriarch) subParts.push(t("patriarch"));
    if (genNum) subParts.push(t("generationFmt", genNum));
    if (subParts.length) {
      const sub = document.createElement("div");
      sub.className = "ctx-sub";
      sub.textContent = subParts.join(" · ");
      hdr.appendChild(sub);
    }
    menu.appendChild(hdr);

    addCtxItem(menu, t("openCard"), () => open(current, people));

    if (can) {
      const moveState = K.getSiblingMoveState ? K.getSiblingMoveState(people, current.id) : { canLeft: false, canRight: false };
      addCtxItem(menu, t("edit"), () => window.FTAppModal?.person?.openEdit?.(current));
      addCtxSep(menu);
      addCtxItem(menu, t("addSon"), () => window.FTAppModal?.person?.openAddChild?.(current, "M"));
      addCtxItem(menu, t("addDaughter"), () => window.FTAppModal?.person?.openAddChild?.(current, "F"));
      if (!current.isSpouseCard) {
        addCtxItem(menu, t("addMultipleChildren"), () => window.FTAppModal?.person?.openAddChild?.(current, "", 2));
      }
      addCtxItem(
        menu,
        sex === "M" ? t("addWife") : (sex === "F" ? t("addHusband") : t("addSpouse")),
        () => window.FTAppModal?.person?.openAddSpouse?.(current),
      );
      if (moveState.canLeft || moveState.canRight) {
        addCtxSep(menu);
        addCtxItem(menu, t("moveBranchLeft"), () => movePersonBranch(current.id, -1), { disabled: !moveState.canLeft });
        addCtxItem(menu, t("moveBranchRight"), () => movePersonBranch(current.id, 1), { disabled: !moveState.canRight });
      }
      if (!parents.fatherId) {
        addCtxItem(menu, t("addFather"), () => window.FTAppModal?.person?.openAddParentByRole?.(current, "father"));
      }
      if (!parents.motherId) {
        addCtxItem(menu, t("addMother"), () => window.FTAppModal?.person?.openAddParentByRole?.(current, "mother"));
      }
      addCtxSep(menu);
      addCtxItem(menu, t("changeLinks"), () => window.FTAppModal?.person?.openManageLinks?.(current));
      if (!isPatriarch && !current.isSpouseCard) {
        addCtxItem(menu, t("setPatriarch"), async () => {
          if (!confirm(t("confirmSetPatriarch", K.getFullName(current)))) return;
          window.FTAppState?.setRootId?.(String(current.id));
          const res = window.FTGenSync?.pushNow ? await window.FTGenSync.pushNow() : { ok: true };
          if (!res?.ok) {
            window.FTAppUI?.toast?.show?.(res?.error || t("saveFailed"));
            return;
          }
          window.dispatchEvent(new Event("ft:people"));
          window.FTApp?.redraw?.();
          open(current, window.FTAppState.getPeople());
          window.FTAppUI?.toast?.show?.(t("patriarchUpdated"));
        });
      }
      addCtxSep(menu);
      addCtxItem(menu, t("delete"), () => window.FTAppModal?.person?.askDelete?.(current), {
        danger: true,
        disabled: isPatriarch,
        title: isPatriarch ? t("cannotDeletePatriarch") : "",
      });
    }

    menu.style.left = "0px";
    menu.style.top = "0px";
    menu.hidden = false;
    const mw = menu.offsetWidth || 220;
    const mh = menu.offsetHeight || 220;
    const pad = 10;
    const dock = document.getElementById("tree-layout-bar")?.getBoundingClientRect();
    const bottomLimit = dock?.height ? Math.min(innerHeight - pad, dock.top - 10) : innerHeight - pad;
    const x = Math.max(pad, Math.min(clientX, innerWidth - mw - pad));
    const y = Math.max(pad, Math.min(clientY, bottomLimit - mh));
    menu.style.left = `${Math.round(x)}px`;
    menu.style.top = `${Math.round(y)}px`;
  }

  async function movePersonBranch(personId, dir) {
    const K = window.FTKinship;
    const people = window.FTAppState?.getPeople?.() || [];
    if (!K?.moveSiblingOrder || !people.length) return;
    const target = people.find((p) => p && String(p.id) === String(personId));
    if (!target || !window.FTAppPerm?.canEdit?.(window.FTAppState?.getSession?.() || null, target)) return;

    const res = K.moveSiblingOrder(people, personId, dir);
    if (!res?.ok) return;
    window.FTAppState?.setPeople?.(res.people);
    const saveRes = window.FTGenSync?.pushNow ? await window.FTGenSync.pushNow() : { ok: true };
    if (!saveRes?.ok) {
      window.FTApp?.redraw?.();
      window.FTAppUI?.toast?.show?.(saveRes?.error || t("saveFailed"));
      return;
    }
    window.dispatchEvent(new Event("ft:people"));
    window.FTApp?.redraw?.();
    const fresh = res.people.find((p) => p && String(p.id) === String(personId)) || target;
    open(fresh, res.people);
    window.FTAppUI?.toast?.show?.(t(dir < 0 ? "branchMovedLeft" : "branchMovedRight"));
  }

  function wire() {
    $("#panel-close")?.addEventListener("click", close);
    const pnl = panelEl();
    if (!pnl) return;

    const treeSvg = $("#tree-svg");
    treeSvg?.addEventListener("contextmenu", (e) => {
      const nodeEl = e.target?.closest?.("[data-person-id]");
      if (!nodeEl || !treeSvg.contains(nodeEl)) return;
      const pid = nodeEl.getAttribute("data-person-id");
      if (!pid) return;
      e.preventDefault();
      e.stopPropagation();
      openContextMenu(pid, e.clientX, e.clientY);
    });
    document.addEventListener("click", (e) => {
      if (ctxMenuEl && !ctxMenuEl.hidden && !ctxMenuEl.contains(e.target)) closeContextMenu();
    });
    document.addEventListener("pointerdown", (e) => {
      if (e.button === 0 && ctxMenuEl && !ctxMenuEl.hidden && !ctxMenuEl.contains(e.target)) closeContextMenu();
    });
    document.addEventListener("wheel", closeContextMenu, { passive: true });
    window.addEventListener("resize", closeContextMenu);
    window.addEventListener("blur", closeContextMenu);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeContextMenu();
    });

    const reposition = () => {
      if (!pnl.classList.contains("hidden") && window.FTAppSelectedPerson) {
        placeNearPerson(pnl, window.FTAppSelectedPerson.id);
      }
    };
    window.addEventListener("resize", reposition);
    new ResizeObserver(reposition).observe(pnl);
    const vp = $("#tree-viewport");
    if (vp) new MutationObserver(reposition).observe(vp, { attributes: true, attributeFilter: ["transform"] });
    const grp = $("#tree-group");
    if (grp) new MutationObserver(reposition).observe(grp, { childList: true });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("#editModal:not(.hidden)") && !$("#linksModal:not(.hidden)")) close();
    });
    pnl.addEventListener("click", (e) => e.stopPropagation());
    document.addEventListener("click", (e) => {
      if (pnl.classList.contains("hidden") || pnl.__justOpened) return;
      if (pnl.contains(e.target)) return;
      close();
    });

    const cur = () => window.FTLayout?.getMode() === "radial" ? null : window.FTAppSelectedPerson;
    $("#btn-add-son")?.addEventListener("click", () => cur() && window.FTAppModal?.person?.openAddChild?.(cur(), "M"));
    $("#btn-add-daughter")?.addEventListener("click", () => cur() && window.FTAppModal?.person?.openAddChild?.(cur(), "F"));
    $("#btn-add-spouse")?.addEventListener("click", () => cur() && window.FTAppModal?.person?.openAddSpouse?.(cur()));
    $("#btn-edit")?.addEventListener("click", () => cur() && window.FTAppModal?.person?.openEdit?.(cur()));
    $("#panel-bulk-bar")?.querySelectorAll("[data-bulk-n]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = cur();
        if (!p) return;
        const n = Math.max(2, Math.min(20, Number(btn.dataset.bulkN) || 2));
        const inp = $("#panel-bulk-count");
        if (inp) inp.value = String(n);
        window.FTAppModal?.person?.openAddChild?.(p, "", n);
      });
    });
    $("#btn-add-bulk")?.addEventListener("click", () => {
      const p = cur();
      if (!p) return;
      const n = Math.max(2, Math.min(20, Number($("#panel-bulk-count")?.value) || 2));
      window.FTAppModal?.person?.openAddChild?.(p, "", n);
    });
    $("#btn-move-left")?.addEventListener("click", () => cur() && movePersonBranch(cur().id, -1));
    $("#btn-move-right")?.addEventListener("click", () => cur() && movePersonBranch(cur().id, 1));

    $("#btn-add-ancestor")?.addEventListener("click", () => cur() && window.FTAppModal?.person?.openAddAncestor?.(cur()));
    $("#btn-add-father")?.addEventListener("click", () => cur() && window.FTAppModal?.person?.openAddParentByRole?.(cur(), "father"));
    $("#btn-add-mother")?.addEventListener("click", () => cur() && window.FTAppModal?.person?.openAddParentByRole?.(cur(), "mother"));
    $("#btn-manage-links")?.addEventListener("click", () => cur() && window.FTAppModal?.person?.openManageLinks?.(cur()));
    $("#btn-set-patriarch")?.addEventListener("click", async () => {
      const p = cur();
      if (!p) return;
      if (!confirm(t("confirmSetPatriarch", window.FTKinship.getFullName(p)))) return;
      window.FTAppState?.setRootId?.(String(p.id));
      const res = window.FTGenSync?.pushNow ? await window.FTGenSync.pushNow() : { ok: true };
      if (!res?.ok) {
        window.FTAppUI?.toast?.show?.(res?.error || t("saveFailed"));
        return;
      }
      window.dispatchEvent(new Event("ft:people"));
      window.FTApp?.redraw?.();
      open(p, window.FTAppState.getPeople());
      window.FTAppUI?.toast?.show?.(t("patriarchUpdated"));
    });
    $("#btn-delete")?.addEventListener("click", () => cur() && window.FTAppModal?.person?.askDelete?.(cur()));
  }

  if (document.readyState !== "loading") wire();
  else document.addEventListener("DOMContentLoaded", wire, { once: true });

  window.FTAppUI = window.FTAppUI || {};
  window.FTAppUI.panel = { open, close, bubble, placeNearPerson, openContextMenu, closeContextMenu };
  window.FT_refreshPanelLinks = () => {};
})();
;
/* === js/ui/legend.ui.js === */
// assets/js/ui/legend.ui.js
// Left-side family branches legend.
// Filter the visible founders only. Counts include everyone in the branch.
(function () {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const LS = { showLegend: "ft_ui_showLegend", collapsed: "ft_desktop_legend_collapsed" };

  function readBool(key, def) {
    const v = localStorage.getItem(key);
    if (v === null) return def;
    return v === "1";
  }

  function applyLegendVis() {
    const el = document.getElementById("legend");
    if (!el) return;
    const list = $("#legend-list");
    const expanded = !readBool(LS.collapsed, false);
    el.style.display = readBool(LS.showLegend, true) && list.childElementCount ? "" : "none";
    list.hidden = !expanded;
    $("#legend-toggle").setAttribute("aria-expanded", String(expanded));
  }

  $("#legend-toggle").addEventListener("click", () => {
    localStorage.setItem(LS.collapsed, $("#legend-list").hidden ? "0" : "1");
    applyLegendVis();
    window.FTApp?.pz?.layout();
  });

  function rebuild(peopleArg) {
    const list = $("#legend-list");
    if (!list) return;
    const K = window.FTKinship;
    const people = Array.isArray(peopleArg) ? peopleArg : (window.FTAppState?.getPeople?.() || []);
    const branches = window.FTAppState?.getBranches?.() || [];
    const savedRoot = window.FTAppState?.getRootId?.() || null;

    list.replaceChildren();
    if (!K) {
      applyLegendVis();
      return;
    }

    const activeBranch = window.FTLayout?.getActiveBranch?.() || null;
    const viewOnlyKey = window.FTLayout?.getViewOnlyBranch?.() || null;
    const t = (k, ...a) => (window.FTI18N?.t ? window.FTI18N.t(k, ...a) : k);
    const stats = K.computeTreeStats(people, branches, savedRoot);
    for (const b of stats.branches) {
      if (K.normSex(stats.graph.byId.get(b.founderId)) !== "M") continue;
      const isActive = activeBranch && String(activeBranch) === String(b.founderId);
      const isFiltered = viewOnlyKey && (viewOnlyKey === b.key || viewOnlyKey === String(b.founderId));
      const row = document.createElement("div");
      row.className = "legend-item" + (isActive ? " is-active" : "") + (isFiltered ? " is-filtered" : "");
      row.setAttribute("role", "button");
      row.setAttribute("tabindex", "0");
      row.setAttribute("aria-pressed", String(Boolean(isActive || isFiltered)));
      row.title = `${b.name}: ${b.total} (${b.male} ${t("maleShort")} / ${b.female} ${t("femaleShort")})`;

      const left = document.createElement("div");
      left.className = "legend-left";
      const dot = document.createElement("span");
      dot.className = "dot";
      dot.style.backgroundColor = b.color;
      const nm = document.createElement("span");
      nm.className = "clan-name";
      nm.textContent = b.name;
      left.append(dot, nm);

      const right = document.createElement("div");
      right.className = "legend-right";
      const cnt = document.createElement("strong");
      cnt.textContent = `${b.alive}/${b.total}`;
      const mf = document.createElement("span");
      mf.className = "legend-sub-mf";
      mf.textContent = `${b.male}${t("maleShort")}·${b.female}${t("femaleShort")}`;
      right.append(cnt, mf);

      const filterBtn = document.createElement("button");
      filterBtn.type = "button";
      filterBtn.className = "legend-filter-btn";
      filterBtn.title = t("legendFilterTip");
      filterBtn.setAttribute("aria-label", `${t("legendFilterTip")}՝ ${b.name}`);
      filterBtn.setAttribute("aria-pressed", String(Boolean(isFiltered)));
      filterBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
      filterBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (isFiltered) window.FTLayout?.clearViewOnlyBranch?.();
        else window.FTLayout?.setViewOnlyBranch?.(b.key);
      });

      row.append(left, right, filterBtn);
      if (b.founderId && stats.graph.byId.has(b.founderId)) {
        const activate = () => {
          if (window.FTLayout?.getActiveBranch?.() !== b.founderId) {
            window.FTLayout?.expandBranchPath?.(b.founderId);
          }
          const next = window.FTLayout?.highlightBranch?.(b.founderId);
          if (next) {
            const target = stats.graph.byId.get(b.founderId);
            if (window.FTLayout?.getMode?.() !== "fan") {
              window.FTApp?.pz?.showBranch?.(b.founderId, true);
            }
            window.FTAppUI?.panel?.open?.(target, people);
          } else {
            window.FTApp?.pz?.reset?.();
          }
        };
        row.addEventListener("click", activate);
        row.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(); }
        });
      }
      list.appendChild(row);
    }

    applyLegendVis();
  }

  window.FTAppUI = window.FTAppUI || {};
  window.FTAppUI.legend = { rebuild };
  window.FTUI = window.FTUI || {};
  window.FTUI.setShowLegend = (on) => {
    localStorage.setItem(LS.showLegend, on ? "1" : "0");
    if (on) localStorage.removeItem(LS.collapsed);
    applyLegendVis();
    window.FTApp?.pz?.layout();
  };
  window.FTUI.getShowLegend = () => readBool(LS.showLegend, true);
})();
;
/* === js/modals/person.modal.js === */
// assets/js/modals/person.modal.js
// Desktop Person Add/Edit Modal & Relationship Manager Modal.
// Fixes:
// 1. Minimal-diff editing: preserves untouched fields, partial dates (YYYY / YYYY-MM / YYYY-MM-DD),
//    document IDs/docTypes/notes, social links, sources, and custom metadata.
// 2. Delete safety: never mutates unrelated people or wipes legacy free-text spouse strings;
//    prunes only now-empty auto-created branches.
// 3. Add children from the selected person. Other links remain editable in Relationships.
// 4. Unique immutable branch IDs (`branch-<personId>`): never merges same-name children,
//    never overwrites manually named branches.
// 5. Unified strict date validation (calendar validity, leap years, partial dates, no future/paradoxical dates).
// 6. Async photo upload guarded by unique request session ID; disables Save while processing.
// 7. Reliable save: awaits server confirmation (`FTGenSync.pushNow()`) BEFORE showing success toast!
(function () {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const t = (k, ...a) => (window.FTI18N?.t ? window.FTI18N.t(k, ...a) : k);
  const K = () => window.FTKinship;

  function toast(m) {
    const fn = window.FTAppUI?.toast?.show;
    if (typeof fn === "function") { fn(m); return; }
    alert(String(m ?? ""));
  }

  function getPeople() { return window.FTAppState?.getPeople?.() || []; }
  function setPeople(arr) { window.FTAppState?.setPeople?.(arr); }
  function getBranches() { return window.FTAppState?.getBranches?.() || []; }
  function setBranches(list) {
    if (window.FTAppState?.setBranches) window.FTAppState.setBranches(list);
    else {
      window.FT = window.FT || {};
      window.FT.branches = list;
      try { sessionStorage.setItem("ft_branches_v1", JSON.stringify(list)); } catch {}
    }
  }
  function getRootId() { return window.FTAppState?.getRootId?.() || null; }
  function setRootId(id, opts) { window.FTAppState?.setRootId?.(id, opts); }
  function getSession() { return window.FTAppState?.getSession?.() || null; }
  function canEdit(person) { return !!window.FTAppPerm?.canEdit?.(getSession(), person); }
  function redraw() { window.FTApp?.redraw?.(); }

  // Async modal session counter to prevent slow photo uploads from leaking into another person
  let editSessionId = 0;
  let photoBusyCount = 0;
  let isSaving = false;

  function syncSaveButtonState() {
    const btn = $("#m-save");
    if (!btn) return;
    btn.disabled = photoBusyCount > 0 || isSaving;
  }

  function setPhotoStatus(text, isError) {
    const el = $("#m-photo-status");
    if (!el) return;
    el.textContent = text || "";
    el.dataset.error = isError ? "1" : "";
    el.hidden = !text;
  }

  function nextId(people) {
    let max = 0;
    const used = new Set();
    for (const p of people) {
      const id = String(p?.id || "");
      used.add(id);
      const m = id.match(/^M-(\d+)$/);
      if (m) max = Math.max(max, parseInt(m[1], 10));
    }
    let seq = max + 1;
    while (used.has("M-" + String(seq).padStart(4, "0"))) seq++;
    return "M-" + String(seq).padStart(4, "0");
  }

  function setPhotoPreview(url) {
    const prev = $("#m-photo-preview");
    const clr = $("#m-photo-clear");
    const u = String(url || "").trim();
    const valid = /^data:image\/(?:jpeg|jpg|png|webp|gif);base64,/i.test(u) || /^https?:\/\//i.test(u);
    if (prev) {
      prev.src = valid ? u : "";
      prev.style.display = valid ? "block" : "none";
    }
    if (clr) clr.style.display = valid ? "" : "none";
  }

  function compressPhotoFile(file) {
    return new Promise((resolve, reject) => {
      if (!file || !/^image\/(jpeg|jpg|png|webp|gif)$/i.test(file.type || "")) {
        return reject(new Error("Ընտրեք միայն JPEG, PNG, WebP կամ GIF նկար։"));
      }
      if (file.size > 10 * 1024 * 1024) {
        return reject(new Error("Նկարը չափազանց մեծ է (առավ. 10MB)։"));
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Չհաջողվեց կարդալ նկարը։"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Անվավեր նկարի ֆայլ։"));
        img.onload = () => {
          const MAX = 240;
          const scale = Math.min(1, MAX / Math.max(img.width || 1, img.height || 1));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        img.src = String(reader.result || "");
      };
      reader.readAsDataURL(file);
    });
  }
  window.FTCompressPhoto = compressPhotoFile;

  function appendSocialRow(label = "", url = "") {
    const list = $("#m-social-list");
    if (!list) return;
    const row = document.createElement("div");
    row.className = "dyn-row";
    const inpLbl = document.createElement("input");
    inpLbl.type = "text";
    inpLbl.placeholder = "Անուն (օր. Facebook)";
    inpLbl.value = label;
    inpLbl.className = "soc-lbl";
    const inpUrl = document.createElement("input");
    inpUrl.type = "url";
    inpUrl.placeholder = "https://...";
    inpUrl.value = url;
    inpUrl.className = "soc-url";
    const del = document.createElement("button");
    del.type = "button";
    del.textContent = "×";
    del.addEventListener("click", () => row.remove());
    row.append(inpLbl, inpUrl, del);
    list.appendChild(row);
  }

  function appendDocRow(doc) {
    const list = $("#m-doc-list");
    if (!list) return;
    const item = typeof doc === "object" && doc ? doc : { title: String(doc || "") };
    const row = document.createElement("div");
    row.className = "dyn-row";
    row.dataset.docId = item.id || ("DOC-" + Math.random().toString(36).slice(2, 7).toUpperCase());
    row.dataset.docType = String(item.docType || "");
    row.dataset.docNote = String(item.note || "");

    const inpTitle = document.createElement("input");
    inpTitle.type = "text";
    inpTitle.placeholder = t("docTitlePlaceholder");
    inpTitle.value = String(item.title || "");
    inpTitle.className = "doc-title";
    const inpUrl = document.createElement("input");
    inpUrl.type = "url";
    inpUrl.placeholder = t("docUrlPlaceholder");
    inpUrl.value = String(item.url || "");
    inpUrl.className = "doc-url";
    const del = document.createElement("button");
    del.type = "button";
    del.textContent = "×";
    del.addEventListener("click", () => row.remove());
    row.append(inpTitle, inpUrl, del);
    list.appendChild(row);
  }

  function placeEditor() {
    const m = $("#editModal");
    if (!m || m.classList.contains("hidden")) return;
    window.FTAppUI.panel.placeNearPerson(m.querySelector(".modal-card"), m.dataset.anchor);
  }

  let currentBulkContext = null;

  function setSingleModeUi(count) {
    const isBulk = count > 1;
    const single = $("#m-single-fields");
    const bulkWrap = $("#m-bulk-children");
    const saveBtn = $("#m-save");
    if (single) single.hidden = isBulk;
    if (bulkWrap) bulkWrap.hidden = !isBulk;
    if (saveBtn) saveBtn.textContent = isBulk ? t("bulkSaveBtn", count) : t("save");
    document.querySelectorAll("#m-count-wrap .bulk-pill").forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.bulkCount) === count);
    });
    const inp = $("#m-child-count");
    if (inp && Number(inp.value) !== count) inp.value = String(count);
  }

  function snapshotBulkRows() {
    return [...document.querySelectorAll("#m-bulk-children .bulk-child-card")].map((card) => ({
      firstName: card.querySelector(".bc-first")?.value || "",
      lastName: card.querySelector(".bc-last")?.value || "",
      sex: card.querySelector(".bc-sex")?.value || "",
      birthYear: card.querySelector(".bc-birth")?.value || "",
    }));
  }

  function renderBulkRows(nextCount, seedRows) {
    const count = Math.max(1, Math.min(20, Math.round(Number(nextCount) || 1)));
    const wrap = $("#m-bulk-children");
    if (!wrap || !currentBulkContext) {
      setSingleModeUi(1);
      return;
    }

    const prevRows = Array.isArray(seedRows) ? seedRows : snapshotBulkRows();
    if (count === 1) {
      if (prevRows.length && $("#m-first-name") && !$("#m-first-name").value) {
        $("#m-first-name").value = prevRows[0].firstName || "";
        if (prevRows[0].lastName) $("#m-last-name").value = prevRows[0].lastName;
        if (prevRows[0].sex) $("#m-sex").value = prevRows[0].sex;
        if (prevRows[0].birthYear) applyPickedDate("birth", prevRows[0].birthYear);
      }
      wrap.replaceChildren();
      setSingleModeUi(1);
      placeEditor();
      return;
    }

    const firstSeed = !prevRows.length && $("#m-single-fields") && !$("#m-single-fields").hidden
      ? [{
          firstName: $("#m-first-name")?.value || "",
          lastName: $("#m-last-name")?.value || currentBulkContext.defLastName || "",
          sex: $("#m-sex")?.value || currentBulkContext.presetSex || "",
          birthYear: $("#m-birth")?.value || "",
        }]
      : prevRows;

    wrap.replaceChildren();
    for (let i = 0; i < count; i += 1) {
      const seed = firstSeed[i] || {};
      const card = document.createElement("div");
      card.className = "bulk-child-card";

      const head = document.createElement("div");
      head.className = "bulk-child-head";
      const lbl = document.createElement("span");
      lbl.textContent = t("bulkChildHeading", i + 1);
      const rmBtn = document.createElement("button");
      rmBtn.type = "button";
      rmBtn.className = "bulk-child-del";
      rmBtn.textContent = "×";
      rmBtn.hidden = count <= 2;
      rmBtn.addEventListener("click", () => {
        const rows = snapshotBulkRows();
        rows.splice(i, 1);
        renderBulkRows(rows.length, rows);
      });
      head.append(lbl, rmBtn);

      const grid = document.createElement("div");
      grid.className = "bulk-child-grid";

      const makeField = (titleText, inputEl) => {
        const l = document.createElement("label");
        const sp = document.createElement("span");
        sp.textContent = titleText;
        l.append(sp, inputEl);
        return l;
      };

      const inpFn = document.createElement("input");
      inpFn.type = "text";
      inpFn.maxLength = 80;
      inpFn.autocomplete = "off";
      inpFn.className = "bc-first";
      inpFn.placeholder = t("firstName");
      inpFn.value = seed.firstName || "";

      const inpLn = document.createElement("input");
      inpLn.type = "text";
      inpLn.maxLength = 80;
      inpLn.autocomplete = "off";
      inpLn.className = "bc-last";
      inpLn.placeholder = t("lastName");
      inpLn.value = seed.lastName !== undefined && seed.lastName !== "" ? seed.lastName : (currentBulkContext.defLastName || "");

      const selSex = document.createElement("select");
      selSex.className = "bc-sex";
      for (const [val, txt] of [["", t("sexUnknown")], ["M", t("male")], ["F", t("female")]]) {
        const o = document.createElement("option");
        o.value = val;
        o.textContent = txt;
        selSex.appendChild(o);
      }
      selSex.value = seed.sex !== undefined ? seed.sex : (currentBulkContext.presetSex || "");

      const inpBy = document.createElement("input");
      inpBy.type = "date";
      inpBy.max = todayIso();
      inpBy.className = "bc-birth";
      inpBy.value = isIsoDate(seed.birthYear) ? seed.birthYear : "";

      grid.append(
        makeField(t("firstName") + " *", inpFn),
        makeField(t("lastName"), inpLn),
        makeField(t("sex"), selSex),
        makeField(t("birthYear"), inpBy),
      );
      card.append(head, grid);
      wrap.appendChild(card);
    }

    if (count < 20) {
      const addMore = document.createElement("button");
      addMore.type = "button";
      addMore.className = "mini-link-btn";
      addMore.textContent = "+ " + t("childCountLabel");
      addMore.addEventListener("click", () => renderBulkRows(count + 1));
      wrap.appendChild(addMore);
    }

    setSingleModeUi(count);
    placeEditor();
    const firstEmpty = wrap.querySelector(".bc-first:not([value]), .bc-first");
    if (firstEmpty && !firstEmpty.value) firstEmpty.focus({ preventScroll: true });
  }

  function openModal(on, anchorPerson, contextText) {
    editSessionId += 1;
    photoBusyCount = 0;
    isSaving = false;
    setPhotoStatus("");
    syncSaveButtonState();

    const m = $("#editModal");
    if (!m) return;
    if (on) {
      window.FTAppUI?.panel?.close?.();
      $("#m-more").open = false;
      m.dataset.anchor = anchorPerson?.id || "";
      $("#m-context").textContent = contextText || "";
    } else {
      currentBulkContext = null;
      const cw = $("#m-count-wrap");
      if (cw) cw.hidden = true;
      $("#m-bulk-children")?.replaceChildren();
      setSingleModeUi(1);
      const pf = $("#m-photo-file");
      if (pf) pf.value = "";
    }
    m.classList.toggle("hidden", !on);
    if (on) {
      m.querySelector(".grid").scrollTop = 0;
      placeEditor();
      if ($("#m-single-fields") && !$("#m-single-fields").hidden) {
        $("#m-first-name").focus({ preventScroll: true });
      } else {
        $("#m-bulk-children .bc-first")?.focus?.({ preventScroll: true });
      }
    }
  }

  function todayIso() {
    const now = new Date();
    const y = String(now.getFullYear()).padStart(4, "0");
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function isIsoDate(val) {
    return /^\d{4}-\d{2}-\d{2}$/.test(String(val || "").trim());
  }

  const dateState = {
    birth: { origYear: null, origDate: "", touched: false, cleared: false },
    death: { origYear: null, origDate: "", touched: false, cleared: false },
  };

  function dateInputsFor(kind) {
    return kind === "death"
      ? ["#m-death", "#m-deceased-death", "#m-death-date"]
      : ["#m-birth", "#m-deceased-birth", "#m-birth-date"];
  }

  function hintElsFor(kind) {
    return kind === "death"
      ? ["#m-death-hint", "#m-deceased-death-hint"]
      : ["#m-birth-hint", "#m-deceased-birth-hint"];
  }

  function syncDateMax() {
    const max = todayIso();
    for (const sel of ["#m-birth", "#m-deceased-birth", "#m-birth-date", "#m-death", "#m-deceased-death", "#m-death-date", "#m-union-year", "#lnk-new-year"]) {
      const el = $(sel);
      if (el) el.max = max;
    }
  }

  function updateDateHints(kind) {
    const st = dateState[kind];
    const showLegacy = !st.touched && !isIsoDate(st.origDate) && (Boolean(st.origDate) || st.origYear !== null);
    const label = showLegacy ? `Նախկին՝ ${st.origDate || st.origYear}` : "";
    for (const sel of hintElsFor(kind)) {
      const el = $(sel);
      if (!el) continue;
      el.textContent = label;
      el.hidden = !showLegacy;
    }
  }

  function setDateGroupValue(kind, val) {
    const v = isIsoDate(val) ? String(val).trim() : "";
    for (const sel of dateInputsFor(kind)) {
      const el = $(sel);
      if (el) el.value = v;
    }
  }

  function resolveDateField(kind) {
    const st = dateState[kind];
    if (!st.touched) {
      return { year: st.origYear, date: st.origDate };
    }
    const raw = String($(dateInputsFor(kind)[0])?.value || "").trim();
    if (st.cleared || !raw) {
      return { year: null, date: "" };
    }
    if (isIsoDate(raw)) {
      return { year: Number(raw.slice(0, 4)), date: raw };
    }
    return { year: K().parseYear(raw), date: raw };
  }

  function fillForm(p, defaults = {}) {
    syncDateMax();
    const parts = p
      ? K().splitLegacyName(p)
      : { firstName: "", lastName: defaults.lastName || "", patronymic: defaults.patronymic || "" };
    $("#m-first-name").value = parts.firstName || "";
    $("#m-last-name").value = parts.lastName || "";
    $("#m-patronymic").value = parts.patronymic || "";

    const rawBDate = String(p?.birthDate || "").trim();
    const rawBYear = p?.birthYear ?? null;
    dateState.birth = { origYear: rawBYear, origDate: rawBDate, touched: false, cleared: false };
    setDateGroupValue("birth", isIsoDate(rawBDate) ? rawBDate : "");
    updateDateHints("birth");

    const rawDDate = String(p?.deathDate || "").trim();
    const rawDYear = p?.deathYear ?? null;
    dateState.death = { origYear: rawDYear, origDate: rawDDate, touched: false, cleared: false };
    setDateGroupValue("death", isIsoDate(rawDDate) ? rawDDate : "");
    updateDateHints("death");

    $("#m-birth-place").value = p?.birthPlace || "";
    $("#m-residence").value = p?.residence || "";
    const dead = p ? K().isDeceased(p) : false;
    setDeceasedUi(dead);
    $("#m-burial-place").value = p?.burialPlace || "";
    $("#m-occupation").value = p?.occupation || "";
    $("#m-biography").value = p?.biography || "";
    $("#m-source").value = p?.source || "";
    $("#m-note").value = p?.note || "";
    const sx = p ? K().normSex(p) : (defaults.sex || "");
    $("#m-sex").value = (sx === "M" || sx === "F") ? sx : "";
    $("#m-photo").value = p?.photoUrl || "";
    if ($("#m-photo-file")) $("#m-photo-file").value = "";
    setPhotoPreview(p?.photoUrl || "");
    $("#m-branch").value = "";

    $("#m-social-list").replaceChildren();
    const sLinks = Array.isArray(p?.socialLinks) ? p.socialLinks : [];
    if (sLinks.length) sLinks.forEach((l) => appendSocialRow(l.label || "", l.url || ""));
    else if (p?.socialUrl) appendSocialRow("", p.socialUrl);

    $("#m-doc-list").replaceChildren();
    const docs = Array.isArray(p?.documents) ? p.documents : [];
    docs.forEach((d) => appendDocRow(d));

    $("#m-union-fields").style.display = defaults.showUnion ? "" : "none";
    $("#m-union-status").value = "married";
    $("#m-union-year").value = "";
  }

  function setDeceasedUi(isDead) {
    const dead = Boolean(isDead);
    const chk = $("#m-deceased-check");
    const hid = $("#m-deceased");
    const box = $("#m-deceased-box");
    const pill = $("#m-life-pill");
    if (chk) chk.checked = dead;
    if (hid) hid.value = String(dead);
    if (box) box.hidden = !dead;
    if (pill) {
      pill.textContent = t(dead ? "deceased" : "alive");
      pill.classList.toggle("is-deceased", dead);
    }
  }

  function applyPickedDate(kind, rawValue) {
    const val = String(rawValue || "").trim();
    dateState[kind].touched = true;
    dateState[kind].cleared = !val;
    setDateGroupValue(kind, val);
    updateDateHints(kind);
    if (kind === "death" && val) {
      setDeceasedUi(true);
    }
  }

  function readForm() {
    const firstName = $("#m-first-name").value.trim();
    const lastName = $("#m-last-name").value.trim();
    const patronymic = $("#m-patronymic").value.trim();
    const bRes = resolveDateField("birth");
    const dRes = resolveDateField("death");
    const birthDate = bRes.date;
    const deathDate = dRes.date;
    const birthYear = bRes.year;
    const deathYear = dRes.year;
    const birthYearStr = birthYear !== null && birthYear !== undefined && String(birthYear) !== "" ? String(birthYear) : "";
    const deathYearStr = deathYear !== null && deathYear !== undefined && String(deathYear) !== "" ? String(deathYear) : "";

    const decSel = $("#m-deceased-check") ? $("#m-deceased-check").checked : $("#m-deceased").value === "true";
    const deceased = decSel || deathYear !== null || Boolean(deathDate);
    const sexRaw = $("#m-sex").value.trim();
    const sex = (sexRaw === "M" || sexRaw === "F") ? sexRaw : "";

    const socialLinks = [...document.querySelectorAll("#m-social-list .dyn-row")]
      .map((row) => ({
        label: row.querySelector(".soc-lbl").value.trim(),
        url: row.querySelector(".soc-url").value.trim(),
      }))
      .filter((x) => /^https?:\/\//i.test(x.url));

    const documents = [...document.querySelectorAll("#m-doc-list .dyn-row")]
      .map((row) => ({
        id: row.dataset.docId,
        title: row.querySelector(".doc-title").value.trim(),
        url: row.querySelector(".doc-url").value.trim(),
        docType: row.dataset.docType || "",
        note: row.dataset.docNote || "",
      }))
      .filter((x) => x.title || x.url || x.note);

    return {
      firstName,
      lastName,
      patronymic,
      name: K().composeName(firstName, lastName),
      birthYearRaw: birthYearStr,
      deathYearRaw: deathYearStr,
      birthYear,
      birthDate,
      birthPlace: $("#m-birth-place").value.trim(),
      residence: $("#m-residence").value.trim(),
      deathYear,
      deathDate,
      deceased,
      status: deceased ? "deceased" : "alive",
      burialPlace: $("#m-burial-place").value.trim(),
      occupation: $("#m-occupation").value.trim(),
      biography: $("#m-biography").value.trim(),
      source: $("#m-source").value.trim(),
      note: $("#m-note").value.trim(),
      sex,
      gender: sex ? sex.toLowerCase() : "",
      photoUrl: $("#m-photo").value.trim(),
      socialUrl: socialLinks[0]?.url || "",
      socialLinks,
      documents,
      clanName: $("#m-branch").value.trim(),
      unionMeta: {
        status: $("#m-union-status").value || "married",
        startYear: K().parseYear($("#m-union-year").value),
      },
    };
  }

  function validateRawYearInputs(d) {
    if (d.birthYearRaw !== "" && (!/^\d+$/.test(d.birthYearRaw) || Number(d.birthYearRaw) < 0 || Number(d.birthYearRaw) > 2200)) {
      return { ok: false, error: `Անվավեր ծննդյան տարեթիվ (${d.birthYearRaw})` };
    }
    if (d.deathYearRaw !== "" && (!/^\d+$/.test(d.deathYearRaw) || Number(d.deathYearRaw) < 0 || Number(d.deathYearRaw) > 2200)) {
      return { ok: false, error: `Անվավեր մահվան տարեթիվ (${d.deathYearRaw})` };
    }
    return K().validatePersonDates({
      birthYear: d.birthYearRaw !== "" ? Number(d.birthYearRaw) : null,
      birthDate: d.birthDate,
      deathYear: d.deathYearRaw !== "" ? Number(d.deathYearRaw) : null,
      deathDate: d.deathDate,
    });
  }

  // Unique immutable branch ID keyed by person ID (never collides for same-name children!)
  function ensureBranchForChild(childId, childName, explicitBranchName) {
    const branches = getBranches().slice();
    const slug = `branch-${childId}`;
    if (!branches.some((b) => b && b.clan === slug)) {
      const palette = K().BRANCH_PALETTE;
      const usedColors = new Set(branches.map((b) => b?.color));
      const freeColor = palette.find((c) => !usedColors.has(c)) || palette[branches.length % palette.length];
      const hasCustom = Boolean(explicitBranchName && explicitBranchName.trim());
      branches.push({
        clan: slug,
        name: hasCustom ? explicitBranchName.trim() : childName,
        color: freeColor,
        founderId: String(childId),
        customName: hasCustom,
        autoCreated: true,
      });
      setBranches(branches);
    }
    return slug;
  }

  // Remove ONLY auto-created (or founder-owned) branches that no longer have any members
  function pruneUnusedAutoBranches(remainingPeople) {
    const cur = getBranches();
    if (!cur.length) return;
    const usedClans = new Set(remainingPeople.map((p) => p?.clan).filter(Boolean).map(String));
    const next = cur.filter((b) => {
      if (!b || !b.clan) return false;
      if (usedClans.has(String(b.clan))) return true;
      // Keep non-auto legacy manually defined branches unless explicitly empty auto branch
      return b.autoCreated === true || (b.founderId && !remainingPeople.some((p) => String(p.id) === String(b.founderId)))
        ? false
        : true;
    });
    if (next.length !== cur.length) setBranches(next);
  }

  async function persistAndNotify(prevPeople, prevBranches, nextPeople, selectedId, message, opts) {
    if (window.FTLayout?.getMode() === "radial") return;
    isSaving = true;
    syncSaveButtonState();
    setPeople(nextPeople);
    let result = { ok: true };
    if (window.FTGenSync?.pushNow) {
      result = await window.FTGenSync.pushNow();
    }
    isSaving = false;
    syncSaveButtonState();

    if (!result?.ok) {
      // Do NOT show "Saved"! Keep changes in sessionStorage so user can retry without losing data.
      if (!opts?.keepModalOpen) {
        redraw();
      }
      toast(result?.error || t("saveFailed"));
      return false;
    }

    window.dispatchEvent(new Event("ft:people"));
    openModal(false);
    redraw();
    if (selectedId) {
      const fresh = nextPeople.find((x) => String(x.id) === String(selectedId));
      if (fresh) window.FTAppUI?.panel?.open?.(fresh, nextPeople);
    }
    toast(message);
    return true;
  }

  // + Որդի (presetSex="M") / + Դուստր (presetSex="F") / + Մի քանի երեխա (initialCount > 1)
  function openAddChild(parent, presetSex = "", initialCount = 1) {
    if (!getSession()) return toast("Մուտք գործեք խմբագրելու համար");
    if (!parent || !canEdit(parent)) return toast("Թույլտվություն չկա");

    const people = getPeople();
    const graph = K().buildGraph(people);
    const patriarch = K().pickPatriarch(graph, getRootId());
    const isDirectChildOfPatriarch = patriarch && String(parent.id) === String(patriarch.id);
    const parentSex = K().normSex(parent);
    const pParts = K().splitLegacyName(parent);
    const parentBranch = parent.clan ? getBranches().find((b) => b && b.clan === parent.clan) : null;
    const defLastName = pParts.lastName || parentBranch?.surname || "";
    const automatic = parentSex === "M" ? K().patronymicFromFather(parent) : "";

    const safeCount = Math.max(1, Math.min(20, Math.round(Number(initialCount) || 1)));
    const titleKey = safeCount > 1
      ? "addMultipleChildren"
      : (presetSex === "M" ? "modalAddSon" : (presetSex === "F" ? "modalAddDaughter" : "quickAdd"));
    $("#m-title").textContent = t(titleKey).replace(/^\+\s*/, "");
    $("#m-branch-wrap").style.display = isDirectChildOfPatriarch ? "" : "none";

    fillForm(null, { sex: presetSex, lastName: defLastName, patronymic: automatic });
    currentBulkContext = {
      parent,
      parentSex,
      presetSex,
      defLastName,
      automatic,
      isDirectChildOfPatriarch,
    };
    const countWrap = $("#m-count-wrap");
    if (countWrap) countWrap.hidden = false;

    const ctxLabel = parentSex === "M" ? t("father") : (parentSex === "F" ? t("mother") : t("parentUnspecified"));
    openModal(true, parent, `${ctxLabel}՝ ${K().getFullName(parent)}`);
    renderBulkRows(safeCount, safeCount > 1 ? [] : undefined);

    $("#m-save").onclick = async () => {
      if (photoBusyCount > 0 || isSaving) return;
      const bulkCards = [...document.querySelectorAll("#m-bulk-children .bulk-child-card")];
      if (bulkCards.length > 1) {
        const arr = getPeople().slice();
        const prevBranches = getBranches().slice();
        const byId = new Map(arr.map((p) => [String(p.id), p]));
        const parentId = String(parent.id);
        const fatherId = parentSex === "M" ? parentId : null;
        const motherId = parentSex === "F" ? parentId : null;
        let baseOrder = arr.filter((p) => p && ((fatherId && p.fatherId === fatherId) || (motherId && p.motherId === motherId) || p.parentId === parentId)).length;

        const additions = [];
        for (let i = 0; i < bulkCards.length; i += 1) {
          const card = bulkCards[i];
          const fn = card.querySelector(".bc-first")?.value.trim() || "";
          const ln = card.querySelector(".bc-last")?.value.trim() || "";
          const sxRaw = card.querySelector(".bc-sex")?.value.trim() || "";
          const byRaw = card.querySelector(".bc-birth")?.value.trim() || "";
          if (!fn) {
            card.querySelector(".bc-first")?.focus({ preventScroll: true });
            return toast(t("bulkFillNameErr", i + 1));
          }
          if (byRaw !== "" && !isIsoDate(byRaw)) {
            card.querySelector(".bc-birth")?.focus({ preventScroll: true });
            return toast(`Անվավեր ծննդյան ամսաթիվ (${byRaw})`);
          }
          const birthDate = isIsoDate(byRaw) ? byRaw : "";
          const birthYear = birthDate ? Number(birthDate.slice(0, 4)) : null;
          const childDraft = { birthYear, birthDate, deathYear: null, deathDate: "" };
          const dateChk = K().validatePersonDates(childDraft);
          if (!dateChk.ok) return toast(dateChk.error);
          if (fatherId) {
            const chk = K().validateParentChildDates(byId.get(fatherId), childDraft, "father");
            if (!chk.ok) return toast(chk.error);
          }
          if (motherId) {
            const chk = K().validateParentChildDates(byId.get(motherId), childDraft, "mother");
            if (!chk.ok) return toast(chk.error);
          }
          if (!fatherId && !motherId && parentId) {
            const chk = K().validateParentChildDates(byId.get(parentId), childDraft, "parent");
            if (!chk.ok) return toast(chk.error);
          }

          const sx = (sxRaw === "M" || sxRaw === "F") ? sxRaw : "";
          const id = nextId([...arr, ...additions]);
          const clan = isDirectChildOfPatriarch && sx === "M"
            ? ensureBranchForChild(id, fn, "")
            : (parent.clan || null);

          additions.push({
            id,
            firstName: fn,
            lastName: ln,
            patronymic: automatic,
            name: K().composeName(fn, ln),
            birthYear,
            birthDate,
            birthPlace: "",
            residence: "",
            deathYear: null,
            deathDate: "",
            deceased: false,
            status: "alive",
            burialPlace: "",
            occupation: "",
            biography: "",
            source: "",
            note: "",
            sex: sx,
            gender: sx ? sx.toLowerCase() : "",
            photoUrl: "",
            socialUrl: "",
            socialLinks: [],
            documents: [],
            parentId,
            fatherId,
            motherId,
            clan,
            unions: [],
            spouse: "",
            isSpouseCard: false,
            isHead: false,
            autoPatronymic: Boolean(automatic),
            autoLastName: Boolean(!ln || (defLastName && ln === defLastName)),
            orderIndex: baseOrder++,
            createdAt: Date.now() + i,
          });
        }

        arr.push(...additions);
        await persistAndNotify(getPeople(), prevBranches, arr, parent.id, t("bulkAddedMsg", additions.length), { keepModalOpen: true });
        return;
      }

      const d = readForm();
      if (!d.firstName) return toast(t("nameRequired"));

      const dateChk = validateRawYearInputs(d);
      if (!dateChk.ok) return toast(dateChk.error);

      const arr = getPeople().slice();
      const prevBranches = getBranches().slice();
      const byId = new Map(arr.map((p) => [String(p.id), p]));
      const parentId = String(parent.id);
      const fatherId = parentSex === "M" ? parentId : null;
      const motherId = parentSex === "F" ? parentId : null;
      if (automatic && d.patronymic === automatic) d.autoPatronymic = true;
      if (defLastName && d.lastName === defLastName) d.autoLastName = true;
      else if (d.lastName && d.lastName !== defLastName) d.autoLastName = false;

      const childDraft = { birthYear: d.birthYear, birthDate: d.birthDate, deathYear: d.deathYear, deathDate: d.deathDate };
      if (fatherId) {
        const chk = K().validateParentChildDates(byId.get(fatherId), childDraft, "father");
        if (!chk.ok) return toast(chk.error);
      }
      if (motherId) {
        const chk = K().validateParentChildDates(byId.get(motherId), childDraft, "mother");
        if (!chk.ok) return toast(chk.error);
      }
      if (!fatherId && !motherId && parentId) {
        const chk = K().validateParentChildDates(byId.get(parentId), childDraft, "parent");
        if (!chk.ok) return toast(chk.error);
      }

      const id = nextId(arr);
      const { unionMeta, clanName, birthYearRaw, deathYearRaw, ...personFields } = d;
      const isPatriarchSon = isDirectChildOfPatriarch && d.sex === "M";
      const clan = isPatriarchSon || (isDirectChildOfPatriarch && clanName)
        ? ensureBranchForChild(id, d.firstName || d.name, clanName)
        : (parent.clan || null);

      const sibCount = arr.filter((p) => p && ((fatherId && p.fatherId === fatherId) || (motherId && p.motherId === motherId) || p.parentId === parentId)).length;
      arr.push({
        id,
        ...personFields,
        parentId,
        fatherId,
        motherId,
        clan,
        unions: [],
        spouse: "",
        isSpouseCard: false,
        isHead: false,
        orderIndex: sibCount,
        createdAt: Date.now(),
      });
      await persistAndNotify(getPeople(), prevBranches, arr, parent.id, t("added"), { keepModalOpen: true });
    };
  }

  // + Կին / + Ամուսին (independent spouse person card + symmetric union)
  function openAddSpouse(person) {
    if (!getSession()) return toast("Մուտք գործեք խմբագրելու համար");
    if (!person || !canEdit(person)) return toast("Թույլտվություն չկա");

    const pSex = K().normSex(person);
    const defaultSex = pSex === "M" ? "F" : (pSex === "F" ? "M" : "");
    $("#m-title").textContent = defaultSex === "F" ? t("modalAddWife") : (defaultSex === "M" ? t("modalAddHusband") : t("addSpouse"));
    $("#m-branch-wrap").style.display = "none";
    currentBulkContext = null;
    if ($("#m-count-wrap")) $("#m-count-wrap").hidden = true;

    fillForm(null, { sex: defaultSex, showUnion: true });
    openModal(true, person, `${K().getFullName(person)}`);

    $("#m-save").onclick = async () => {
      if (photoBusyCount > 0 || isSaving) return;
      const d = readForm();
      if (!d.firstName) return toast(t("nameRequired"));
      const dateChk = validateRawYearInputs(d);
      if (!dateChk.ok) return toast(dateChk.error);

      const arr = getPeople().slice();
      const prevBranches = getBranches().slice();
      const id = nextId(arr);
      const { unionMeta, clanName, birthYearRaw, deathYearRaw, ...personFields } = d;
      arr.push({
        id,
        ...personFields,
        parentId: null,
        fatherId: null,
        motherId: null,
        clan: person.clan || null,
        unions: [],
        spouse: "",
        isSpouseCard: true,
        isHead: false,
        createdAt: Date.now(),
      });
      K().addUnionSymmetrical(arr, person.id, id, unionMeta);
      await persistAndNotify(getPeople(), prevBranches, arr, person.id, t("added"), { keepModalOpen: true });
    };
  }

  // Add Ancestor above current Patriarch
  function openAddAncestor(currentRoot) {
    if (!currentRoot || !canEdit(currentRoot)) return;
    if (!getSession()) return toast("Մուտք գործեք խմբագրելու համար");
    if (!currentRoot) return;

    $("#m-title").textContent = t("modalAddAncestor");
    $("#m-branch-wrap").style.display = "none";
    currentBulkContext = null;
    if ($("#m-count-wrap")) $("#m-count-wrap").hidden = true;
    const rParts = K().splitLegacyName(currentRoot);
    fillForm(null, { sex: "M", lastName: rParts.lastName });
    openModal(true, currentRoot, `${K().getFullName(currentRoot)}`);

    $("#m-save").onclick = async () => {
      if (photoBusyCount > 0 || isSaving) return;
      const d = readForm();
      if (!d.firstName) return toast(t("nameRequired"));
      const dateChk = validateRawYearInputs(d);
      if (!dateChk.ok) return toast(dateChk.error);

      const ancRole = d.sex === "F" ? "mother" : (d.sex === "M" ? "father" : "parent");
      const pcChk = K().validateParentChildDates(d, currentRoot, ancRole);
      if (!pcChk.ok) return toast(pcChk.error);

      const arr = getPeople().slice();
      const prevBranches = getBranches().slice();
      const newId = nextId(arr);
      const { unionMeta, clanName, birthYearRaw, deathYearRaw, ...personFields } = d;
      for (const p of arr) if (p && p.isHead) p.isHead = false;
      arr.unshift({
        id: newId,
        ...personFields,
        parentId: null,
        fatherId: null,
        motherId: null,
        clan: null,
        unions: [],
        spouse: "",
        isSpouseCard: false,
        isHead: true,
        createdAt: Date.now(),
      });
      const idx = arr.findIndex((x) => String(x.id) === String(currentRoot.id));
      if (idx >= 0) {
        if (d.sex === "M") {
          arr[idx].fatherId = newId;
          arr[idx].parentId = newId;
        } else if (d.sex === "F") {
          arr[idx].motherId = newId;
          arr[idx].parentId = arr[idx].fatherId || newId;
        } else {
          arr[idx].parentId = newId;
        }
      }
      setRootId(newId, { localOnly: true });
      await persistAndNotify(getPeople(), prevBranches, arr, newId, t("added"), { keepModalOpen: true });
    };
  }

  // Add Father ("father") or Mother ("mother") — NEVER auto-marries parents!
  function openAddParentByRole(child, role) {
    if (!getSession()) return toast("Մուտք գործեք խմբագրելու համար");
    if (!child || !canEdit(child)) return toast("Թույլտվություն չկա");

    const isFather = role === "father";
    $("#m-title").textContent = isFather ? t("modalAddFather") : t("modalAddMother");
    $("#m-branch-wrap").style.display = "none";
    currentBulkContext = null;
    if ($("#m-count-wrap")) $("#m-count-wrap").hidden = true;
    const cParts = K().splitLegacyName(child);
    fillForm(null, { sex: isFather ? "M" : "F", lastName: isFather ? cParts.lastName : "" });
    openModal(true, child, `${K().getFullName(child)}`);

    $("#m-save").onclick = async () => {
      if (photoBusyCount > 0 || isSaving) return;
      const d = readForm();
      if (!d.firstName) return toast(t("nameRequired"));
      if (isFather && d.sex === "F") return toast(t("errFemaleFather"));
      if (!isFather && d.sex === "M") return toast(t("errMaleMother"));

      const dateChk = validateRawYearInputs(d);
      if (!dateChk.ok) return toast(dateChk.error);
      const pcChk = K().validateParentChildDates(d, child, role);
      if (!pcChk.ok) return toast(pcChk.error);

      const arr = getPeople().slice();
      const prevBranches = getBranches().slice();
      const newId = nextId(arr);
      const { unionMeta, clanName, birthYearRaw, deathYearRaw, ...personFields } = d;
      arr.push({
        id: newId,
        ...personFields,
        sex: isFather ? "M" : "F",
        gender: isFather ? "m" : "f",
        parentId: null,
        fatherId: null,
        motherId: null,
        clan: child.clan || null,
        unions: [],
        spouse: "",
        isSpouseCard: false,
        isHead: false,
        createdAt: Date.now(),
      });
      const idx = arr.findIndex((x) => String(x.id) === String(child.id));
      if (idx >= 0) {
        if (isFather) {
          arr[idx].fatherId = newId;
          arr[idx].parentId = newId;
        } else {
          arr[idx].motherId = newId;
          arr[idx].parentId = arr[idx].fatherId || newId;
        }
        // NOTE: Intentionally do NOT auto-create a marriage union just because parents share a child!
      }
      await persistAndNotify(getPeople(), prevBranches, arr, child.id, t("added"), { keepModalOpen: true });
    };
  }

  function openEdit(person) {
    if (!getSession()) return toast("Մուտք գործեք խմբագրելու համար");
    if (!person || !canEdit(person)) return toast("Թույլտվություն չկա");

    $("#m-title").textContent = t("modalEdit");
    $("#m-branch-wrap").style.display = "none";
    currentBulkContext = null;
    if ($("#m-count-wrap")) $("#m-count-wrap").hidden = true;
    fillForm(person);
    // Snapshot initial form state so Save patches ONLY actually modified fields!
    const initialSnap = readForm();
    openModal(true, person, K().getFullName(person));

    $("#m-save").onclick = async () => {
      if (photoBusyCount > 0 || isSaving) return;
      const d = readForm();
      if (!d.firstName) return toast(t("nameRequired"));

      const arr = getPeople().slice();
      const prevBranches = getBranches().slice();
      const idx = arr.findIndex((x) => String(x.id) === String(person.id));
      if (idx < 0) return toast(t("noData"));

      // Build minimal diff patch — untouched fields keep original byte-for-byte values!
      const existing = arr[idx];
      const next = { ...existing };
      const scalarFields = [
        "firstName", "lastName", "patronymic",
        "birthPlace", "residence", "burialPlace",
        "occupation", "biography", "source", "note",
        "sex", "photoUrl",
      ];
      for (const f of scalarFields) {
        if (d[f] !== initialSnap[f]) {
          next[f] = d[f];
          if (f === "lastName") {
            next.autoLastName = !d[f];
            if (d[f]) delete next.autoFromLineage;
          }
          if (f === "patronymic") next.autoPatronymic = !d[f];
          if (f === "sex") next.gender = d.sex ? d.sex.toLowerCase() : "";
        }
      }
      if (d.firstName !== initialSnap.firstName || d.lastName !== initialSnap.lastName) {
        next.firstName = d.firstName;
        next.lastName = d.lastName;
        next.name = d.name;
      }

      const birthChanged = d.birthYearRaw !== initialSnap.birthYearRaw || d.birthDate !== initialSnap.birthDate;
      const deathChanged = d.deathYearRaw !== initialSnap.deathYearRaw || d.deathDate !== initialSnap.deathDate;

      if (birthChanged) {
        if (d.birthYearRaw !== "" && (!/^\d+$/.test(d.birthYearRaw) || Number(d.birthYearRaw) > 2200)) {
          return toast(`Անվավեր ծննդյան տարեթիվ (${d.birthYearRaw})`);
        }
        next.birthDate = d.birthDate;
        next.birthYear = d.birthYearRaw !== "" ? Number(d.birthYearRaw) : (d.birthDate ? K().parseYear(d.birthDate) : null);
      }
      if (deathChanged) {
        if (d.deathYearRaw !== "" && (!/^\d+$/.test(d.deathYearRaw) || Number(d.deathYearRaw) > 2200)) {
          return toast(`Անվավեր մահվան տարեթիվ (${d.deathYearRaw})`);
        }
        next.deathDate = d.deathDate;
        next.deathYear = d.deathYearRaw !== "" ? Number(d.deathYearRaw) : (d.deathDate ? K().parseYear(d.deathDate) : null);
      }
      const decChecked = $("#m-deceased-check") ? $("#m-deceased-check").checked : $("#m-deceased").value === "true";
      const decChanged = decChecked !== initialSnap.deceased;
      if (decChanged && !decChecked) {
        // User explicitly unchecked "Deceased" -> mark as living and clear death dates.
        next.deceased = false;
        next.status = "alive";
        next.deathYear = null;
        next.deathDate = "";
      } else if (decChanged || deathChanged) {
        const isDead = decChecked || next.deathYear !== null || Boolean(next.deathDate);
        next.deceased = isDead;
        next.status = isDead ? "deceased" : "alive";
      }

      // Update socialLinks / documents ONLY when user actually changed them
      if (JSON.stringify(d.socialLinks) !== JSON.stringify(initialSnap.socialLinks)) {
        next.socialLinks = d.socialLinks;
        next.socialUrl = d.socialLinks[0]?.url || "";
      }
      if (JSON.stringify(d.documents) !== JSON.stringify(initialSnap.documents)) {
        next.documents = d.documents;
      }

      // Validate sex change doesn't break existing parent roles
      if (next.sex === "F" && arr.some((c) => String(c.fatherId) === String(person.id))) {
        return toast(t("errFemaleFather"));
      }
      if (next.sex === "M" && arr.some((c) => String(c.motherId) === String(person.id))) {
        return toast(t("errMaleMother"));
      }

      // Validate dates ONLY when dates were changed (never block unrelated field edits on legacy data!)
      if (birthChanged || deathChanged) {
        const ownChk = K().validatePersonDates(next);
        if (!ownChk.ok) return toast(ownChk.error);
        const byId = new Map(arr.map((p) => [String(p.id), p]));
        if (next.fatherId && byId.has(String(next.fatherId))) {
          const chk = K().validateParentChildDates(byId.get(String(next.fatherId)), next, "father");
          if (!chk.ok) return toast(chk.error);
        }
        if (next.motherId && byId.has(String(next.motherId))) {
          const chk = K().validateParentChildDates(byId.get(String(next.motherId)), next, "mother");
          if (!chk.ok) return toast(chk.error);
        }
        for (const ch of arr) {
          if (!ch || String(ch.id) === String(person.id)) continue;
          if (String(ch.fatherId) === String(person.id)) {
            const chk = K().validateParentChildDates(next, ch, "father");
            if (!chk.ok) return toast(chk.error);
          } else if (String(ch.motherId) === String(person.id)) {
            const chk = K().validateParentChildDates(next, ch, "mother");
            if (!chk.ok) return toast(chk.error);
          } else if (!ch.fatherId && !ch.motherId && String(ch.parentId) === String(person.id)) {
            const chk = K().validateParentChildDates(next, ch, "parent");
            if (!chk.ok) return toast(chk.error);
          }
        }
      }

      arr[idx] = next;

      // Sync spouse legacy display name ONLY on actual linked union partners when name changed
      if (next.name !== existing.name) {
        for (const u of next.unions || []) {
          const partner = arr.find((x) => String(x.id) === String(u.partnerId));
          if (partner && Array.isArray(partner.unions) && partner.unions.length) {
            K().syncSpouseLegacyString(arr, partner);
          }
        }
      }

      // Rename auto-created branch ONLY if user did NOT give it a custom name!
      if (next.name !== existing.name && next.clan) {
        const cur = getBranches().slice();
        const bidx = cur.findIndex((b) => b && String(b.clan) === String(next.clan));
        if (
          bidx >= 0 &&
          cur[bidx].autoCreated === true &&
          !cur[bidx].customName &&
          String(cur[bidx].founderId) === String(next.id)
        ) {
          cur[bidx] = { ...cur[bidx], name: next.name };
          setBranches(cur);
        }
      }

      await persistAndNotify(getPeople(), prevBranches, arr, arr[idx].id, t("saved"), { keepModalOpen: true });
    };
  }

  // Dedicated Relationship Manager Modal (fatherId, motherId, legacy parentId resolution, multiple marriages)
  function openManageLinks(person) {
    if (!getSession()) return toast("Մուտք գործեք խմբագրելու համար");
    if (!person || !canEdit(person)) return toast("Թույլտվություն չկա");

    const modal = $("#linksModal");
    if (!modal) return;
    window.FTAppUI?.panel?.close?.();

    const draft = JSON.parse(JSON.stringify(getPeople()));
    const target = draft.find((x) => String(x.id) === String(person.id));
    if (!target) return;

    $("#links-title").textContent = t("modalLinks");
    $("#links-person-name").textContent = K().getFullName(target);

    function renderSelectors() {
      const fSel = $("#lnk-father");
      const mSel = $("#lnk-mother");
      const bSel = $("#lnk-branch");
      const spSel = $("#lnk-new-spouse");
      fSel.replaceChildren();
      mSel.replaceChildren();
      bSel.replaceChildren();
      spSel.replaceChildren();

      const noneOpt = (lbl) => { const o = document.createElement("option"); o.value = ""; o.textContent = lbl; return o; };
      fSel.appendChild(noneOpt("—"));
      mSel.appendChild(noneOpt("—"));
      bSel.appendChild(noneOpt("—"));
      spSel.appendChild(noneOpt("+ " + t("spouse")));

      for (const cand of draft) {
        if (!cand || String(cand.id) === String(target.id)) continue;
        const sx = K().normSex(cand);
        const label = `${K().getFullName(cand)}${cand.birthYear ? ` (${cand.birthYear})` : ""}`;
        if (sx !== "F" && !K().wouldCreateCycle(draft, target.id, cand.id)) {
          const o = document.createElement("option"); o.value = cand.id; o.textContent = label;
          fSel.appendChild(o);
        }
        if (sx !== "M" && !K().wouldCreateCycle(draft, target.id, cand.id)) {
          const o = document.createElement("option"); o.value = cand.id; o.textContent = label;
          mSel.appendChild(o);
        }
        const alreadySpouse = (target.unions || []).some((u) => String(u.partnerId) === String(cand.id));
        if (!alreadySpouse) {
          const o = document.createElement("option"); o.value = cand.id; o.textContent = label;
          spSel.appendChild(o);
        }
      }
      fSel.value = target.fatherId || "";
      mSel.value = target.motherId || "";

      for (const br of getBranches()) {
        const o = document.createElement("option");
        o.value = br.clan;
        o.textContent = br.name || br.clan;
        bSel.appendChild(o);
      }
      bSel.value = target.clan || "";

      const legBox = $("#links-legacy-box");
      if (!target.fatherId && !target.motherId && target.parentId) {
        const lp = draft.find((x) => String(x.id) === String(target.parentId));
        legBox.hidden = false;
        legBox.replaceChildren();
        const msg = document.createElement("div");
        msg.textContent = `${t("parentUnspecified")}: ${lp ? K().getFullName(lp) : target.parentId}`;
        const btns = document.createElement("div");
        btns.className = "links-legacy-btns";
        if (lp && K().normSex(lp) !== "F") {
          const bf = document.createElement("button"); bf.type = "button"; bf.textContent = "→ " + t("father");
          bf.addEventListener("click", () => { target.fatherId = lp.id; target.parentId = lp.id; renderSelectors(); });
          btns.appendChild(bf);
        }
        if (lp && K().normSex(lp) !== "M") {
          const bm = document.createElement("button"); bm.type = "button"; bm.textContent = "→ " + t("mother");
          bm.addEventListener("click", () => { target.motherId = lp.id; renderSelectors(); });
          btns.appendChild(bm);
        }
        const bClr = document.createElement("button"); bClr.type = "button"; bClr.textContent = "×";
        bClr.addEventListener("click", () => { target.parentId = null; renderSelectors(); });
        btns.appendChild(bClr);
        legBox.append(msg, btns);
      } else {
        legBox.hidden = true;
      }

      const uList = $("#lnk-unions-list");
      uList.replaceChildren();
      const unions = Array.isArray(target.unions) ? target.unions : [];
      if (!unions.length) {
        const empty = document.createElement("div");
        empty.className = "st-empty";
        empty.textContent = t("noData");
        uList.appendChild(empty);
      } else {
        for (const u of unions) {
          const partner = draft.find((x) => String(x.id) === String(u.partnerId));
          if (!partner) continue;
          const row = document.createElement("div");
          row.className = "union-edit-row";
          const nm = document.createElement("strong");
          nm.textContent = K().getFullName(partner);
          const sel = document.createElement("select");
          for (const [val, key] of [
            ["married", "unionMarried"],
            ["divorced", "unionDivorced"],
            ["widowed", "unionWidowed"],
            ["separated", "unionSeparated"],
            ["partner", "unionPartner"],
          ]) {
            const o = document.createElement("option");
            o.value = val; o.textContent = t(key);
            sel.appendChild(o);
          }
          sel.value = u.status || "married";
          sel.addEventListener("change", () => {
            u.status = sel.value;
            const rev = (partner.unions || []).find((x) => String(x.partnerId) === String(target.id));
            if (rev) rev.status = sel.value;
          });
          const yr = document.createElement("input");
          yr.type = "date";
          yr.max = todayIso();
          if (u.startYear) yr.title = `Նախկին տարեթիվ՝ ${u.startYear}`;
          yr.value = "";
          yr.addEventListener("change", () => {
            const n = K().parseYear(yr.value);
            u.startYear = n;
            const rev = (partner.unions || []).find((x) => String(x.partnerId) === String(target.id));
            if (rev) rev.startYear = n;
          });
          const rm = document.createElement("button");
          rm.type = "button";
          rm.textContent = "×";
          rm.addEventListener("click", () => {
            if (!confirm(t("confirmRemoveUnion"))) return;
            K().removeUnionSymmetrical(draft, target.id, partner.id);
            renderSelectors();
          });
          row.append(nm, sel, yr, rm);
          uList.appendChild(row);
        }
      }
    }

    renderSelectors();
    modal.classList.remove("hidden");

    $("#lnk-add-union-btn").onclick = () => {
      const pid = $("#lnk-new-spouse").value;
      if (!pid) return;
      const res = K().addUnionSymmetrical(draft, target.id, pid, {
        status: $("#lnk-new-status").value || "married",
        startYear: K().parseYear($("#lnk-new-year").value),
      });
      if (!res.ok) return toast(t(res.errorKey));
      $("#lnk-new-year").value = "";
      renderSelectors();
    };

    $("#lnk-cancel").onclick = () => modal.classList.add("hidden");
    $("#lnk-save").onclick = async () => {
      if (!canEdit(person)) return;
      const newFather = $("#lnk-father").value || null;
      const newMother = $("#lnk-mother").value || null;
      const byId = new Map(draft.map((p) => [String(p.id), p]));

      if (newFather) {
        const chk = K().validateRelation(draft, "father", target.id, newFather);
        if (!chk.ok) return toast(t(chk.errorKey));
        const dChk = K().validateParentChildDates(byId.get(newFather), target, "father");
        if (!dChk.ok) return toast(dChk.error);
      }
      if (newMother) {
        const chk = K().validateRelation(draft, "mother", target.id, newMother);
        if (!chk.ok) return toast(t(chk.errorKey));
        const dChk = K().validateParentChildDates(byId.get(newMother), target, "mother");
        if (!dChk.ok) return toast(dChk.error);
      }
      if (newFather && newMother && newFather === newMother) return toast(t("errCycle"));

      target.fatherId = newFather;
      target.motherId = newMother;
      if (newFather) target.parentId = newFather;
      else if (newMother) target.parentId = newMother;
      target.clan = $("#lnk-branch").value || null;

      const saveBtn = $("#lnk-save");
      saveBtn.disabled = true;
      setPeople(draft);
      const res = window.FTGenSync?.pushNow ? await window.FTGenSync.pushNow() : { ok: true };
      saveBtn.disabled = false;
      if (!res?.ok) {
        toast(res?.error || t("saveFailed"));
        return;
      }
      modal.classList.add("hidden");
      window.dispatchEvent(new Event("ft:people"));
      redraw();
      window.FTAppUI?.panel?.open?.(target, draft);
      toast(t("saved"));
    };
  }

  async function askDelete(person) {
    if (!getSession()) return toast("Մուտք գործեք");
    if (!person || !canEdit(person)) return toast("Թույլտվություն չկա");

    const arr = getPeople();
    const graph = K().buildGraph(arr);
    const patriarch = K().pickPatriarch(graph, getRootId());
    if (patriarch && String(patriarch.id) === String(person.id)) {
      return toast(t("cannotDeletePatriarch"));
    }
    if ((graph.childrenOf.get(String(person.id)) || []).length > 0) {
      return toast(t("cannotDeleteHasChildren"));
    }
    if (!confirm(t("confirmDelete", K().getFullName(person)))) return;

    const deletedId = String(person.id);
    // Remove ONLY the deleted person and direct references to them!
    // NEVER touch unrelated people or wipe legacy free-text spouse strings!
    const next = arr
      .filter((p) => String(p.id) !== deletedId)
      .map((p) => {
        const hadUnion = Array.isArray(p.unions) && p.unions.some((u) => String(u.partnerId) === deletedId);
        const hadF = String(p.fatherId || "") === deletedId;
        const hadM = String(p.motherId || "") === deletedId;
        const hadP = String(p.parentId || "") === deletedId;
        if (!hadUnion && !hadF && !hadM && !hadP) return p;

        const copy = { ...p };
        if (hadF) copy.fatherId = null;
        if (hadM) copy.motherId = null;
        if (hadP) copy.parentId = copy.fatherId || copy.motherId || null;
        if (hadUnion) {
          copy.unions = p.unions.filter((u) => String(u.partnerId) !== deletedId);
          K().syncSpouseLegacyString(arr.filter((x) => String(x.id) !== deletedId), copy, { forceClear: true });
        }
        return copy;
      });

    pruneUnusedAutoBranches(next);
    setPeople(next);
    const res = window.FTGenSync?.pushNow ? await window.FTGenSync.pushNow() : { ok: true };
    if (!res?.ok) {
      redraw();
      toast(res?.error || t("saveFailed"));
      return;
    }
    window.dispatchEvent(new Event("ft:people"));
    window.FTAppUI?.panel?.close?.();
    redraw();
    toast(t("deleted"));
  }

  function wire() {
    window.addEventListener("resize", placeEditor);
    const card = $("#editModal .modal-card");
    if (card) new ResizeObserver(placeEditor).observe(card);
    $("#m-cancel")?.addEventListener("click", () => openModal(false));
    $("#m-count-wrap")?.querySelectorAll("[data-bulk-count]").forEach((btn) => {
      btn.addEventListener("click", () => renderBulkRows(Number(btn.dataset.bulkCount) || 1));
    });
    $("#m-child-count")?.addEventListener("input", (e) => {
      const n = Math.max(1, Math.min(20, Math.round(Number(e.target.value) || 1)));
      renderBulkRows(n);
    });
    $("#editModal")?.addEventListener("click", (e) => { if (e.target.id === "editModal") openModal(false); });
    $("#linksModal")?.addEventListener("click", (e) => { if (e.target.id === "linksModal") $("#linksModal").classList.add("hidden"); });
    $("#m-add-social")?.addEventListener("click", () => appendSocialRow("", ""));
    $("#m-add-doc")?.addEventListener("click", () => appendDocRow({}));
    $("#m-deceased-check")?.addEventListener("change", (e) => {
      const checked = Boolean(e.target.checked);
      setDeceasedUi(checked);
      if (checked) {
        updateDateHints("birth");
        updateDateHints("death");
        const focusEl = String($("#m-deceased-birth")?.value || "").trim()
          ? $("#m-deceased-death")
          : $("#m-deceased-birth");
        focusEl?.focus({ preventScroll: true });
      }
    });
    for (const sel of dateInputsFor("birth")) {
      $(sel)?.addEventListener("change", (e) => applyPickedDate("birth", e.target.value));
    }
    for (const sel of dateInputsFor("death")) {
      $(sel)?.addEventListener("change", (e) => applyPickedDate("death", e.target.value));
    }
    document.querySelectorAll("[data-clear-date]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const kind = btn.dataset.clearDate === "death" ? "death" : "birth";
        applyPickedDate(kind, "");
      });
    });
    $("#m-photo")?.addEventListener("input", (e) => setPhotoPreview(e.target.value));
    $("#m-photo-clear")?.addEventListener("click", () => {
      $("#m-photo").value = "";
      if ($("#m-photo-file")) $("#m-photo-file").value = "";
      setPhotoPreview("");
      setPhotoStatus("");
    });
    $("#m-photo-file")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const mySession = editSessionId;
      photoBusyCount += 1;
      syncSaveButtonState();
      setPhotoStatus(t("photoProcessing"), false);
      try {
        const dataUrl = await compressPhotoFile(file);
        // Ignore stale upload if user closed modal or switched to another person!
        if (mySession !== editSessionId) return;
        $("#m-photo").value = dataUrl;
        setPhotoPreview(dataUrl);
        setPhotoStatus(t("photoReady"), false);
        toast(t("photoReady"));
      } catch (err) {
        if (mySession !== editSessionId) return;
        const msg = err.message || "Նկարի վերբեռնումը ձախողվեց";
        setPhotoStatus(msg, true);
        toast(msg);
        e.target.value = "";
      } finally {
        if (mySession === editSessionId) {
          photoBusyCount = Math.max(0, photoBusyCount - 1);
          syncSaveButtonState();
        }
      }
    });
  }

  if (document.readyState !== "loading") wire();
  else document.addEventListener("DOMContentLoaded", wire, { once: true });

  window.FTAppModal = window.FTAppModal || {};
  window.FTAppModal.person = {
    openAddChild,
    openAddSpouse,
    openAddAncestor,
    openAddParent: openAddAncestor,
    openAddParentByRole,
    openEdit,
    openManageLinks,
    askDelete,
  };
})();
;
/* === js/core/print-plan.js === */
// SVG dimensions are in drawing units. Keep paper sizes in mm until printing.
(function (root) {
  "use strict";
  const sizes = { A3: [297, 420], A2: [420, 594], A1: [594, 841], A0: [841, 1189] };
  function plan(box, format, orientation, readable, font) {
    const [short, long] = sizes[format];
    function arrange(width, height) {
      const w = width - 20, h = height - 26; // margins and a line for sheet numbers
      const fit = Math.min(w / box.width, h / box.height);
      const scale = readable ? Math.max(fit, 10 * 25.4 / (72 * font)) : fit;
      const pageW = w / scale, pageH = h / scale;
      // Repeat a portrait's width across joins, so a name cut on one
      // sheet can also be read in full on the neighbouring sheet.
      const overlap = Math.min(216, pageW / 2, pageH / 2);
      const count = (length, size) => Math.max(1, Math.ceil((length - overlap) / (size - overlap) - 1e-8));
      const cols = count(box.width, pageW), rows = count(box.height, pageH);
      const strideX = pageW - overlap, strideY = pageH - overlap;
      const startX = box.x + (box.width - pageW - (cols - 1) * strideX) / 2;
      const startY = box.y + (box.height - pageH - (rows - 1) * strideY) / 2;
      const pages = [];
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          pages.push({ row, col, x: startX + col * strideX, y: startY + row * strideY, width: pageW, height: pageH });
        }
      }
      return { width, height, cols, rows, points: font * scale * 72 / 25.4, pages };
    }
    const portrait = arrange(short, long), landscape = arrange(long, short);
    if (orientation === "portrait") return portrait;
    if (orientation === "landscape") return landscape;
    if (portrait.pages.length !== landscape.pages.length) {
      return portrait.pages.length < landscape.pages.length ? portrait : landscape;
    }
    return portrait.points > landscape.points ? portrait : landscape;
  }
  const api = { sizes, plan };
  if (typeof module !== "undefined") module.exports = api;
  else root.FTPrintPlan = api;
})(globalThis);
;
/* === js/modules/tree-print.js === */
(() => {
  "use strict";
  const ns = "http://www.w3.org/2000/svg";
  const svg = () => document.createElementNS(ns, "svg");
  const labels = {
    hy: ["Տպել", "Թղթի չափ", "Ուղղություն", "Ավտոմատ", "Ուղղաձիգ", "Հորիզոնական",
      "Ընթեռնելի՝ մի քանի թերթով ըստ կարիքի", "Տեղավորել մեկ թերթում", "Բացել նաև ծալված ճյուղերը",
      "անուն", "թերթ", "Անունները մանր կլինեն։ Ընտրեք ընթեռնելի ռեժիմը կամ ավելի մեծ թուղթ։",
      "Նախադիտում", "Տպել կամ պահել PDF", "Տպելու համար ծառը դատարկ է։", "Մասշտաբ", "Նախորդ", "Հաջորդ"],
    en: ["Print", "Paper", "Orientation", "Auto", "Portrait", "Landscape",
      "Readable · multiple sheets if needed", "Fit on one sheet", "Include folded branches",
      "names", "sheets", "Names will be small. Choose readable mode or larger paper.",
      "Preview", "Print or save PDF", "No tree to print.", "Scale", "Previous", "Next"],
    ru: ["Печать", "Бумага", "Ориентация", "Авто", "Книжная", "Альбомная",
      "Читаемо · при необходимости на нескольких листах", "На одном листе", "Включить свёрнутые ветви",
      "имён", "листов", "Имена будут мелкими. Выберите читаемый режим или бумагу побольше.",
      "Предпросмотр", "Печать или PDF", "Дерево пусто.", "Масштаб", "Назад", "Далее"],
  };

  // Measure clean print artwork independently from the live pan, zoom and theme.
  function artwork(expand) {
    const group = expand && window.FTLayout.expandedGroup
      ? window.FTLayout.expandedGroup() : document.getElementById("tree-group").cloneNode(true);
    group.removeAttribute("id");
    group.querySelectorAll(".wood-fold,.person-quick-actions,.collapse-badge,.link-flow-pulse,.gen-zones,.gen-rings,.r-hit,title,.fan-trunk").forEach(el => el.remove());
    group.querySelectorAll("[tabindex]").forEach(el => el.removeAttribute("tabindex"));
    group.querySelectorAll(".is-dimmed").forEach(el => el.classList.remove("is-dimmed"));
    // Keep masks local to each portrait. Sheet copies get unique ids below.
    const masks = new Map([...group.querySelectorAll("clipPath")].map(mask => [mask.id, mask]));
    group.querySelectorAll("image[clip-path]").forEach((image, i) => {
      const mask = masks.get(image.getAttribute("clip-path").slice(5, -1));
      if (!mask) return;
      mask.id = "paper-photo-" + i;
      image.before(mask);
      image.setAttribute("clip-path", "url(#" + mask.id + ")");
    });
    const stage = svg();
    stage.setAttribute("class", "gen-ink paper-measure");
    stage.append(group);
    document.body.append(stage);
    try {
      const names = group.querySelectorAll("[data-person-id]").length;
      if (!names) return null;
      const font = group.querySelector(".wood-person") ? 16 : group.querySelector(".r-daughter-label") ? 10 : group.querySelector(".r-node") ? 11
        : group.querySelector(".family-name") ? 14 : 17;
      const { x, y, width, height } = group.getBBox();
      const box = { x: x - 12, y: y - 12, width: width + 24, height: height + 24 };
      const parts = [];
      for (const layer of group.children) {
        if (layer.localName === "defs") continue;
        for (const el of layer.children) {
          const b = el.getBBox();
          const m = el.getCTM();
          if (!m) continue;
          const bounds = [new DOMPoint(b.x, b.y), new DOMPoint(b.x + b.width, b.y + b.height)]
            .map(point => point.matrixTransform(m));
          parts.push({ el, left: bounds[0].x - 4, top: bounds[0].y - 4,
            right: bounds[1].x + 4, bottom: bounds[1].y + 4 });
        }
      }
      return { parts, box, font, names };
    } finally { stage.remove(); }
  }

  function sheets(art, format, orientation, readable) {
    const plan = window.FTPrintPlan.plan(art.box, format, orientation, readable, art.font);
    for (const page of plan.pages) {
      page.parts = art.parts.filter(b => b.right > page.x && b.left < page.x + page.width
        && b.bottom > page.y && b.top < page.y + page.height);
    }
    plan.pages = plan.pages.filter(page => page.parts.length);
    return plan;
  }

  function sheet(plan, index, prefix) {
    const tile = plan.pages[index];
    const page = document.createElement("div");
    page.className = "paper-sheet";
    page.style.aspectRatio = plan.width + "/" + plan.height;
    const drawing = svg();
    drawing.setAttribute("class", "gen-ink");
    drawing.setAttribute("viewBox", [tile.x, tile.y, tile.width, tile.height].join(" "));
    drawing.style.cssText = `left:${1000/plan.width}%;top:${1000/plan.height}%;width:${100-2000/plan.width}%;height:${100-2600/plan.height}%`;
    // Copy only parts touching this tile, including connectors across page edges.
    for (const { el } of tile.parts) drawing.append(el.cloneNode(true));
    for (const mask of drawing.querySelectorAll("clipPath")) {
      mask.id = prefix + index + "-" + mask.id;
      mask.nextElementSibling.setAttribute("clip-path", "url(#" + mask.id + ")");
    }
    const footer = document.createElement("div");
    footer.className = "paper-footer";
    footer.textContent = "RoyalArm GEN" + (plan.pages.length > 1
      ? `   ·   ${tile.row+1} × ${tile.col+1}   ·   ${index+1} / ${plan.pages.length}` : "");
    page.append(drawing, footer);
    return page;
  }

  function print(plan) {
    const output = document.createElement("div");
    output.id = "gen-print-output";
    const style = document.createElement("style");
    style.textContent = `@page { size: ${plan.width}mm ${plan.height}mm; margin: 0; }
      @media print { #gen-print-output .paper-sheet { width:${plan.width}mm; height:${plan.height - 0.2}mm; } }`;
    output.append(style);
    plan.pages.forEach((_, i) => output.append(sheet(plan, i, "sheet-")));
    document.body.append(output);
    const clear = () => { output.remove(); window.removeEventListener("afterprint", clear); };
    window.addEventListener("afterprint", clear);
    try { window.print(); } catch (error) { clear(); throw error; }
  }

  window.FTPrintPanel = function build() {
    const panel = document.createElement("div");
    panel.className = "set-panel hidden";
    panel.dataset.panel = "print";
    let art, plan, page = 0;
    const find = selector => panel.querySelector(selector);
    function show() {
      const preview = find(".paper-preview");
      preview.replaceChildren(sheet(plan, page, "preview-"));
      find("output").textContent = (page + 1) + " / " + plan.pages.length;
      find(".paper-prev").disabled = !page;
      find(".paper-next").disabled = page === plan.pages.length - 1;
      preview.scrollTo(0, 0);
    }
    function refresh() {
      const l = labels[window.FTI18N.getLang()] || labels.hy;
      const values = [...panel.querySelectorAll("select")].map(el => el.value);
      const full = !!find("input")?.checked && !!window.FTLayout.expandedGroup;
      panel.innerHTML = `
        <div class="paper-options">
          <label>${l[1]}<select id="paper-size">${Object.keys(window.FTPrintPlan.sizes).map(s => '<option>' + s + '</option>').join("")}</select></label>
          <label>${l[2]}<select id="paper-direction"><option value="auto">${l[3]}</option><option value="portrait">${l[4]}</option><option value="landscape">${l[5]}</option></select></label>
          <label>${l[15]}<select id="paper-fit"><option value="read">${l[6]}</option><option value="fit">${l[7]}</option></select></label>
        </div>
        <label class="paper-expand"><input type="checkbox"> ${l[8]}</label>
        <div class="paper-info" aria-live="polite"></div>
        <div class="paper-preview" aria-label="${l[12]}"></div>
        <div class="paper-actions">
          <button type="button" class="paper-prev" aria-label="${l[16]}">←</button>
          <output></output>
          <button type="button" class="paper-next" aria-label="${l[17]}">→</button>
          <button type="button" class="paper-zoom" aria-label="${l[12]}" aria-pressed="false">＋</button>
          <button type="button" class="btn primary paper-print">${l[13]}</button>
        </div>`;
      panel.querySelectorAll("select").forEach((el,i) => { if (values[i]) el.value = values[i]; });
      find(".paper-expand").hidden = !window.FTLayout.expandedGroup;
      find("input").checked = full;
      art = artwork(full);
      if (!art) { panel.textContent = l[14]; return; }
      function update() {
        const format = find("#paper-size").value;
        plan = sheets(art, format, find("#paper-direction").value, find("#paper-fit").value === "read");
        page = 0;
        const info = find(".paper-info");
        info.textContent = [format, plan.width + " × " + plan.height + " mm", art.names + " " + l[9],
          plan.pages.length + " " + l[10], "≈ " + plan.points.toFixed(1) + " pt"].join("  ·  ");
        if (plan.points < 9.99) info.append(document.createElement("br"), l[11]);
        show();
      }
      panel.querySelectorAll("select").forEach(el => el.onchange = update);
      find("input").onchange = refresh;
      find(".paper-prev").onclick = () => { page--; show(); };
      find(".paper-next").onclick = () => { page++; show(); };
      find(".paper-zoom").onclick = e => {
        const on = find(".paper-preview").classList.toggle("zoom");
        e.currentTarget.setAttribute("aria-pressed", String(on));
        e.currentTarget.textContent = on ? "−" : "＋";
      };
      find(".paper-print").onclick = () => print(plan);
      update();
    }
    panel._refresh = refresh;
    panel._clear = () => {
      art = plan = null;
      find(".paper-preview")?.replaceChildren();
    };
    return panel;
  };
})();
;
/* === js/modules/settings-ui.js === */
(function(){
  "use strict";
  const BRANCHES_KEY = "ft_branches_v1";
  const PEOPLE_KEY = "ft_people_v1";
  const SESSION_KEY = "ft_session_v1";

  const jparse = (r, f) => { try { return JSON.parse(r); } catch { return f; } };
  const sstore = (k, v) => sessionStorage.setItem(k, JSON.stringify(v));

  const toast = (m) => {
    const t = document.getElementById("toast");
    if(!t) return;
    t.textContent = String(m ?? "");
    t.classList.remove("hidden");
    t.style.display = "block";
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { t.classList.add("hidden"); t.style.display = "none"; }, 1800);
  };

  const getSession = () => jparse(sessionStorage.getItem(SESSION_KEY), null);
  const getPeople = () => {
    const saved = jparse(sessionStorage.getItem(PEOPLE_KEY), null);
    return Array.isArray(saved) ? saved : (window.FT?.people || []);
  };
  const getBranches = () => {
    const saved = jparse(sessionStorage.getItem(BRANCHES_KEY), null);
    return Array.isArray(saved) ? saved : (window.FT?.branches || []);
  };
  const saveBranches = (arr) => {
    if (window.FTLayout?.getMode() === "radial") return;
    sstore(BRANCHES_KEY, arr);
    window.FT = window.FT || {};
    window.FT.branches = arr;
    window.FTGenSync?.scheduleSave?.();
    window.dispatchEvent(new Event("ft:branches"));
  };

  const t = (k, ...a) => (window.FTI18N?.t ? window.FTI18N.t(k, ...a) : k);
  const savePeople = (arr) => {
    if (window.FTLayout?.getMode() === "radial") return;
    if (window.FTAppState?.setPeople) window.FTAppState.setPeople(arr);
    else {
      sstore(PEOPLE_KEY, arr);
      window.FT = window.FT || {};
      window.FT.people = arr;
      window.FTGenSync?.scheduleSave?.();
    }
    window.dispatchEvent(new Event("ft:people"));
  };

  function buildLineagePanel(){
    const p = document.createElement("div");
    p.className = "set-panel hidden";
    p.dataset.panel = "lineage";

    function render(){
      const K = window.FTKinship;
      if(!K) return;
      const people = getPeople();
      const branches = getBranches();
      const savedRoot = window.FTAppState?.getRootId?.() || null;
      const stats = K.computeTreeStats(people, branches, savedRoot);
      const patriarch = stats.patriarch;
      const sonsCount = patriarch
        ? (stats.graph.childrenOf.get(String(patriarch.id)) || []).filter(k => K.normSex(k) === "M").length
        : 0;
      const activeView = window.FTLayout?.getViewOnlyBranch?.() || null;
      const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

      p.innerHTML = `
        <div class="set-box">
          <h3>${esc(t("lineageTitle"))}</h3>
          <div class="set-note">${esc(t("lineageSubtitle"))}</div>

          <div class="ln-head-card" style="margin-top:12px;">
            <div>
              <small>${esc(t("lineagePatriarch"))}</small>
              <strong>${patriarch ? esc(K.getFullName(patriarch)) : esc(t("lineageNoPatriarch"))}</strong>
            </div>
            <div class="ln-head-meta">
              <span class="ln-pill">${esc(t("lineageSonsCount", sonsCount))}</span>
              <span class="ln-pill">${esc(t("lineageCount", stats.branches.length))}</span>
            </div>
          </div>

          <div class="ln-toolbar">
            <button type="button" id="ln-auto-create" class="btn primary">+ ${esc(t("lineageAutoCreate"))}</button>
            <button type="button" id="ln-auto-surnames" class="btn">${esc(t("lineageAutoSurnames"))}</button>
            ${activeView ? `<button type="button" id="ln-show-all" class="btn">× ${esc(t("lineageShowAll"))}</button>` : ""}
          </div>
          <div class="set-note" style="margin-bottom:12px;">${esc(t("lineageManualSafeHint"))} ${esc(t("lineageIndependentNote"))}</div>

          <div class="ln-list" id="ln-list"></div>

          <div class="ln-save-bar">
            <span class="set-note" id="ln-status"></span>
            <button type="button" id="ln-save" class="btn primary">${esc(t("lineageSaveBtn"))}</button>
          </div>
        </div>
      `;

      const listEl = p.querySelector("#ln-list");
      const saveBtn = p.querySelector("#ln-save");
      saveBtn.hidden = !stats.branches.length;

      if(!stats.branches.length){
        const empty = document.createElement("div");
        empty.className = "set-note";
        empty.style.padding = "14px";
        empty.style.border = "1px dashed #39585d";
        empty.style.borderRadius = "12px";
        empty.textContent = t("lineageEmpty");
        listEl.appendChild(empty);
      } else {
        for(const b of stats.branches){
          const ls = K.computeLineageStats(people, branches, savedRoot, b.key);
          const topSurnames = (ls?.surnames || []).slice(0, 4).map(s => `${s.surname} (${s.count})`).join(", ");
          const safeColor = /^#[0-9a-f]{6}$/i.test(b.color || "") ? b.color : "#55C9A5";
          const isViewing = activeView && (activeView === b.key || activeView === String(b.founderId));
          const card = document.createElement("div");
          card.className = "ln-card";
          card.dataset.clan = b.key;
          card.dataset.founder = b.founderId || "";
          card.style.setProperty("--ln-color", safeColor);
          card.innerHTML = `
            <div class="ln-card-top">
              <div class="ln-card-title">
                <span class="ln-dot"></span>
                <strong class="ln-display-name">${esc(b.name)}</strong>
                <span class="ln-tag">${esc(b.isSonLineage ? t("lineageSonTag") : t("lineageCustomTag"))}</span>
              </div>
              <div class="ln-card-actions">
                <button type="button" class="ln-btn-view">${isViewing ? "● " + esc(t("lineageViewingNow")) : esc(t("lineageViewOnly"))}</button>
                <button type="button" class="ln-btn-share">${esc(t("lineageShareBtn"))}</button>
              </div>
            </div>
            <div class="ln-grid">
              <label class="ln-field">
                <span>${esc(t("lineageNameLabel"))}</span>
                <input type="text" class="ln-inp-name" maxlength="120" value="${esc(b.name)}" />
              </label>
              <label class="ln-field">
                <span>${esc(t("lineageSurnameLabel"))}</span>
                <div class="ln-surname-row">
                  <input type="text" class="ln-inp-surname" maxlength="80" placeholder="${esc(t("lineageSurnamePlaceholder"))}" value="${esc(b.surname || "")}" />
                  <button type="button" class="ln-mini-btn ln-btn-yan" title="${esc(t("lineageAutoSurnames"))}">${esc(t("lineageAutoGenBtn"))}</button>
                </div>
              </label>
              <label class="ln-field">
                <span>${esc(t("lineageColorLabel"))}</span>
                <input type="color" class="ln-color-inp" value="${safeColor}" aria-label="${esc(t("lineageColorLabel"))} ${esc(b.name)}" />
              </label>
            </div>
            <div class="ln-stats-row">
              <span><b>${b.total}</b> ${esc(t("statsTotal").toLowerCase())}</span>
              <span><b>${b.alive}</b> ${esc(t("aliveShort"))}</span>
              <span><b>${b.deceased}</b> ${esc(t("deadShort"))}</span>
              <span><b>${b.male}</b> ${esc(t("maleShort"))} / <b>${b.female}</b> ${esc(t("femaleShort"))}</span>
              <span><b>${b.generations}</b> ${esc(t("genLabelShort"))}</span>
            </div>
            ${topSurnames ? `<div class="ln-surnames-row">${esc(t("lineageTopSurnames"))}: ${esc(topSurnames)}</div>` : ""}
            <div class="ln-card-foot">
              <label class="ln-check">
                <input type="checkbox" class="ln-chk-auto"${b.autoSurname ? " checked" : ""} />
                <span>${esc(t("lineageAutoInherit"))}</span>
              </label>
              <button type="button" class="ln-mini-btn ln-btn-apply-one">${esc(t("lineageApplyOne"))}</button>
            </div>
          `;

          const colorInp = card.querySelector(".ln-color-inp");
          const dot = card.querySelector(".ln-dot");
          const nameInp = card.querySelector(".ln-inp-name");
          const displayName = card.querySelector(".ln-display-name");
          const surInp = card.querySelector(".ln-inp-surname");

          colorInp.addEventListener("input", () => {
            dot.style.background = colorInp.value;
            card.style.setProperty("--ln-color", colorInp.value);
          });
          nameInp.addEventListener("input", () => {
            displayName.textContent = nameInp.value.trim() || b.key;
          });
          card.querySelector(".ln-btn-yan").addEventListener("click", () => {
            const founder = b.founderId ? stats.graph.byId.get(b.founderId) : null;
            const base = founder ? K.splitLegacyName(founder).firstName : nameInp.value;
            const gen = K.surnameFromName(base);
            if (gen) {
              surInp.value = gen;
              card.querySelector(".ln-chk-auto").checked = true;
            }
          });
          card.querySelector(".ln-btn-apply-one").addEventListener("click", () => {
            const curPeople = getPeople().slice();
            const surname = surInp.value.trim();
            const useAuto = card.querySelector(".ln-chk-auto").checked;
            if (!surname && !useAuto) {
              const founder = b.founderId ? stats.graph.byId.get(b.founderId) : null;
              if (founder) surInp.value = K.surnameFromName(K.splitLegacyName(founder).firstName);
            }
            const nextBranches = collectBranchesFromDOM();
            const preview = K.applyLineageSurnames(curPeople, nextBranches, savedRoot, {
              onlyBranchKey: b.key,
              generateFromName: Boolean(useAuto || !surname),
              dryRun: true,
            });
            if (!preview.changedCount) {
              toast(t("lineageNoSurnamesMsg"));
              return;
            }
            if (!confirm(t("lineageApplyConfirm", preview.changedCount))) return;
            const res = K.applyLineageSurnames(curPeople, nextBranches, savedRoot, {
              onlyBranchKey: b.key,
              generateFromName: Boolean(useAuto || !surname),
            });
            saveBranches(nextBranches);
            savePeople(res.people);
            window.FTGenSync?.pushNow?.();
            toast(t("lineageUpdatedSurnamesMsg", res.changedCount));
            render();
          });
          card.querySelector(".ln-btn-view").addEventListener("click", () => {
            if (isViewing) window.FTLayout?.clearViewOnlyBranch?.();
            else window.FTLayout?.setViewOnlyBranch?.(b.key);
            document.getElementById("usersModal")?.classList.add("hidden");
          });
          card.querySelector(".ln-btn-share").addEventListener("click", () => {
            window.FTShare?.openForLineage?.(b.key, nameInp.value.trim() || b.name);
          });
          listEl.appendChild(card);
        }
      }

      if (window.FTLayout?.getMode() === "radial") {
        p.querySelectorAll("input, #ln-save, #ln-auto-create, #ln-auto-surnames, .ln-btn-yan, .ln-btn-apply-one")
          .forEach(control => { control.disabled = true; });
      }
      function collectBranchesFromDOM(){
        const cur = getBranches().map(x => ({ ...x }));
        const map = new Map(cur.map(x => [String(x.clan), x]));
        p.querySelectorAll(".ln-card").forEach(card => {
          const clan = card.dataset.clan;
          if (!clan) return;
          const founderId = card.dataset.founder || undefined;
          const nameVal = card.querySelector(".ln-inp-name").value.trim() || clan;
          const surnameVal = card.querySelector(".ln-inp-surname").value.trim();
          const colorVal = card.querySelector(".ln-color-inp").value;
          const autoSurname = card.querySelector(".ln-chk-auto").checked;
          const prev = map.get(clan) || { clan };
          map.set(clan, {
            ...prev,
            clan,
            ...(founderId ? { founderId } : {}),
            name: nameVal,
            customName: prev.customName === true || nameVal !== prev.name,
            color: colorVal,
            customColor: prev.customColor === true || colorVal !== prev.color,
            surname: surnameVal,
            autoSurname,
          });
        });
        return [...map.values()];
      }

      p.querySelector("#ln-auto-create")?.addEventListener("click", () => {
        const res = K.ensureSonLineages(getPeople().slice(), getBranches(), savedRoot);
        saveBranches(res.branches);
        savePeople(res.people);
        window.FTGenSync?.pushNow?.();
        toast(t("lineageCreatedMsg", res.createdCount));
        render();
      });

      p.querySelector("#ln-auto-surnames")?.addEventListener("click", () => {
        const curPeople = getPeople().slice();
        const curBranches = collectBranchesFromDOM();
        const preview = K.applyLineageSurnames(curPeople, curBranches, savedRoot, {
          generateFromName: true,
          dryRun: true,
        });
        if (!preview.changedCount) {
          toast(t("lineageNoSurnamesMsg"));
          return;
        }
        if (!confirm(t("lineageApplyConfirm", preview.changedCount))) return;
        const updatedBranches = curBranches.map(br => ({
          ...br,
          surname: br.surname || preview.branchSurnames[br.clan] || "",
          autoSurname: br.autoSurname === true || Boolean(preview.branchSurnames[br.clan]),
        }));
        const res = K.applyLineageSurnames(curPeople, updatedBranches, savedRoot, { generateFromName: true });
        saveBranches(updatedBranches);
        savePeople(res.people);
        window.FTGenSync?.pushNow?.();
        toast(t("lineageUpdatedSurnamesMsg", res.changedCount));
        render();
      });

      p.querySelector("#ln-show-all")?.addEventListener("click", () => {
        window.FTLayout?.clearViewOnlyBranch?.();
        render();
      });

      p.querySelector("#ln-save")?.addEventListener("click", () => {
        const nextBranches = collectBranchesFromDOM();
        saveBranches(nextBranches);
        window.FTGenSync?.pushNow?.();
        toast(t("lineageSaved"));
        render();
      });
    }

    p._refresh = render;
    render();
    return p;
  }

  function buildColorsPanel(){
    const p = document.createElement("div");
    p.className = "set-panel";
    p.dataset.panel = "colors";
    p.innerHTML = `
      <div class="set-box">
        <h3>Ֆոնի ընտրություն</h3>
        <div class="set-note" style="margin-top:6px;">Ընտրած ֆոնն անմիջապես կկիրառվի այս սարքում։</div>
        <div class="bg-presets" style="display:grid;gap:10px;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:10px;">
          <button type="button" class="bgp" data-bgp="1" aria-pressed="false">Օվկիանոս</button>
          <button type="button" class="bgp" data-bgp="2" aria-pressed="false">Մայրամուտ</button>
          <button type="button" class="bgp" data-bgp="3" aria-pressed="false">Անտառ</button>
          <button type="button" class="bgp" data-bgp="4" aria-pressed="false">Մանուշակ</button>
        </div>
        <div class="ft-switch-list" style="margin-top:10px;">
          <label class="ft-switch-row" for="gen-theme">
            <span class="ft-switch-text">
              <span class="ft-switch-title">Ցերեկ ու գիշեր</span>
              <span class="ft-switch-sub">Ցերեկը՝ 07։00–19։00 Երևանի ժամով</span>
            </span>
            <select id="gen-theme">
              <option value="auto">Ավտոմատ</option>
              <option value="light">Ցերեկ</option>
              <option value="dark">Գիշեր</option>
            </select>
          </label>
          <div class="ft-switch-row">
            <div class="ft-switch-text">
              <div class="ft-switch-title">Անիմացիա</div>
              <div class="ft-switch-sub">Ֆոնի և տոհմածառի շարժում</div>
            </div>
            <label class="ft-switch">
              <input id="animToggle" aria-label="Անիմացիա" type="checkbox">
              <span class="ft-slider"></span>
            </label>
          </div>
        </div>
        <hr class="sep" style="margin:12px 0;">
        <h3>Ճյուղերի գույներ</h3>
        <div id="colors-list" class="colors-list"></div>
        <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" id="c-save" class="btn primary">Պահել գույները</button>
        </div>
      </div>
    `;

    const list = p.querySelector("#colors-list");
    const theme = p.querySelector("#gen-theme");
    theme.value = window.FTTheme?.choice || "auto";
    theme.addEventListener("change", () => window.FTTheme.set(theme.value));
    const BGP_KEY = "ft_bg_preset_v1";
    const ANIM_KEY = "ft_anim_on";

    function applyBgPreset(){
      const v = String(localStorage.getItem(BGP_KEY) || "1");
      p.querySelectorAll(".bgp").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.bgp === v)));
      if(typeof window.FT_applyBgPreset === "function") window.FT_applyBgPreset();
    }
    p.querySelectorAll(".bgp").forEach(btn => {
      btn.addEventListener("click", () => {
        localStorage.setItem(BGP_KEY, btn.getAttribute("data-bgp") || "1");
        applyBgPreset();
      });
    });

    function applyAnim(){
      const on = (localStorage.getItem(ANIM_KEY) ?? "1") !== "0";
      document.documentElement.classList.toggle("anim-off", !on);
      const t = p.querySelector("#animToggle");
      if(t) t.checked = on;
    }
    p.querySelector("#animToggle")?.addEventListener("change", (e) => {
      localStorage.setItem(ANIM_KEY, e.target.checked ? "1" : "0");
      applyAnim();
    });
    applyAnim();
    applyBgPreset();

    function render(){
      const people = getPeople();
      const cur = getBranches();
      const map = new Map(cur.map(b => [b.clan, b]));
      for(const per of people){
        const clan = (per?.clan || "").trim();
        if(clan && !map.has(clan)){
          map.set(clan, { clan, name: per.name || clan, color: "#55C9A5" });
        }
      }
      list.replaceChildren();
      const branches = [...map.values()].sort((a, b) => (a.name || a.clan).localeCompare(b.name || b.clan));
      p.querySelector("#c-save").hidden = !branches.length;
      if(!branches.length){
        const empty = document.createElement("div");
        empty.className = "set-note";
        empty.textContent = "Առաջին ճյուղը ստեղծելու համար տոհմածառի հիմնադրին երեխա ավելացրեք։";
        list.appendChild(empty);
        return;
      }
      for(const b of branches){
        const row = document.createElement("div");
        row.className = "color-row";
        const left = document.createElement("div");
        left.className = "color-left";
        const dot = document.createElement("div");
        dot.className = "dot";
        dot.style.background = b.color || "#55C9A5";
        const meta = document.createElement("div");
        meta.className = "meta";
        const nm = document.createElement("div");
        nm.className = "nm";
        nm.textContent = b.name || b.clan;
        meta.append(nm);
        left.append(dot, meta);

        const inp = document.createElement("input");
        inp.className = "color-input";
        inp.type = "color";
        inp.value = /^#[0-9a-f]{6}$/i.test(b.color || "") ? b.color : "#55C9A5";
        inp.dataset.clan = b.clan;
        inp.setAttribute("aria-label", nm.textContent);
        inp.addEventListener("input", () => { dot.style.background = inp.value; });
        row.append(left, inp);
        list.appendChild(row);
      }
    }

    p.querySelector("#c-save").addEventListener("click", () => {
      const cur = getBranches();
      const map = new Map(cur.map(x => [x.clan, x]));
      p.querySelectorAll(".color-input").forEach(inp => {
        const clan = inp.dataset.clan;
        if(!clan) return;
        if(map.has(clan)) map.get(clan).color = inp.value;
        else map.set(clan, { clan, name: clan, color: inp.value });
      });
      saveBranches([...map.values()]);
      toast("Գույները պահվեցին ✅");
      render();
    });

    p._refresh = render;
    render();
    return p;
  }

  function buildPrefsPanel(){
    const p = document.createElement("div");
    p.className = "set-panel hidden";
    p.dataset.panel = "settings";
    p.innerHTML = `
      <div class="set-box">
        <h3>Ցուցադրման կարգավորումներ</h3>
        <div class="ft-switch-list" style="margin-top:10px;">
          <div class="ft-switch-row">
            <div class="ft-switch-text">
              <div class="ft-switch-title">Ժամացույց</div>
              <div class="ft-switch-sub">Ցուցադրել ժամացույցը էկրանին</div>
            </div>
            <label class="ft-switch">
              <input id="pref-show-clock" type="checkbox">
              <span class="ft-slider"></span>
            </label>
          </div>
          <div class="ft-switch-row">
            <div class="ft-switch-text">
              <div class="ft-switch-title">Ճյուղերի ցանկ</div>
              <div class="ft-switch-sub">Ցուցակը ցույց տալ ձախ կողմում</div>
            </div>
            <label class="ft-switch">
              <input id="pref-show-legend" type="checkbox">
              <span class="ft-slider"></span>
            </label>
          </div>
        </div>
      </div>
    `;
    const ckClock = p.querySelector("#pref-show-clock");
    const ckLegend = p.querySelector("#pref-show-legend");

    function sync(){
      if(ckClock) ckClock.checked = window.FTDesktopUI?.getShowClock ? window.FTDesktopUI.getShowClock() : (localStorage.getItem("ft_desktop_showClock") !== "0");
      if(ckLegend) ckLegend.checked = localStorage.getItem("ft_ui_showLegend") !== "0";
    }
    ckClock?.addEventListener("change", () => {
      const on = !!ckClock.checked;
      if(window.FTDesktopUI?.setShowClock) window.FTDesktopUI.setShowClock(on);
      else localStorage.setItem("ft_desktop_showClock", on ? "1" : "0");
    });
    ckLegend?.addEventListener("change", () => {
      const on = !!ckLegend.checked;
      window.FTUI.setShowLegend(on);
    });
    p._refresh = sync;
    sync();
    return p;
  }

  function buildBackupPanel(){
    const p = document.createElement("div");
    p.className = "set-panel hidden";
    p.dataset.panel = "backup";
    const isAdminUser = String(getSession()?.role || "").toLowerCase() === "admin";
    p.innerHTML = `
      <div class="set-box">
        <h3>Պահուստային պատճեն</h3>
        <div class="set-note">Արտահանեք կամ վերականգնեք ձեր ընտանիքի ամբողջ տոհմածառը։</div>
        <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" id="set-export" class="btn primary">Ներբեռնել պատճենը</button>
          <a class="btn" href="/gen/backup.html">Բացել պահուստի էջը</a>
        </div>
        <div style="margin-top:12px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <input id="set-import-file" class="inp" type="file" accept="application/json,.json">
          <button type="button" id="set-import" class="btn danger">Վերականգնել ֆայլից</button>
          <span id="impStatus" class="pill"></span>
        </div>
        <div class="set-note" style="margin-top:8px;">Վերականգնումը կփոխարինի ձեր ընթացիկ տոհմածառը։</div>
      </div>
      ${isAdminUser ? `
      <div class="set-box" style="margin-top:14px;">
        <h3>${escH(t("updateNotifyAdminTitle"))}</h3>
        <div class="set-note">${escH(t("updateNotifyAdminDesc"))}</div>
        <div style="margin-top:10px;display:grid;gap:8px;">
          <input id="set-upd-msg" class="inp" type="text" maxlength="200" placeholder="${escH(t("updatePreparingBanner"))}"/>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <button type="button" id="set-upd-send" class="btn primary">${escH(t("updateNotifyBtn"))}</button>
            <button type="button" id="set-upd-clear" class="btn">${escH(t("updateNotifyClearBtn"))}</button>
          </div>
        </div>
      </div>
      ` : ""}
    `;

    const updMsg = p.querySelector("#set-upd-msg");
    p.querySelector("#set-upd-send")?.addEventListener("click", async () => {
      if (!window.FTUpdateWatch?.announce) return;
      try {
        await window.FTUpdateWatch.announce(updMsg?.value?.trim() || undefined, 5);
        toast(t("updateNotifySent"));
      } catch (e) {
        toast(e?.message || "Չհաջողվեց ուղարկել ծանուցումը։");
      }
    });
    p.querySelector("#set-upd-clear")?.addEventListener("click", async () => {
      if (!window.FTUpdateWatch?.clear) return;
      try {
        await window.FTUpdateWatch.clear();
        toast(t("updateNotifyCleared"));
      } catch (e) {
        toast(e?.message || "Չհաջողվեց հանել ծանուցումը։");
      }
    });

    const btnExport = p.querySelector("#set-export");
    const fileInp = p.querySelector("#set-import-file");
    const btnImport = p.querySelector("#set-import");
    const status = p.querySelector("#impStatus");
    p.syncImport = () => {
      const locked = window.FTLayout?.getMode() === "radial";
      if (fileInp) fileInp.disabled = locked;
      if (btnImport) btnImport.disabled = locked;
    };
    p.syncImport();

    btnExport?.addEventListener("click", async () => {
      try{
        const res = await window.FTUsers.exportBackup();
        const backup = res.backup;
        const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `royalarm-gen-backup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
        if(status) status.textContent = `Ներբեռնվել է (${backup.data.people.length})`;
        toast("Պահուստը ներբեռնվեց ✅");
      }catch(e){
        toast(e?.message || "Չհաջողվեց արտահանել");
      }
    });

    btnImport?.addEventListener("click", async () => {
      if (window.FTLayout?.getMode() === "radial") return;
      const file = fileInp?.files?.[0];
      if(!file) return toast("Ընտրեք .json պահուստային ֆայլը");
      if(!confirm("Փոխարինե՞լ ձեր հաշվի տոհմածառը ընտրված ֆայլով։")) return;
      if(status) status.textContent = "Վերականգնվում է…";
      try{
        const obj = JSON.parse(await file.text());
        const res = await window.FTUsers.restoreBackup(obj);
        if(status) status.textContent = `OK (${res.restored})`;
        toast(`Վերականգնվեց ✅ (${res.restored} անձ)`);
        setTimeout(() => location.reload(), 400);
      }catch(e){
        if(status) status.textContent = "Սխալ";
        toast(e?.message || "Անվավեր պահուստային ֆայլ");
      }finally{
        if(fileInp) fileInp.value = "";
      }
    });
    return p;
  }

  function buildHelpPanel(){
    const p = document.createElement("div");
    p.className = "set-panel hidden";
    p.dataset.panel = "help";
    p.innerHTML = `
      <div class="set-box">
        <h3>Օգնություն</h3>
        <ul style="margin:8px 0 0;padding-left:18px;line-height:1.7;font-size:13px;">
          <li>Սեղմեք ցանկացած անձի վրա՝ բացելու համար նրա քարտը (տարիք, ծնողներ, կին/ամուսին, երեխաներ, թոռներ և ծոռներ)։</li>
          <li><b>+ Որդի / + Դուստր / + Կին</b>՝ ավելացրեք ժառանգներ կամ ամուսնական զույգ՝ ճիշտ կապերով։</li>
          <li><b>⋯ Այլ գործողություններ</b>՝ ավելացրեք նախնի, հայր, մայր կամ փոխեք ազգակցական կապերը։</li>
          <li><b>Փնտրել / Վիճակագրություն</b>՝ գտնվում են վերևի աջ անկյունի պրոֆիլի ցանկում։</li>
          <li>Փակելու համար սեղմեք Esc։</li>
        </ul>
      </div>
    `;
    return p;
  }

  function escH(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
  }

  function genStrongPassword(len = 14) {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$";
    const buf = new Uint8Array(len);
    (window.crypto || crypto).getRandomValues(buf);
    let out = "";
    for (let i = 0; i < len; i += 1) out += chars[buf[i] % chars.length];
    return out;
  }

  function copyCredsText(text) {
    if (navigator.clipboard?.writeText) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => false);
    }
    return Promise.resolve(false);
  }

  function buildCollaboratorsPanel(){
    const p = document.createElement("div");
    p.className = "set-panel hidden";
    p.dataset.panel = "collaborators";

    let items = [];
    let busy = false;
    let lastSecret = null;

    function branchList() {
      const K = window.FTKinship;
      const people = getPeople();
      const branches = getBranches();
      const savedRoot = window.FTAppState?.getRootId?.() || null;
      return K?.computeTreeStats ? (K.computeTreeStats(people, branches, savedRoot)?.branches || []) : [];
    }

    p.innerHTML = `
      <div class="set-box">
        <h3>${escH(t("collabTitle"))}</h3>
        <div class="set-note">${escH(t("collabSubtitle"))}</div>

        <div id="cu-secret" class="cu-secret hidden" role="region" aria-live="polite">
          <div class="cu-secret-head">
            <strong>${escH(t("collabCreatedTitle"))}</strong>
            <button type="button" id="cu-copy-creds" class="btn primary">${escH(t("collabCopyCreds"))}</button>
          </div>
          <div class="set-note" style="margin-top:6px;">${escH(t("collabOnceNote"))}</div>
          <div class="cu-creds-box">
            <div><span>Մուտք / URL</span><code id="cu-sec-url"></code></div>
            <div><span>Մուտքանուն</span><code id="cu-sec-user"></code></div>
            <div><span>Գաղտնաբառ</span><code id="cu-sec-pass"></code></div>
          </div>
        </div>

        <form id="cu-form" class="cu-form" autocomplete="off">
          <div class="cu-form-head">+ ${escH(t("collabNew"))}</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;">
            <label style="display:grid;gap:5px;font-size:12.5px;color:var(--muted);">
              <span>${escH(t("collabFullName"))}</span>
              <input id="cu-fullname" class="inp" type="text" maxlength="120" required placeholder="Օր․ Արամ Դանիելյան" />
            </label>
            <label style="display:grid;gap:5px;font-size:12.5px;color:var(--muted);">
              <span>${escH(t("collabUsername"))}</span>
              <input id="cu-username" class="inp" type="text" maxlength="32" required autocomplete="off" spellcheck="false" pattern="[A-Za-z0-9._-]{3,32}" placeholder="aram.danielyan" />
            </label>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin-top:10px;">
            <label style="display:grid;gap:5px;font-size:12.5px;color:var(--muted);">
              <span>${escH(t("collabPassword"))}</span>
              <div style="display:flex;gap:6px;">
                <input id="cu-password" class="inp" type="text" maxlength="128" minlength="10" required autocomplete="off" spellcheck="false" style="flex:1;min-width:0;" />
                <button type="button" id="cu-gen-pass" class="btn">${escH(t("collabGenPass"))}</button>
              </div>
            </label>
            <label style="display:grid;gap:5px;font-size:12.5px;color:var(--muted);">
              <span>Հասանելիության շրջանակ</span>
              <select id="cu-scope" class="inp"></select>
            </label>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin-top:10px;align-items:end;">
            <div>
              <div style="font-size:12.5px;color:var(--muted);margin-bottom:5px;">Մուտքի դեր</div>
              <div class="cu-role-pills">
                <label class="cu-role-pill">
                  <input type="radio" name="cu-role" value="view" checked />
                  <span>${escH(t("collabRoleView"))}</span>
                </label>
                <label class="cu-role-pill">
                  <input type="radio" name="cu-role" value="edit" />
                  <span>${escH(t("collabRoleEdit"))}</span>
                </label>
              </div>
            </div>
            <label style="display:grid;gap:5px;font-size:12.5px;color:var(--muted);">
              <span>Ժամկետ</span>
              <select id="cu-days" class="inp">
                <option value="7">7 օր</option>
                <option value="30" selected>30 օր</option>
                <option value="90">90 օր</option>
                <option value="0">Անժամկետ</option>
              </select>
            </label>
          </div>

          <div style="margin-top:12px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            <button type="submit" id="cu-create" class="btn primary">${escH(t("collabCreateBtn"))}</button>
            <span id="cu-status" class="set-note"></span>
          </div>
        </form>

        <div class="cu-list-head">
          <span>${escH(t("collabActive"))}</span>
          <span id="cu-count" class="pill">0 / 10</span>
        </div>
        <div id="cu-list" class="cu-list"></div>
      </div>
    `;

    const form = p.querySelector("#cu-form");
    const fullInp = p.querySelector("#cu-fullname");
    const userInp = p.querySelector("#cu-username");
    const passInp = p.querySelector("#cu-password");
    const genBtn = p.querySelector("#cu-gen-pass");
    const scopeSel = p.querySelector("#cu-scope");
    const daysSel = p.querySelector("#cu-days");
    const createBtn = p.querySelector("#cu-create");
    const statusEl = p.querySelector("#cu-status");
    const countEl = p.querySelector("#cu-count");
    const listEl = p.querySelector("#cu-list");
    const secretBox = p.querySelector("#cu-secret");
    const secUrlEl = p.querySelector("#cu-sec-url");
    const secUserEl = p.querySelector("#cu-sec-user");
    const secPassEl = p.querySelector("#cu-sec-pass");
    const copyBtn = p.querySelector("#cu-copy-creds");

    if (passInp && !passInp.value) passInp.value = genStrongPassword();

    function fillScopeSelect(sel, chosenKey) {
      if (!sel) return;
      const list = branchList();
      const opts = ['<option value="">Ամբողջ տոհմածառը</option>'];
      for (const b of list) {
        opts.push(`<option value="${escH(b.key)}" data-name="${escH(b.name)}">${escH(b.name)} (${b.total})</option>`);
      }
      if (chosenKey && !list.some((b) => b.key === chosenKey)) {
        opts.push(`<option value="${escH(chosenKey)}">${escH(chosenKey)}</option>`);
      }
      sel.innerHTML = opts.join("");
      sel.value = chosenKey || "";
    }

    function showSecret(username, password) {
      const loginUrl = `${location.origin}/login`;
      lastSecret = `${loginUrl}\nՄուտքանուն: ${username}\nԳաղտնաբառ: ${password}`;
      if (secUrlEl) secUrlEl.textContent = loginUrl;
      if (secUserEl) secUserEl.textContent = username;
      if (secPassEl) secPassEl.textContent = password;
      secretBox?.classList.remove("hidden");
    }

    function fmtDate(ts) {
      if (!ts) return "";
      try { return new Date(ts).toLocaleDateString(); } catch { return ""; }
    }

    function renderCards() {
      if (countEl) countEl.textContent = `${items.length} / 10`;
      if (!listEl) return;
      if (!items.length) {
        listEl.innerHTML = `<div class="set-note">${escH(t("collabEmpty"))}</div>`;
        return;
      }
      const list = branchList();
      listEl.innerHTML = "";
      for (const c of items) {
        const card = document.createElement("div");
        const inactive = c.disabled || c.expired;
        card.className = "cu-card" + (inactive ? " is-paused" : "");
        const statusCls = c.expired ? "is-exp" : c.disabled ? "is-off" : "is-on";
        const statusTxt = c.expired ? t("collabStatusExpired") : c.disabled ? t("collabStatusPaused") : t("collabStatusActive");
        const roleCls = c.role === "edit" ? "is-edit" : "is-view";
        const roleTxt = c.role === "edit" ? t("collabRoleEdit") : t("collabRoleView");
        const scopeTxt = c.scopeName || c.scopeClan || "Ամբողջ տոհմածառը";
        const expTxt = c.expiresAt ? `Մինչև ${fmtDate(c.expiresAt)}` : "Անժամկետ";
        const loginTxt = c.lastLoginAt ? `Մուտք՝ ${fmtDate(c.lastLoginAt)}` : "Դեռ չի մտել";

        const scopeOpts = ['<option value="">Ամբողջ ծառը</option>'];
        for (const b of list) {
          scopeOpts.push(`<option value="${escH(b.key)}" data-name="${escH(b.name)}">${escH(b.name)}</option>`);
        }
        if (c.scopeClan && !list.some((b) => b.key === c.scopeClan)) {
          scopeOpts.push(`<option value="${escH(c.scopeClan)}" data-name="${escH(scopeTxt)}">${escH(scopeTxt)}</option>`);
        }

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
            <span>Շրջանակ՝ <b>${escH(scopeTxt)}</b></span>
            <span>•</span>
            <span>${escH(expTxt)}</span>
            <span>•</span>
            <span>${escH(loginTxt)}</span>
          </div>
          <div class="cu-card-controls">
            <select class="cu-row-role" aria-label="Role">
              <option value="view">${escH(t("collabRoleView"))}</option>
              <option value="edit">${escH(t("collabRoleEdit"))}</option>
            </select>
            <select class="cu-row-scope" aria-label="Scope">${scopeOpts.join("")}</select>
            <button type="button" class="btn" data-act="toggle">${escH(c.disabled ? t("collabEnable") : t("collabPause"))}</button>
            <button type="button" class="btn" data-act="reset">${escH(t("collabResetPass"))}</button>
            <button type="button" class="btn danger" data-act="revoke">${escH(t("collabDelete"))}</button>
          </div>
        `;

        const roleSelRow = card.querySelector(".cu-row-role");
        const scopeSelRow = card.querySelector(".cu-row-scope");
        if (roleSelRow) roleSelRow.value = c.role === "edit" ? "edit" : "view";
        if (scopeSelRow) scopeSelRow.value = c.scopeClan || "";

        roleSelRow?.addEventListener("change", async () => {
          await runManage({ action: "update", slot: c.slot, role: roleSelRow.value === "edit" ? "edit" : "view" });
        });
        scopeSelRow?.addEventListener("change", async () => {
          const val = scopeSelRow.value || null;
          const nm = val ? (scopeSelRow.selectedOptions?.[0]?.dataset?.name || scopeSelRow.selectedOptions?.[0]?.textContent || val) : null;
          await runManage({ action: "update", slot: c.slot, scopeClan: val, scopeName: nm });
        });
        card.querySelector('[data-act="toggle"]')?.addEventListener("click", async () => {
          await runManage({ action: "update", slot: c.slot, disabled: !c.disabled });
        });
        card.querySelector('[data-act="reset"]')?.addEventListener("click", async () => {
          const suggested = genStrongPassword();
          const nextPass = prompt(`Նոր գաղտնաբառ @${c.username} հաշվի համար (առնվազն 10 նիշ).`, suggested);
          if (nextPass === null) return;
          if (nextPass.length < 10) return toast("Գաղտնաբառը պետք է լինի առնվազն 10 նիշ։");
          const res = await runManage({ action: "reset_password", slot: c.slot, password: nextPass });
          if (res?.ok) {
            showSecret(c.username, nextPass);
            toast("Գաղտնաբառը թարմացվեց ✅");
          }
        });
        card.querySelector('[data-act="revoke"]')?.addEventListener("click", async () => {
          if (!confirm(`Հեռացնե՞լ @${c.username} օգտատիրոջ մուտքը։ Նրա ակտիվ session-ը անմիջապես կփակվի։`)) return;
          await runManage({ action: "revoke", slot: c.slot });
          toast("Օգտատերը հեռացվեց ✅");
        });

        listEl.appendChild(card);
      }
    }

    async function loadList() {
      if (!window.FTUsers?.listCollaborators) return;
      if (statusEl) statusEl.textContent = "Բեռնվում է…";
      try {
        const res = await window.FTUsers.listCollaborators();
        items = Array.isArray(res?.collaborators) ? res.collaborators : [];
        if (statusEl) statusEl.textContent = "";
        renderCards();
      } catch (err) {
        if (statusEl) statusEl.textContent = err?.message || "Չհաջողվեց բեռնել";
      }
    }

    async function runManage(payload) {
      if (busy || !window.FTUsers?.manageCollaborators) return null;
      busy = true;
      if (createBtn) createBtn.disabled = true;
      if (statusEl) statusEl.textContent = "Պահպանվում է…";
      try {
        const res = await window.FTUsers.manageCollaborators(payload);
        items = Array.isArray(res?.collaborators) ? res.collaborators : items;
        if (statusEl) statusEl.textContent = "";
        renderCards();
        return res;
      } catch (err) {
        const msg = err?.message || "Գործողությունը չհաջողվեց";
        if (statusEl) statusEl.textContent = msg;
        toast(msg);
        return null;
      } finally {
        busy = false;
        if (createBtn) createBtn.disabled = false;
      }
    }

    genBtn?.addEventListener("click", () => {
      if (passInp) passInp.value = genStrongPassword();
    });

    copyBtn?.addEventListener("click", async () => {
      if (!lastSecret) return;
      const ok = await copyCredsText(lastSecret);
      if (ok) toast("Տվյալները պատճենվեցին ✅");
      else prompt("Պատճենեք մուտքի տվյալները.", lastSecret);
    });

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fullName = String(fullInp?.value || "").trim();
      const username = String(userInp?.value || "").trim();
      const password = String(passInp?.value || "");
      const role = form.querySelector('input[name="cu-role"]:checked')?.value === "edit" ? "edit" : "view";
      const days = Number(daysSel?.value || 30);
      const scopeClan = scopeSel?.value ? scopeSel.value : null;
      const scopeName = scopeClan ? (scopeSel.selectedOptions?.[0]?.dataset?.name || scopeClan) : null;
      if (!fullName || !username) return toast("Լրացրեք անունը և մուտքանունը։");
      if (password.length < 10) return toast("Գաղտնաբառը պետք է լինի առնվազն 10 նիշ։");

      const res = await runManage({
        action: "create",
        fullName,
        username,
        password,
        role,
        days: [0, 7, 30, 90].includes(days) ? days : 30,
        scopeClan,
        scopeName,
      });
      if (res?.ok) {
        showSecret(res.collaborator?.username || username.toLowerCase(), password);
        if (fullInp) fullInp.value = "";
        if (userInp) userInp.value = "";
        if (passInp) passInp.value = genStrongPassword();
        toast("Օգտատերը ստեղծվեց ✅");
      }
    });

    p._refresh = () => {
      fillScopeSelect(scopeSel, scopeSel?.value || "");
      loadList();
    };
    p._refreshLineages = () => {
      fillScopeSelect(scopeSel, scopeSel?.value || "");
      renderCards();
    };
    fillScopeSelect(scopeSel, "");
    return p;
  }

  function buildAuthorPanel(){
    const p = document.createElement("div");
    p.className = "set-panel hidden";
    p.dataset.panel = "author";
    p.innerHTML = `
      <div class="set-box">
        <h3>Հեղինակ • RoyalArm GEN</h3>
        <p style="line-height:1.65;font-size:13.5px;">
          Հեղինակ՝ <b>Սիփան Դանիելյան</b> (<b>RoyalArm</b>)։
          RoyalArm էկոհամակարգի մասնավոր տոհմածառի հարթակ՝ ձեր ընտանիքի պատմությունը գրանցելու և պահպանելու համար։
        </p>
        <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
          <a class="btn" href="https://www.royalarm.uk/" target="_blank" rel="noopener">royalarm.uk ↗</a>
          <button class="btn" type="button" data-open-help>Օգնություն</button>
        </div>
      </div>
    `;
    return p;
  }

  function boot(){
    const s = getSession();
    if(!s) return;
    const isOwner = s.id !== "share" && s.accessType !== "collaborator" && s.role !== "viewer" && !s.accessRole;
    const modal = document.getElementById("usersModal");
    if(!modal) return;
    const card = modal.querySelector(".modal-card");
    if(!card || card.dataset.settingsReady === "1") return;
    card.dataset.settingsReady = "1";


    const wrap = document.createElement("div");
    wrap.className = "set-wrap";

    const tabs = document.createElement("div");
    tabs.className = "set-tabs";
    tabs.innerHTML = `
      <button type="button" class="set-tab active" data-tab="colors">${t("tabAppearance")}</button>
      <button type="button" class="set-tab" data-tab="lineage">${t("tabLineage")}</button>
      <button type="button" class="set-tab" data-tab="settings">${t("tabDisplay")}</button>
      <button type="button" class="set-tab" data-tab="print">${t("tabPrint")}</button>
      ${isOwner ? `<button type="button" class="set-tab" data-tab="collaborators">${t("tabCollaborators")}</button>` : ""}
      ${isOwner ? `<button type="button" class="set-tab" data-tab="backup">${t("tabBackup")}</button>` : ""}
      <button type="button" class="set-tab" data-tab="help">${t("tabHelp")}</button>
      <button type="button" class="set-tab" data-tab="author">${t("tabAuthor")}</button>
    `;

    const icons = {
      print: "M6 8V3h12v5M6 18H3V8h18v10h-3M6 14h12v7H6zM17 11h1",
      colors: "M12 2a10 10 0 1 0 0 20c3 0 3-3 2-4.5S14 14 16 14h2c6 0 5-12-6-12Z M7 11h.5 M10 7h.5 M15 7h.5 M18 10h.5",
      lineage: "M12 3a3 3 0 1 0 0 6 3 3 0 1 0 0-6ZM5 17a2.5 2.5 0 1 0 0 5 2.5 2.5 0 1 0 0-5ZM19 17a2.5 2.5 0 1 0 0 5 2.5 2.5 0 1 0 0-5ZM12 9v4M5 17v-2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2",
      settings: "M4 4h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM12 18v3m-5 0h10",
      collaborators: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
      backup: "M3 3h18v5H3zM5 8v12h14V8m-9 4h4",
      help: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 5 2.2c-1 .8-2 1-2 3M12 17h.1",
      author: "M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0"
    };
    for (const tab of tabs.children) {
      tab.setAttribute("aria-pressed", String(tab.classList.contains("active")));
      tab.insertAdjacentHTML("afterbegin", '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + icons[tab.dataset.tab] + '"/></svg>');
    }
    const panels = document.createElement("div");
    panels.className = "set-panels";

    const pColors = buildColorsPanel();
    const pLineage = buildLineagePanel();
    const pPrefs = buildPrefsPanel();
    const pCollaborators = isOwner ? buildCollaboratorsPanel() : null;
    const pBackup = isOwner ? buildBackupPanel() : null;
    const pHelp = buildHelpPanel();
    const pAuthor = buildAuthorPanel();
    const pPrint = window.FTPrintPanel();
    panels.append(pColors, pLineage, pPrefs, pPrint);
    if (pCollaborators) panels.append(pCollaborators);
    if (pBackup) panels.append(pBackup);
    panels.append(pHelp, pAuthor);
    for (const row of panels.querySelectorAll(".ft-switch-row")) {
      row.querySelector("input,select")?.setAttribute("aria-label", row.querySelector(".ft-switch-title").textContent);
    }

    pAuthor.querySelector("[data-open-help]").addEventListener("click", () => {
      tabs.querySelector('[data-tab="help"]').click();
    });
    wrap.append(tabs, panels);

    card.appendChild(wrap);
    new MutationObserver(() => {
      if (modal.classList.contains("hidden")) {
        pPrint._clear();
        document.getElementById("profile-toggle")?.focus();
      } else {
        if (!pPrint.classList.contains("hidden")) pPrint._refresh();
        if (!pLineage.classList.contains("hidden")) pLineage._refresh?.();
        pBackup?.syncImport();
        tabs.querySelector(".active")?.focus();
      }
    }).observe(modal, {attributes:true, attributeFilter:["class"]});
    modal.addEventListener("keydown", e => {
      if (e.key !== "Tab") return;
      const controls = [...card.querySelectorAll("button, input, select, a[href]")].filter(el => !el.disabled && el.getClientRects().length);
      const first = controls[0], last = controls.at(-1);
      if (document.activeElement === (e.shiftKey ? first : last)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    });

    tabs.addEventListener("click", (e) => {
      const b = e.target.closest(".set-tab");
      if(!b) return;
      const tab = b.dataset.tab;
      for (const x of tabs.children) {
        x.classList.toggle("active", x === b);
        x.setAttribute("aria-pressed", String(x === b));
      }
      panels.scrollTop = 0;
      panels.querySelectorAll(".set-panel").forEach(p => p.classList.toggle("hidden", p.dataset.panel !== tab));
      if(tab === "print") pPrint._refresh();
      else pPrint._clear();
      if(tab === "colors") pColors._refresh?.();
      if(tab === "backup") pBackup?.syncImport();
      if(tab === "lineage") pLineage._refresh?.();
      if(tab === "settings") pPrefs._refresh?.();
      if(tab === "collaborators") pCollaborators?._refresh?.();
    });

    const tabLabelKeys = {
      print: "tabPrint",
      colors: "tabAppearance",
      lineage: "tabLineage",
      settings: "tabDisplay",
      collaborators: "tabCollaborators",
      backup: "tabBackup",
      help: "tabHelp",
      author: "tabAuthor",
    };
    window.FTSettingsUI.openTab = (tabName) => {
      const btn = tabs.querySelector(`.set-tab[data-tab="${tabName}"]`);
      if (!btn) return false;
      modal.classList.remove("hidden");
      btn.click();
      return true;
    };
    window.FTSettingsUI.refresh = () => {
      for (const tab of tabs.children) {
        const key = tabLabelKeys[tab.dataset.tab];
        if (!key) continue;
        const svg = tab.querySelector("svg");
        tab.textContent = t(key);
        if (svg) tab.prepend(svg);
      }
      pColors._refresh?.();
      pLineage._refresh?.();
      pPrefs._refresh?.();
      pCollaborators?._refreshLineages?.();
    };
    window.addEventListener("ft:people", () => { pColors._refresh?.(); pLineage._refresh?.(); pCollaborators?._refreshLineages?.(); });
    window.addEventListener("ft:branches", () => { pColors._refresh?.(); pLineage._refresh?.(); pCollaborators?._refreshLineages?.(); });
  }

  window.FTSettingsUI = { boot, refresh: () => {}, openTab: () => false };
  if(document.readyState !== "loading") boot();
  else document.addEventListener("DOMContentLoaded", boot, { once: true });
  window.addEventListener("ft:session", boot);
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
/* === js/tree.js === */
/* assets/js/tree.js
   "radial" is the saved value of the Tree tab. Fan uses FTRadial,
   Tree uses FTBotanical, and Scheme and Roots share portrait cards.
*/
(function () {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const el = (t) => document.createElementNS(NS, t);
  const tr = (k, ...a) => (window.FTI18N?.t ? window.FTI18N.t(k, ...a) : k);

  const LAYOUT_KEY = "ft_tree_layout_v2";
  const { width, height, step: GAP_Y, partnerStep: SPOUSE_GAP } = window.FTScheme;
  const CARD_BOTTOM = height / 2;
  const SHIFT = { x: 340, y: 520 };
  window.FT_TREE_SHIFT = { ...SHIFT, rowHeight: GAP_Y };

  let repaintOak, switchingPerson;
  const botanical = window.FTBotanical.createState();
  const collapsedSet = new Set();
  let autoCollapsedForRoot = null;
  let foldableIds = [];
  let activeBranchFilter = null; // founderId or null
  let viewOnlyBranchKey = null; // strict view-only lineage key or null
  let pinnedLoadedFor = null; // track which userId's saved pin was restored
  let userSelectedLayout = null;
  try {
    const saved = localStorage.getItem(LAYOUT_KEY);
    if (saved === "radial" || saved === "fan" || saved === "scheme" || saved === "roots") userSelectedLayout = saved;
  } catch {}

  function pinnedLineageStorageKey() {
    const sess = window.FTAppState?.getSession?.() || null;
    const uid = sess?.user?.id || sess?.userId || sess?.id || "default";
    return `ft_pinned_lineage_v1_${String(uid)}`;
  }
  function loadPinnedLineage() {
    if (document.body?.dataset?.shareMode) return null;
    try { return localStorage.getItem(pinnedLineageStorageKey()) || null; } catch { return null; }
  }
  function savePinnedLineage(key) {
    if (document.body?.dataset?.shareMode) return;
    try {
      const k = pinnedLineageStorageKey();
      if (key) localStorage.setItem(k, String(key));
      else localStorage.removeItem(k);
    } catch {}
  }

  const pickPhoto = (p) => String((p && (p.photoUrl || p.photo || p.avatar || p.image || p.img)) || "").trim();
  const resolvePhotoUrl = (url) => {
    const u = String(url || "").trim();
    if (!u) return "";
    try { return new URL(u, window.location.href).href; } catch { return u; }
  };

  const splitName2 = (name) => {
    const s = String(name || "").trim();
    if (!s) return ["", ""];
    const parts = s.split(/\s+/).filter(Boolean);
    return [parts[0] || "", parts.slice(1).join(" ")];
  };

  const measureCtx = document.createElement("canvas").getContext("2d");
  function fitName(value, type, maxW = width - 18) {
    measureCtx.font = (type === "given-name" ? "700 15px" : "500 13px") + " system-ui, sans-serif";
    const fits = (s) => measureCtx.measureText(s).width <= maxW;
    if (fits(value)) return value;
    let short = value;
    while (short && !fits(short + "…")) short = short.slice(0, -1);
    return short + "…";
  }

  function addText(parent, cls, y, value, x = 0, anchor = "middle") {
    const text = el("text");
    text.setAttribute("class", cls);
    text.setAttribute("text-anchor", anchor);
    text.setAttribute("dominant-baseline", "central");
    if (x) text.setAttribute("x", String(x));
    text.setAttribute("y", String(y));
    text.textContent = value;
    parent.appendChild(text);
    return text;
  }

  function getLayoutMode(totalPlaced) {
    if (userSelectedLayout) return userSelectedLayout;
    return totalPlaced >= 40 ? "radial" : "scheme";
  }

  function setLayoutMode(mode) {
    if (mode !== "radial" && mode !== "fan" && mode !== "scheme" && mode !== "roots") return;
    if (mode === getLayoutMode(window.FT_LAST_COUNT)) return;
    const selected = window.FTAppSelectedPerson;
    const showPanel = selected && !document.getElementById("panel")?.classList.contains("hidden");
    window.FTAppUI?.panel?.closeContextMenu?.();
    switchingPerson = selected?.id != null ? String(selected.id) : null;
    userSelectedLayout = mode;
    try { localStorage.setItem(LAYOUT_KEY, mode); } catch {}
    try {
      window.FTApp?.redraw?.();
      if (switchingPerson && window.FT_NODE_POS?.has(switchingPerson)) {
        window.FTApp.focusPerson(switchingPerson);
        if (showPanel) window.FTAppUI.panel.open(selected, window.FTAppState.getPeople());
      } else if (showPanel) {
        window.FTAppUI.panel.close();
      }
    } finally {
      switchingPerson = null;
    }
  }

  function syncLayoutUi(totalPlaced = window.FT_LAST_COUNT || 0) {
    const mode = getLayoutMode(totalPlaced);
    const bar = document.getElementById("tree-layout-bar");
    if (!bar) return;
    bar.querySelectorAll("[data-layout]").forEach((btn) => {
      const on = btn.getAttribute("data-layout") === mode;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    const expBtn = document.getElementById("btn-expand-toggle");
    if (expBtn) {
      const showExp = mode === "radial" ? botanical.hasBranches : (mode === "scheme" || mode === "roots") && foldableIds.length > 0;
      expBtn.hidden = !showExp;
      if (showExp) {
        const isAllOpen = mode === "radial" ? botanical.allOpen : collapsedSet.size === 0;
        expBtn.textContent = tr(isAllOpen ? "collapseAll" : "expandAll");
      }
    }
  }

  function updateUnlinkedUi(unlinked, state) {
    window.FT_UNLINKED_PEOPLE = unlinked;
    const panel = document.getElementById("unlinked-panel");
    const countEl = document.getElementById("unlinked-count");
    const listEl = document.getElementById("unlinked-list");
    if (!panel || !countEl || !listEl) return;
    if (!unlinked.length) {
      panel.hidden = true;
      return;
    }
    panel.hidden = false;
    countEl.textContent = String(unlinked.length);
    listEl.replaceChildren();
    for (const p of unlinked) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "unlinked-item";
      btn.textContent = window.FTKinship.getFullName(p) + (p.birthYear ? ` (${p.birthYear})` : "");
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const canQuick = typeof state?.canQuickEdit === "function" ? !!state.canQuickEdit(p) : false;
        if (canQuick) state?.onSelect?.(p);
        else state?.onInfo?.(p);
      });
      listEl.appendChild(btn);
    }
  }

  function quickActions(person, isPatriarch, state) {
    const actions = el("g");
    actions.setAttribute("class", "person-quick-actions");
    actions.setAttribute("transform", "translate(0,-29)");
    function button(x, label, path, handler, disabled) {
      const btn = el("g");
      btn.setAttribute("transform", `translate(${x},0)`);
      btn.setAttribute("role", "button");
      btn.setAttribute("tabindex", disabled ? "-1" : "0");
      btn.setAttribute("aria-label", label + "՝ " + (person.name || ""));
      if (disabled) btn.style.opacity = "0.35";
      const title = el("title");
      title.textContent = label;
      const hit = el("rect");
      hit.setAttribute("x", "-12");
      hit.setAttribute("y", "-12");
      hit.setAttribute("width", "24");
      hit.setAttribute("height", "24");
      hit.setAttribute("rx", "9");
      const icon = el("path");
      icon.setAttribute("d", path);
      btn.append(title, hit, icon);
      if (!disabled) {
        btn.addEventListener("click", (e) => { e.stopPropagation(); handler?.(person); });
        btn.addEventListener("keydown", (e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          if (!e.repeat) handler?.(person);
        });
      }
      actions.appendChild(btn);
    }
    button(-53, tr("quickAdd"), "M-5 0H5 M0 -5V5", state.onQuickAdd, false);
    button(53, isPatriarch ? tr("cannotDeletePatriarch") : tr("quickDelete"), "M-5 0H5", state.onQuickDelete, isPatriarch);
    return actions;
  }

  function formatDates(p, deceased) {
    const years = [p.birthYear, p.deathYear].filter(Boolean).join(" – ");
    if (deceased && !p.deathYear && p.birthYear) return p.birthYear + " – †";
    return (deceased ? "† " : "") + years;
  }

  function addRipBadge(parent, x, y, cls = "rip-badge") {
    const g = el("g");
    g.setAttribute("class", cls);
    g.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)})`);
    g.setAttribute("aria-hidden", "true");
    const compact = cls === "r-rip-badge";
    const w = compact ? 33 : 40;
    const h = compact ? 13 : 16;
    const rect = el("rect");
    rect.setAttribute("x", String(-w / 2));
    rect.setAttribute("y", String(-h / 2));
    rect.setAttribute("width", String(w));
    rect.setAttribute("height", String(h));
    rect.setAttribute("rx", String(h / 2));
    const txt = el("text");
    txt.setAttribute("text-anchor", "middle");
    txt.setAttribute("dominant-baseline", "central");
    txt.setAttribute("y", "0.3");
    txt.textContent = "† RIP";
    g.append(rect, txt);
    parent.appendChild(g);
    return g;
  }

  function buildFullCardNode(ctx, id, x, y, options = {}) {
    const { graph, K, chosenPatriarchId, colorOf, descCount, state, defs, onToggleCollapse } = ctx;
    const { isHighlighted = true, dimActive = false, showCollapse = false, isCollapsed = false } = options;
    const p = graph.byId.get(id);
    if (!p) return null;
    const isPatriarch = id === chosenPatriarchId;
    const deceased = K.isDeceased(p);
    const color = colorOf(id);
    const pt = options.pt || {};
    const dCount = descCount.get(id) || 0;

    const g = el("g");
    const nodeDepth = options.depth ?? 0;
    const isGoldenHeir = !isPatriarch && nodeDepth >= 1 && nodeDepth <= 3 && K.normSex(p) === "M" && dCount > 0;
    g.setAttribute(
      "class",
      "node" +
        (deceased ? " deceased" : "") +
        (isPatriarch ? " is-patriarch" : "") +
        (isGoldenHeir ? " is-golden-heir" : "") +
        (pt.isSpouse ? " is-spouse" : "") +
        (pt.isCoParent ? " is-coparent" : "") +
        (options.isBranchHead ? " is-branch-head" : "") +
        (isHighlighted ? " is-highlighted" : "") +
        (isCollapsed ? " is-collapsed" : ""),
    );
    g.setAttribute("data-person-id", id);
    g.setAttribute("data-depth", String(options.depth ?? 0));
    g.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)})`);

    const fullName = K.getFullName(p);
    const [first, last] = splitName2(fullName);
    const dates = formatDates(p, deceased);
    const generation = (options.depth ?? 0) + 1;
    const headLabel = isPatriarch ? tr(viewOnlyBranchKey ? "branchFounder" : "patriarch") : "";
    const label = [fullName, dates, tr("generationFmt", generation), headLabel, dCount ? tr("descendants") + " · " + dCount : ""].filter(Boolean).join(" · ");
    g.style.setProperty("--branch", color);
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "group");
    g.setAttribute("aria-label", label);
    const title = el("title");
    title.textContent = label;
    g.appendChild(title);

    const surface = el("circle");
    surface.setAttribute("class", "person-surface");
    surface.setAttribute("cy", -28);
    surface.setAttribute("r", 45);
    g.appendChild(surface);

    const portrait = el("g");
    portrait.setAttribute("transform", "translate(0,-28)");
    g.appendChild(portrait);
    const circle = el("circle");
    circle.setAttribute("class", "portrait");
    circle.setAttribute("r", "40");
    portrait.appendChild(circle);
    const initials = [first, last].filter(Boolean).map(s => Array.from(s)[0]).join("").toUpperCase();
    addText(portrait, "monogram", 0, initials);
    if (!isPatriarch) {
      const gen = addText(g, "scheme-generation", -57, tr("generationShort", generation), -50, "end");
      gen.setAttribute("aria-hidden", "true");
    }

    const photo = resolvePhotoUrl(pickPhoto(p));
    if (photo) {
      const cid = "portrait-" + ctx.nodeIdx;
      const cp = el("clipPath");
      cp.id = cid;
      const mask = el("circle");
      mask.setAttribute("cy", "0");
      mask.setAttribute("r", "39");
      cp.appendChild(mask);
      defs.appendChild(cp);
      const img = el("image");
      img.setAttribute("href", photo);
      img.setAttribute("x", "-39");
      img.setAttribute("y", "-39");
      img.setAttribute("width", "78");
      img.setAttribute("height", "78");
      img.setAttribute("preserveAspectRatio", "xMidYMid slice");
      img.setAttribute("clip-path", `url(#${cid})`);
      img.addEventListener("error", () => img.remove());
      portrait.appendChild(img);
    }
    ctx.nodeIdx++;

    const lines = [["given-name", first], ["family-name", last], ["life-dates", dates]].filter(([, v]) => v);
    lines.forEach(([type, value], i) => {
      const ly = 33 + i * 19;
      const text = addText(g, type, ly, value);
      const max = width - 12;
      measureCtx.font = (type === "given-name" ? "700 17px" : "500 14px") + " system-ui, sans-serif";
      const len = measureCtx.measureText(value).width;
      if (len > max) {
        text.textContent = fitName(value, type, max * 1.1);
        text.setAttribute("textLength", max);
        text.setAttribute("lengthAdjust", "spacingAndGlyphs");
      }
    });

    if (deceased) {
      addRipBadge(g, 49, -54, "rip-badge");
    } else if (generation >= 5 && ctx.living.has(id)) {
      g.classList.add("is-living");
      const dot = el("circle");
      dot.setAttribute("class", "living-mark");
      dot.setAttribute("cx", 34);
      dot.setAttribute("cy", -57);
      dot.setAttribute("r", 7);
      g.appendChild(dot);
    }

    if (isPatriarch) {
      const badge = el("g");
      badge.setAttribute("class", "patriarch-badge");
      badge.setAttribute("transform", ctx.roots ? `translate(0,${42 + lines.length * 19})` : "translate(0,-84)");
      const rect = el("rect");
      rect.setAttribute("x", "-68");
      rect.setAttribute("y", "-14");
      rect.setAttribute("width", "136");
      rect.setAttribute("height", "28");
      rect.setAttribute("rx", "14");
      const crown = el("path");
      crown.setAttribute("d", "M-51 -4l4 3 4-6 4 6 4-3-2 9h-12z M-48 8h10");
      badge.append(rect, crown);
      addText(badge, "head-label", 0, headLabel, 10);
      g.appendChild(badge);
    } else if (showCollapse && dCount > 0) {
      const btn = el("g");
      btn.setAttribute("class", "collapse-badge" + (isCollapsed ? " is-collapsed" : ""));
      btn.setAttribute("transform", "translate(55,0)");
      btn.setAttribute("role", "button");
      btn.setAttribute("tabindex", "0");
      btn.setAttribute("aria-expanded", String(!isCollapsed));
      const hint = tr(isCollapsed ? "expandBranch" : "collapseBranch") + " · " + fullName + " · " + tr("descendants") + " " + dCount;
      btn.setAttribute("aria-label", hint);
      const tip = el("title");
      tip.textContent = hint;
      const w = Math.max(60, 41 + String(dCount).length * 9);
      const rect = el("rect");
      rect.setAttribute("x", -w / 2);
      rect.setAttribute("y", "-14");
      rect.setAttribute("width", w);
      rect.setAttribute("height", "28");
      rect.setAttribute("rx", "14");
      const arrow = el("path");
      arrow.setAttribute("d", isCollapsed !== ctx.roots ? "M-5 -2L0 3L5 -2" : "M-5 2L0 -3L5 2");
      arrow.setAttribute("transform", "translate(" + (15 - w / 2) + ",0)");
      btn.append(tip, rect, arrow);
      addText(btn, "collapse-label", 0, String(dCount), 9);
      const toggle = (e) => {
        e.stopPropagation();
        onToggleCollapse?.(id);
      };
      btn.addEventListener("click", toggle);
      btn.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        toggle(e);
      });
      g.appendChild(btn);
    }

    const canQuick = typeof state?.canQuickEdit === "function" && state.canQuickEdit(p);
    if (canQuick) {
      const actions = quickActions(p, isPatriarch, state);
      actions.setAttribute("transform", "translate(0,-26)");
      actions.firstElementChild.setAttribute("transform", "translate(-66,0)");
      actions.lastElementChild.setAttribute("transform", "translate(66,0)");
      g.appendChild(actions);
    }

    function select() {
      if (window.FTApp?.pz?.isOverview?.()) {
        window.FTApp.focusPerson(id);
        return;
      }
      if (!canQuick) state?.onInfo?.(p, g);
      else state?.onSelect?.(p);
    }
    g.addEventListener("click", (e) => { e.stopPropagation(); select(); });
    g.addEventListener("keydown", (e) => {
      if (e.target !== g || !["Enter", " "].includes(e.key)) return;
      e.preventDefault();
      if (!e.repeat) select();
    });

    if (dimActive && !isHighlighted) g.classList.add("is-dimmed");
    return g;
  }

  function renderScheme(group, defs, layoutRootId, chosenPatriarchId, graph, K, gens, branchOfPerson, treeChildren, attachedPartners, extraParentLinks, state, totalCount, printing = false) {
    if (!printing) {
      foldableIds = [...treeChildren].filter(([id, kids]) =>
        id !== layoutRootId && id !== chosenPatriarchId && kids.length).map(([id]) => id);
      if (autoCollapsedForRoot !== layoutRootId) {
        collapsedSet.clear();
        if (totalCount > 24) for (const id of foldableIds) collapsedSet.add(id);
        autoCollapsedForRoot = layoutRootId;
      }
      for (const id of collapsedSet) if (!treeChildren.get(id)?.length) collapsedSet.delete(id);
      if (switchingPerson && collapsedSet.size) expandBranchPath(switchingPerson);
    }

    // Precompute total descendant counts (full tree, not just visible!)
    const descCount = new Map();
    function countDesc(id) {
      const kids = treeChildren.get(id) || [];
      let sum = 0;
      for (const k of kids) sum += 1 + countDesc(String(k.id));
      descCount.set(id, sum);
      return sum;
    }
    countDesc(layoutRootId);

    // Filter visible children according to collapsedSet
    const visChildren = new Map();
    function collectVis(id) {
      const kids = !printing && collapsedSet.has(id) ? [] : treeChildren.get(id) || [];
      visChildren.set(id, kids);
      for (const k of kids) collectVis(String(k.id));
    }
    collectVis(layoutRootId);
    const roots = getLayoutMode(totalCount) === "roots";
    const place = roots ? window.FTScheme.roots : window.FTScheme.layout;
    const pos = place(layoutRootId, visChildren, attachedPartners);
    // Use the entire displayed lineage so folded families can be reached too.
    const living = new Set();
    const levels = new Map([[layoutRootId, 1]]);
    const parentOf = new Map();
    for (const [parent, level] of levels) {
      for (const child of treeChildren.get(parent) || []) {
        const id = String(child.id);
        levels.set(id, level + 1);
        parentOf.set(id, parent);
        if (level >= 4 && !K.isDeceased(child)) living.add(id);
      }
    }
    const nextLiving = document.getElementById("btn-living");
    if (!printing && nextLiving) {
      nextLiving.hidden = roots || !living.size;
      nextLiving.onclick = () => {
        const people = [...living];
        const id = people[(people.indexOf(nextLiving.dataset.current) + 1) % people.length];
        nextLiving.dataset.current = id;
        if (!pos.has(id)) {
          for (let p = parentOf.get(id); p; p = parentOf.get(p)) collapsedSet.delete(p);
          window.FTApp?.redraw?.();
        }
        window.FTApp?.pz?.focus(window.FT_NODE_POS.get(id), 1.15);
        document.querySelector('.node[data-person-id="' + CSS.escape(id) + '"]')?.focus({ preventScroll: true });
      };
    }
    const gLinks = el("g"); gLinks.setAttribute("class", "links");
    const gUnions = el("g"); gUnions.setAttribute("class", "unions");
    const gNodes = el("g"); gNodes.setAttribute("class", "nodes");
    group.append(gLinks, gUnions, gNodes);

    const colorOf = (id) => {
      if (id === chosenPatriarchId || id === layoutRootId) return "#f5c96a";
      return branchOfPerson.get(id)?.color || "#55C9A5";
    };

    const dimActive = Boolean(activeBranchFilter);
    const belongsToHighlight = (id) => {
      if (!activeBranchFilter) return true;
      if (id === layoutRootId || id === activeBranchFilter) return true;
      const br = branchOfPerson.get(id);
      return br && String(br.founderId) === String(activeBranchFilter);
    };

    // Marriage junction detection
    const joined = new Map();
    for (const { parentId, childId } of extraParentLinks) {
      const partner = pos.get(parentId);
      if (!partner?.isSpouse) continue;
      const main = pos.get(partner.partnerId);
      if (main && partner.x - main.x === SPOUSE_GAP && graph.parentsOf.get(childId)?.all.includes(partner.partnerId)) {
        joined.set(childId, (main.x + partner.x) / 2);
      }
    }

    function textBottom(id) {
      const p = graph.byId.get(id);
      const surname = splitName2(K.getFullName(p))[1];
      const dates = formatDates(p, K.isDeceased(p));
      return 47 + (surname ? 19 : 0) + (dates ? 19 : 0);
    }

    let sPulseIdx = 0;
    const drawnStems = new Set();
    function connect(parent, child, secondary = false) {
      const a = pos.get(parent), b = pos.get(child);
      if (!a || !b) return;
      const joint = joined.get(child);
      if (joint !== undefined && secondary) return;
      const x1 = SHIFT.x + (joint ?? a.x);
      const y1 = SHIFT.y + a.y + (joint != null ? 0 : roots ? -73 : textBottom(parent));
      const x2 = SHIFT.x + b.x, y2 = SHIFT.y + b.y;
      const hi = belongsToHighlight(child);
      const childDeceased = K.isDeceased(graph.byId.get(child));
      const col = colorOf(child);
      const path = el("path");
      path.setAttribute(
        "class",
        (secondary ? "coparent-link" : "link s-link") +
          (childDeceased ? " is-deceased-link" : " is-living-link") +
          (dimActive && !hi ? " is-dimmed" : ""),
      );
      path.setAttribute("stroke", childDeceased ? "#ffffff" : col);
      let fullPulseD = "";
      if (roots) {
        // Only the branches grow upwards. Text and portraits stay upright.
        const fork = secondary ? 0 : b.fork || 0;
        const sx = fork ? SHIFT.x + b.stem : x1;
        const sy = y1 - fork;
        const stemKey = parent + "/" + fork + "/" + x1;
        if (fork && !drawnStems.has(stemKey)) {
          drawnStems.add(stemKey);
          const stem = el("path");
          stem.setAttribute("class", "root-strand");
          stem.style.setProperty("--branch", colorOf(parent));
          stem.setAttribute("d", `M${x1-9} ${y1} Q${sx-18} ${sy+fork/2} ${sx-4} ${sy}
            H${sx+4} Q${sx-3} ${sy+fork/2} ${x1+9} ${y1}Z`);
          gLinks.appendChild(stem);
        }
        const tip = y2 + textBottom(child);
        const dx = x2 - sx, dy = sy - tip;
        const bend = Math.abs(dx) < 35 ? 24 : dx * 0.08;
        const thickness = Math.max(2.5, 10 - a.depth * 1.5);
        const start = sy - Math.min(dy * 0.46, 72);
        const end = tip + dy * 0.52;
        if (secondary) {
          path.setAttribute("d", `M${sx} ${sy} C${sx} ${start} ${x2} ${end} ${x2} ${tip}`);
        } else {
          path.setAttribute("class", "root-strand" + (dimActive && !hi ? " is-dimmed" : ""));
          path.style.setProperty("--branch", col);
          if (b.via != null) {
            const via = SHIFT.x + b.via;
            const forkY = sy - 50, joinY = y2 - 28;
            path.setAttribute("d", `M${sx} ${sy} C${sx} ${forkY} ${via} ${forkY} ${via} ${forkY-36}
              V${joinY+34} Q${via} ${joinY} ${x2-45} ${joinY}`);
            path.classList.add("root-rail");
          } else if (b.longRoot) {
            const elbow = sy - 110;
            path.setAttribute("d", `M${x2} ${elbow-8}
              q-1 -20 -20 -31 t-23 -31 q0 18 19 32 t21 34Z
              M${x2-9} ${tip+58} q25 -10 32 -35 q-3 23 -32 42Z
              M${sx-thickness} ${sy}
              C${sx+bend-thickness} ${start} ${x2-5} ${sy-28} ${x2-5} ${elbow}
              C${x2-5} ${elbow-42} ${x2-28} ${tip+48} ${x2} ${tip}
              C${x2-16} ${tip+48} ${x2+5} ${elbow-42} ${x2+5} ${elbow}
              C${x2+5} ${sy-28} ${sx+bend+thickness} ${start} ${sx+thickness} ${sy}Z`);
          } else {
            path.setAttribute("d", `M${sx-thickness} ${sy}
              C${sx+bend-thickness} ${start} ${x2-bend-2} ${end} ${x2} ${tip}
              C${x2-bend+4} ${end} ${sx+bend+thickness} ${start} ${sx+thickness} ${sy}Z`);
          }
        }
      } else if (secondary) {
        const mid = (y1 + y2 - CARD_BOTTOM) / 2;
        path.setAttribute("d", `M${x1} ${y1} C${x1} ${mid} ${x2} ${mid} ${x2} ${y2 - CARD_BOTTOM}`);
      } else {
        // Shared horizontal trunk. A stacked sibling group has its own vertical
        // rail outside the entire subtree, never through another person's card.
        const mid = SHIFT.y + a.y + GAP_Y / 2 + 4;
        const end = b.via == null ? x2 : SHIFT.x + b.via;
        const turn = Math.sign(end - x1) * Math.min(12, Math.abs(end - x1) / 2);
        const d = `M${x1} ${y1} V${mid - Math.abs(turn)} Q${x1} ${mid} ${x1 + turn} ${mid} H${end - turn} Q${end} ${mid} ${end} ${mid + Math.abs(turn)}`;
        if (b.via == null) {
          fullPulseD = d + " V" + (y2 - CARD_BOTTOM);
          path.setAttribute("d", fullPulseD);
        } else {
          const trunk = el("path");
          trunk.setAttribute("class", "s-trunk" + (childDeceased ? " is-deceased-link" : "") + (dimActive && !hi ? " is-dimmed" : ""));
          const elbow = y2 - 28;
          trunk.setAttribute("d", d + " V" + (elbow - 12));
          gLinks.appendChild(trunk);
          const legD = `M${end} ${elbow - 12} Q${end} ${elbow} ${end + 12} ${elbow} H${x2 - 45}`;
          path.setAttribute("d", legD);
          fullPulseD = d + " V" + (elbow - 12) + legD;
        }
      }
      gLinks.appendChild(path);
      if (!secondary && living.has(child) && fullPulseD && pos.size <= 80) {
        const pulse = el("path");
        pulse.setAttribute("class", "link-flow-pulse s-pulse" + (dimActive && !hi ? " is-dimmed" : ""));
        pulse.style.setProperty("--pulse-color", col);
        pulse.style.animationDelay = `-${((sPulseIdx++ % 12) * 0.24).toFixed(2)}s`;
        pulse.setAttribute("d", fullPulseD);
        gLinks.appendChild(pulse);
      }
    }

    const drawnPairs = new Set();
    for (const [parentId, kids] of visChildren) {
      for (const kid of kids) {
        const childId = String(kid.id);
        drawnPairs.add(`${parentId}->${childId}`);
        connect(parentId, childId);
      }
    }
    for (const { parentId, childId } of extraParentLinks) {
      if (pos.has(parentId) && pos.has(childId) && !drawnPairs.has(`${parentId}->${childId}`)) {
        connect(parentId, childId, true);
      }
    }

    for (const [id, pt] of pos.entries()) {
      if (!pt.isSpouse || !pt.partnerId) continue;
      const partnerPt = pos.get(pt.partnerId);
      if (!partnerPt) continue;
      const line = el("path");
      const status = pt.union?.status || "married";
      const unionDeceased = K.isDeceased(graph.byId.get(id)) || K.isDeceased(graph.byId.get(pt.partnerId));
      line.setAttribute("class", "union-link" + (status !== "married" ? " is-ended" : "") + (unionDeceased ? " is-deceased-union" : ""));
      line.setAttribute("d", `M ${SHIFT.x + partnerPt.x} ${SHIFT.y + partnerPt.y} L ${SHIFT.x + pt.x} ${SHIFT.y + pt.y}`);
      gUnions.appendChild(line);
    }

    const ctx = {
      graph, K, chosenPatriarchId, colorOf, descCount, state, defs, living, roots, nodeIdx: 0,
      onToggleCollapse: (toggleId) => {
        if (collapsedSet.has(toggleId)) collapsedSet.delete(toggleId);
        else collapsedSet.add(toggleId);
        window.FTApp?.redraw?.();
        window.FTApp?.pz?.showBranch?.(toggleId, !collapsedSet.has(toggleId));
      },
    };

    for (const [id, pt] of pos.entries()) {
      const hasKids = (treeChildren.get(id)?.length || 0) > 0;
      const nodeEl = buildFullCardNode(ctx, id, SHIFT.x + pt.x, SHIFT.y + pt.y, {
        pt,
        depth: pt.depth,
        isBranchHead: pt.depth === 1,
        isHighlighted: dimActive && belongsToHighlight(id),
        dimActive,
        showCollapse: !printing && hasKids && id !== layoutRootId,
        isCollapsed: collapsedSet.has(id),
        onToggleCollapse: ctx.onToggleCollapse,
      });
      if (nodeEl) gNodes.appendChild(nodeEl);
    }

    if (printing) return;
    window.FT_TREE_SHIFT = { ...SHIFT, rowHeight: GAP_Y, mode: roots ? "roots" : "scheme", rootId: layoutRootId };
    window.FT_NODE_POS = new Map([...pos.entries()].map(([id, pt]) => [id, { x: SHIFT.x + pt.x, y: SHIFT.y + pt.y }]));
    window.FT_LAST_COUNT = totalCount;
    syncLayoutUi(totalCount);
  }

  function syncFilterChip(scoped, K, branches) {
    let chip = document.getElementById("lineage-filter-chip");
    if (!scoped) {
      if (chip) chip.hidden = true;
      return;
    }
    if (!chip) {
      chip = document.createElement("div");
      chip.id = "lineage-filter-chip";
      chip.setAttribute("role", "status");
      chip.innerHTML = `<span class="lfc-dot"></span><span class="lfc-text"></span><button type="button" class="lfc-clear"></button>`;
      document.body.appendChild(chip);
      chip.querySelector(".lfc-clear").addEventListener("click", () => {
        window.FTLayout?.clearViewOnlyBranch?.();
      });
    }
    const counted = K?.computeTreeStats
      ? K.computeTreeStats(scoped.people, branches, scoped.rootId).total
      : scoped.people.length;
    chip.hidden = false;
    chip.querySelector(".lfc-dot").style.background = scoped.color || "#55C9A5";
    chip.querySelector(".lfc-text").textContent = `${tr("lineageFilterActive")} ${scoped.name} · ${tr("statsPeopleCount", counted)}`;
    chip.querySelector(".lfc-clear").textContent = `× ${tr("lineageShowAll")}`;
  }

  function render(group, peopleArg, branchesArg, state) {
    if (!group) return;
    repaintOak = null;
    window.FTLayout.expandedGroup = null;
    group.replaceChildren();
    const K = window.FTKinship;
    if (!K) return;

    const defs = el("defs");
    group.appendChild(defs);

    const fullPeople = Array.isArray(peopleArg) ? peopleArg : [];
    const branches = Array.isArray(branchesArg) ? branchesArg : [];
    const savedRoot = window.FTAppState?.getRootId?.() || null;

    // Restore user's pinned "view only my lineage" selection once per account session.
    const sessKey = pinnedLineageStorageKey();
    if (pinnedLoadedFor !== sessKey) {
      pinnedLoadedFor = sessKey;
      const savedPin = loadPinnedLineage();
      if (savedPin) viewOnlyBranchKey = savedPin;
    }

    let people = fullPeople;
    let effectiveSavedRoot = savedRoot;
    let scoped = null;
    if (viewOnlyBranchKey) {
      scoped = K.filterPeopleByLineage(fullPeople, branches, savedRoot, viewOnlyBranchKey);
      if (scoped && scoped.people.length) {
        people = scoped.people;
        effectiveSavedRoot = scoped.rootId;
      } else {
        viewOnlyBranchKey = null;
        savePinnedLineage(null);
        scoped = null;
      }
    }
    syncFilterChip(scoped, K, branches);

    const model = window.FTRadial?.buildSpanningModel?.(people, branches, effectiveSavedRoot, K);
    if (!model) {
      updateUnlinkedUi([], state);
      return;
    }
    const {
      layoutRootId, chosenPatriarchId, hasAncestorsAbove, graph, gens,
      branchOfPerson, treeChildren, attachedPartners, extraParentLinks, placed, unlinkedPeople,
    } = model;

    const fullTreeBtn = document.getElementById("btn-full-tree");
    if (fullTreeBtn) fullTreeBtn.hidden = !hasAncestorsAbove;

    updateUnlinkedUi(unlinkedPeople, state);

    const mode = getLayoutMode(placed.size);
    const svg = document.getElementById("tree-svg");
    if (svg) svg.setAttribute("data-layout-mode", mode);

    const nextLiving = document.getElementById("btn-living");
    if (nextLiving && mode !== "scheme") nextLiving.hidden = true;
    if (mode === "radial") {
      botanical.sync(model);
      if (switchingPerson) botanical.reveal(switchingPerson);
      const oakOptions = {
        K, highlight:activeBranchFilter,
        select(person, node) {
          if (window.FTApp?.pz?.isOverview?.()) window.FTApp.focusPerson(person.id);
          state?.onInfo?.(person, node);
        },
        toggle(id, keyboard) {
          const anchor = window.FTApp?.pz?.getAnchor?.(id);
          const opening = botanical.toggle(id);
          repaintOak();
          window.FTApp.pz.layout();
          if (!window.FTApp?.pz?.restoreAnchor?.(id, anchor)) {
            window.FTApp.pz.showBranch(id, opening);
          }
          if (keyboard) group.querySelector('[data-person-id="' + CSS.escape(id) + '"] .wood-fold')?.focus({preventScroll:true});
        },
      };
      // A fold changes only visibility. Keep the graph, legend and permissions
      // until the next data, filter or mode change triggers a full render.
      repaintOak = () => {
        const fragment = document.createDocumentFragment();
        oakOptions.selected = String(window.FTAppSelectedPerson?.id ?? "");
        window.FT_NODE_POS = window.FTBotanical.render(fragment, model, botanical, oakOptions);
        group.replaceChildren(defs, fragment);
        syncLayoutUi(placed.size);
      };
      window.FTLayout.expandedGroup = () => {
        const copy = el("g");
        window.FTBotanical.render(copy, model, botanical, { K, printing:true });
        return copy;
      };
      window.FT_TREE_SHIFT = { x:0, y:0, mode, rootId:layoutRootId, rowHeight:GAP_Y };
      window.FT_LAST_COUNT = placed.size;
      repaintOak();
    } else if (mode === "fan") {
      window.FTRadial.renderRadialOrFan({
        mode, group, defs, layoutRootId, chosenPatriarchId, graph, K, gens,
        branchOfPerson, treeChildren, attachedPartners, extraParentLinks, state,
        activeBranchFilter,
        onRendered: (totalPlaced) => syncLayoutUi(totalPlaced),
      });
    } else {
      const args = [layoutRootId, chosenPatriarchId, graph, K, gens, branchOfPerson, treeChildren, attachedPartners, extraParentLinks];
      renderScheme(group, defs, ...args, state, placed.size);
      // Print a detached copy without changing the user's folded branches or zoom.
      window.FTLayout.expandedGroup = () => {
        const copy = el("g"), masks = el("defs");
        copy.append(masks);
        renderScheme(copy, masks, ...args, {}, placed.size, true);
        return copy;
      };
    }
  }

  function expandBranchPath(personId) {
    if (getLayoutMode(window.FT_LAST_COUNT) === "radial") return botanical.reveal(personId);
    const people = window.FTAppState?.getPeople?.() || [];
    const K = window.FTKinship;
    if (!K || !people.length) return;
    const graph = K.buildGraph(people);
    const seen = new Set();
    let cur = String(personId);
    while (cur && !seen.has(cur)) {
      seen.add(cur);
      collapsedSet.delete(cur);
      const pInfo = graph.parentsOf.get(cur);
      cur = pInfo?.fatherId || pInfo?.legacyParentId || pInfo?.motherId || null;
    }
  }

  window.FT = window.FT || {};
  window.FT.renderTree = render;
  window.FTLayout = {
    getMode: () => getLayoutMode(window.FT_LAST_COUNT || 0),
    setMode: setLayoutMode,
    getActiveBranch: () => activeBranchFilter,
    highlightBranch: (founderId) => {
      activeBranchFilter = activeBranchFilter === founderId ? null : founderId || null;
      if (activeBranchFilter) {
        if (getLayoutMode(window.FT_LAST_COUNT) === "radial") botanical.reveal(activeBranchFilter, true);
        else collapsedSet.delete(String(activeBranchFilter));
      }
      window.FTApp?.redraw?.();
      return activeBranchFilter;
    },
    clearHighlight: () => {
      activeBranchFilter = null;
      window.FTApp?.redraw?.();
    },
    getViewOnlyBranch: () => viewOnlyBranchKey,
    setViewOnlyBranch: (lineageKey) => {
      const next = lineageKey ? String(lineageKey).trim() : null;
      viewOnlyBranchKey = next || null;
      savePinnedLineage(viewOnlyBranchKey);
      activeBranchFilter = null;
      collapsedSet.clear();
      autoCollapsedForRoot = null;
      window.FTApp?.redraw?.();
      const mode = getLayoutMode(window.FT_LAST_COUNT || 0);
      if (mode === "fan") window.FTApp?.pz?.autoFitBottom?.();
      else window.FTApp?.pz?.reset?.();
    },
    clearViewOnlyBranch: () => {
      if (!viewOnlyBranchKey) return;
      viewOnlyBranchKey = null;
      savePinnedLineage(null);
      activeBranchFilter = null;
      collapsedSet.clear();
      autoCollapsedForRoot = null;
      window.FTApp?.redraw?.();
      const mode = getLayoutMode(window.FT_LAST_COUNT || 0);
      if (mode === "fan") window.FTApp?.pz?.autoFitBottom?.();
      else window.FTApp?.pz?.reset?.();
    },
    expandBranchPath,
    toggleExpandAll: () => {
      if (getLayoutMode(window.FT_LAST_COUNT) === "radial") {
        botanical.toggleAll();
        if (repaintOak) {
          repaintOak();
          window.FTApp.pz.reset();
          return;
        }
      } else {
        const expand = collapsedSet.size > 0;
        collapsedSet.clear();
        if (!expand) for (const id of foldableIds) collapsedSet.add(id);
      }
      window.FTApp?.redraw?.();
      window.FTApp?.pz?.reset?.();
    },
  };
})();
;
/* === js/interaction.js === */
(function () {
  window.FT = window.FT || {};

  window.FT.attachPanZoom = function (container, viewport) {
    const key = "FT_PZ_STATE_V2";
    const toggle = document.getElementById("tree-view-toggle");
    let scale = 1, tx = 0, ty = 0, fit = 1;
    let mode = "fit", dragging = false, last = { x: 0, y: 0 };
    let lastLayout;
    const currentLayout = () => window.FT_TREE_SHIFT?.mode || window.FTLayout?.getMode?.() || "radial";
    const isFan = () => currentLayout() === "fan";
    const upright = () => ["roots", "radial"].includes(currentLayout());
    const isOverview = () => !isFan() && scale < 0.42;
    // At 0.77 the 17px given names still render at 13px on smaller laptops.
    const minReadable = 0.77;
    const map = document.getElementById("scheme-map");
    const atlas = document.createElement("canvas");
    let mapView, space, mappedLayer;
    const camera = window.FTTreeView.camera(viewport, apply);
    document.addEventListener("ft:controls", drawMap);

    // Cache one miniature per layout. Panning only moves the viewport rectangle.
    function buildMap(bb) {
      if (!map || isFan()) { mapView = null; mappedLayer = null; return; }
      const layer = viewport.querySelector(".wood-art");
      const hint = window.FTI18N.t("schemeMap");
      map.title = hint;
      map.setAttribute("aria-label", hint);
      const oak = currentLayout() === "radial";
      const dpr = Math.min(3, Math.max(2, devicePixelRatio || 1));
      const widthPx = Math.round(parseFloat(getComputedStyle(map).width) || 200);
      if (layer && layer === mappedLayer && mapView?.dpr === dpr && map.width === Math.round(widthPx * dpr)) return;
      mappedLayer = layer;
      map.width = Math.round(widthPx * dpr);
      map.height = Math.round(map.width * .66);
      const pad = 9 * dpr;
      const ratio = Math.min((map.width - pad * 2) / bb.width, (map.height - pad * 2) / bb.height);
      const x = map.width / 2 - (bb.x + bb.width / 2) * ratio;
      const y = map.height / 2 - (bb.y + bb.height / 2) * ratio;
      atlas.width = map.width;
      atlas.height = map.height;
      const ctx = atlas.getContext("2d");
      if (oak) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(ratio, ratio);
        ctx.fillStyle = "#94c8ae";
        ctx.strokeStyle = "#94c8ae";
        ctx.lineWidth = .75 * dpr / ratio;
        for (const path of viewport.querySelectorAll("path.wood-branch, path.wood-log")) {
          const shape = new Path2D(path.getAttribute("d"));
          ctx.fill(shape);
          ctx.stroke(shape);
        }
        ctx.restore();
      }
      const { width, height } = window.FTScheme;
      for (const node of viewport.querySelectorAll(".node,.wood-person")) {
        const pt = window.FT_NODE_POS.get(node.dataset.personId);
        if (!pt) continue;
        ctx.fillStyle = node.style.getPropertyValue("--branch") || "#ffda94";
        if (oak) {
          ctx.beginPath();
          ctx.arc(x + pt.x * ratio, y + pt.y * ratio, dpr * (ratio < .06 ? .85 : 1.65), 0, 2 * Math.PI);
          ctx.fill();
          continue;
        }
        ctx.fillRect(x + (pt.x - width / 2) * ratio, y + (pt.y - height / 2) * ratio,
          width * ratio, Math.max(2, height * ratio));
      }
      mapView = { ratio, x, y, dpr };
    }

    function drawMap() {
      if (!map || document.documentElement.classList.contains("gen-controls-hidden")) return;
      const hide = !mapView || scale <= fit * 1.1;
      if (map.hidden !== hide) map.hidden = hide;
      if (map.hidden) return;
      const ctx = map.getContext("2d");
      const { ratio, x, y } = mapView;
      ctx.clearRect(0, 0, map.width, map.height);
      ctx.globalAlpha = 0.72;
      ctx.drawImage(atlas, 0, 0);
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#9bfce62e";
      ctx.strokeStyle = "#edfffc";
      ctx.lineWidth = 1.4 * mapView.dpr;
      ctx.beginPath();
      ctx.rect(x + (space.left - tx) / scale * ratio, y + (space.top - ty) / scale * ratio,
        space.w / scale * ratio, space.h / scale * ratio);
      ctx.fill();
      ctx.stroke();
    }

    function jump(e) {
      if (!mapView) return;
      const rect = map.getBoundingClientRect();
      const { x, y, ratio } = mapView;
      mode = "manual";
      const px = ((e.clientX - rect.left - map.clientLeft) / map.clientWidth * map.width - x) / ratio;
      const py = ((e.clientY - rect.top - map.clientTop) / map.clientHeight * map.height - y) / ratio;
      tx = space.cx - px * scale;
      ty = space.cy - py * scale;
      // Clicking empty space lands on the nearest family. Dragging stays smooth.
      if (e.type === "pointerdown") {
        let distance = Infinity, nearest;
        for (const pt of window.FT_NODE_POS.values()) {
          const d = (pt.x - px) ** 2 + (pt.y - py) ** 2;
          if (d < distance) { distance = d; nearest = pt; }
        }
        if (nearest) {
          tx = space.cx - nearest.x * scale;
          ty = space.cy - nearest.y * scale;
        }
      }
      camera.move();
    }
    map?.addEventListener("pointerdown", e => {
      map.setPointerCapture(e.pointerId);
      jump(e);
    });
    map?.addEventListener("pointermove", e => { if (map.hasPointerCapture(e.pointerId)) jump(e); });
    // Pointer capture ends on release. Keep the final drag position without snapping twice.
    map?.addEventListener("keydown", e => {
      const offset = {ArrowLeft:[1,0], ArrowRight:[-1,0], ArrowUp:[0,1], ArrowDown:[0,-1]}[e.key];
      if (!offset) return;
      e.preventDefault();
      mode = "manual";
      tx += space.w * offset[0] / 2;
      ty += space.h * offset[1] / 2;
      apply();
    });

    // One fixed-size nameplate for all zoom levels, including tucked daughters.
    const reader = document.createElement("div");
    reader.id = "gen-reader";
    reader.hidden = true;
    reader.setAttribute("aria-hidden", "true");
    container.append(reader);
    const hideReader = () => { reader.hidden = true; };
    function preview(event) {
      if (dragging || (!isFan() && currentLayout() !== "radial") || event.pointerType === "touch") return;
      const node = event.target.closest("[data-person-id]");
      if (!node || node.contains(event.relatedTarget)) return;
      const [name, ...details] = (node.getAttribute("aria-label") || "").split(" · ");
      if (!name) return;
      reader.textContent = name;
      if (details.length) {
        const line = document.createElement("small");
        line.textContent = details.join(" · ");
        reader.append(line);
      }
      reader.style.setProperty("--branch", node.style.getPropertyValue("--branch"));
      reader.hidden = false;
      const box = node.getBoundingClientRect();
      const x = event.clientX ?? box.left + box.width / 2;
      const y = event.clientY ?? box.top;
      reader.style.left = Math.max(8, Math.min(x + 16, innerWidth - reader.offsetWidth - 12)) + "px";
      reader.style.top = Math.max(8, y > reader.offsetHeight + 20
        ? y - reader.offsetHeight - 12 : y + 18) + "px";
    }
    viewport.addEventListener("pointerover", preview);
    viewport.addEventListener("focusin", preview);
    viewport.addEventListener("pointerout", e => {
      if (!e.target.closest("[data-person-id]")?.contains(e.relatedTarget)) hideReader();
    });
    viewport.addEventListener("focusout", hideReader);
    container.addEventListener("pointerdown", hideReader);
    viewport.addEventListener("keydown", e => { if (e.key === "Escape") hideReader(); });

    function apply(moving = false) {
      hideReader();
      if (moving && (currentLayout() === "radial" || isFan())) camera.preview(tx, ty, scale);
      else camera.commit(tx, ty, scale);
      viewport.classList.toggle("tree-overview", isOverview());
      viewport.classList.toggle("radial-far", isFan() && scale < 0.30);
      drawMap();
      if (toggle) {
        const hide = mode !== "manual" && fit >= (isFan() ? 0.92 : minReadable);
        if (toggle.hidden !== hide) toggle.hidden = hide;
        const action = mode === "fit" ? "treeReadable" : "backToFullTree";
        const span = toggle.querySelector("span");
        const out = toggle.querySelector("output");
        const title = window.FTI18N.t(action);
        const percent = Math.max(1, Math.round(scale * 100)) + "%";
        if (span && span.textContent !== title) span.textContent = title;
        if (out && out.textContent !== percent) out.textContent = percent;
        toggle.classList.toggle("is-fit", mode === "fit");
      }
      if (moving) return;
      try { sessionStorage.setItem(key, JSON.stringify({ scale, tx, ty, mode, layout: currentLayout() })); } catch {}
    }

    function focus(pt, minScale) {
      if (!pt) return;
      mode = "manual";
      const targetScale = minScale ?? (isFan() ? 1.12 : 1.0);
      scale = Math.max(targetScale, scale);
      const panelOpen = !document.getElementById("panel")?.classList.contains("hidden");
      const cx = container.clientWidth * (panelOpen ? 0.38 : 0.5);
      const cy = container.clientHeight * 0.5;
      tx = cx - pt.x * scale;
      ty = cy - pt.y * scale;
      apply();
    }

    function layout(nextMode) {
      const lm = currentLayout();
      // A data redraw must not undo a pan, zoom or search focus.
      const chart = !isFan();
      const home = chart && lm !== "radial" ? "home" : "fit";
      const changedLayout = lastLayout !== lm && (lastLayout !== undefined || mode !== "manual");
      const resolved = nextMode ?? (changedLayout ? home : mode);
      viewport.classList.remove("tree-overview", "radial-far");
      let bb;
      try { bb = viewport.getBBox(); } catch { return; }
      const w = container.clientWidth, h = container.clientHeight;
      if (!bb.width || !bb.height || !w || !h) {
        if (map) map.hidden = true;
        return;
      }
      mode = resolved;
      lastLayout = lm;

      const header = document.getElementById("title-banner")?.getBoundingClientRect();
      const legend = document.getElementById("legend")?.getBoundingClientRect();
      const dock = document.getElementById("tree-layout-bar")?.getBoundingClientRect();
      const top = Math.max(28, header?.bottom && chart ? header.bottom + 14 : 28);
      const bottom = Math.max(82, dock?.height ? h - dock.top + 20 : 82);

      // Measure free area both beside the legend AND above the legend (never overlap cards!)
      const hasLegend = Boolean(legend?.height && legend.width && legend.right < w * 0.42);
      const rightPad = 32;
      const sideLeft = hasLegend ? legend.right + 22 : 28;
      const sideW = Math.max(120, w - sideLeft - rightPad);
      const sideH = Math.max(120, h - top - bottom);
      const sideFit = Math.min(sideW / bb.width, sideH / bb.height);

      const aboveTop = Math.max(88, (header?.bottom || 0) + 18);
      const aboveBottom = hasLegend ? Math.min(h - bottom, legend.top - 18) : h - bottom;
      const aboveH = Math.max(80, aboveBottom - aboveTop);
      const aboveW = Math.max(120, w - 64);
      const aboveFit = hasLegend ? Math.min(aboveW / bb.width, aboveH / bb.height) : 0;

      const pickAbove = chart && aboveFit >= sideFit * 0.96;
      const chosenFit = pickAbove ? aboveFit : sideFit;
      fit = Math.max(0.001, Math.min(1.14, chosenFit * (chart ? 0.97 : 0.93)));
      const centerX = pickAbove ? w / 2 : sideLeft + sideW / 2;
      const centerY = pickAbove ? aboveTop + aboveH / 2 : top + sideH / 2;
      space = {left:sideLeft, top, w:sideW, h:sideH, cx:sideLeft + sideW / 2, cy:top + sideH / 2};
      buildMap(bb);

      // Fit a compact family on smaller displays, retaining a readable
      // starting point when the full chart spans many screens.
      if (mode === "home") mode = lm === "radial" || fit >= 0.56 ? "fit" : "read";
      if (mode === "fit" || (chart && mode === "read" && fit >= minReadable)) {
        scale = fit;
        tx = centerX - (bb.x + bb.width / 2) * scale;
        ty = centerY - (bb.y + bb.height / 2) * scale;
      } else if (mode === "read") {
        // "read" mode: zoom nicely near the founder/center so names are immediately readable
        if (lm === "fan") {
          scale = Math.max(fit, 1.08);
          tx = space.cx;
          ty = lm === "fan" ? h * 0.77 : space.cy;
        } else {
          scale = 1;
          const root = window.FT_TREE_SHIFT;
          tx = space.cx - root.x * scale;
          ty = (upright() ? top + sideH - 148 : top + 98) - root.y * scale;
        }
      }
      apply();
    }

    function getAnchor(id) {
      const pt = window.FT_NODE_POS?.get(String(id));
      if (!pt) return null;
      return { x: tx + pt.x * scale, y: ty + pt.y * scale };
    }
    function restoreAnchor(id, anchor) {
      const pt = window.FT_NODE_POS?.get(String(id));
      if (!pt || !anchor) return false;
      mode = "manual";
      tx = anchor.x - pt.x * scale;
      ty = anchor.y - pt.y * scale;
      apply();
      return true;
    }
    function showBranch(id, opening) {
      const pt = window.FT_NODE_POS?.get(String(id));
      if (!pt || !space || isFan()) return;
      if (upright() && fit >= 0.46) return layout("fit");
      if (!opening && fit >= minReadable) return reset();
      mode = "manual";
      scale = Math.max(0.94, Math.min(scale, 1.15));
      tx = space.cx - pt.x * scale;
      const anchor = upright() ? space.top + space.h - 92 : space.top + 94;
      ty = (opening ? anchor : space.cy) - pt.y * scale;
      apply();
    }
    function reset() { layout(isFan() ? "fit" : "home"); }
    function autoFitBottom() { layout("fit"); }
    toggle?.addEventListener("click", () => layout(mode === "fit" ? "read" : "fit"));
    window.addEventListener("resize", () => layout(mode === "manual" ? undefined : mode));

    function zoomAt(factor, cx, cy) {
      mode = "manual";
      const old = scale;
      const minScale = Math.min(fit * 0.7, 0.14);
      scale = Math.max(minScale, Math.min(3.8, scale * factor));
      const k = scale / old;
      tx = cx - (cx - tx) * k;
      ty = cy - (cy - ty) * k;
      camera.move();
    }

    container.addEventListener("wheel", (e) => {
      e.preventDefault();
      const rect = container.getBoundingClientRect();
      const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? container.clientHeight : 1;
      const dy = Math.max(-180, Math.min(180, e.deltaY * unit));
      if (!dy) return;
      zoomAt(Math.exp(-0.0013 * dy), e.clientX - rect.left, e.clientY - rect.top);
    }, { passive: false });

    let moved = false;
    container.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      moved = false;
      dragging = true;
      last = { x: e.clientX, y: e.clientY };
    });
    container.addEventListener("click", (e) => {
      if (moved && e.detail) e.stopPropagation();
      moved = false;
    }, true);
    window.addEventListener("mouseup", () => { dragging = false; });
    window.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      if (!moved && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 4) return;
      moved = true;
      mode = "manual";
      tx += e.clientX - last.x;
      ty += e.clientY - last.y;
      last = { x: e.clientX, y: e.clientY };
      camera.move();
    });

    /*__TOUCH_PANZOOM__*/
    let tLast = null;
    let pLast = null;
    function tDist(a, b) { return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); }
    function tMid(a, b) { return { x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 }; }

    container.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) {
        tLast = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        pLast = null;
      } else if (e.touches.length === 2) {
        const a = e.touches[0], b = e.touches[1];
        pLast = { dist: tDist(a, b), mid: tMid(a, b) };
        tLast = null;
      }
    }, { passive: true });

    container.addEventListener("touchmove", (e) => {
      if (e.touches.length === 1 && tLast) {
        e.preventDefault();
        const t = e.touches[0];
        mode = "manual";
        tx += t.clientX - tLast.x;
        ty += t.clientY - tLast.y;
        tLast = { x: t.clientX, y: t.clientY };
        camera.move();
      }
      if (e.touches.length === 2 && pLast) {
        e.preventDefault();
        const a = e.touches[0], b = e.touches[1];
        const distNow = tDist(a, b);
        if (distNow > 0) {
          const factor = distNow / pLast.dist;
          const rect = container.getBoundingClientRect();
          const m = tMid(a, b);
          zoomAt(factor, m.x - rect.left, m.y - rect.top);
          pLast = { dist: distNow, mid: m };
        }
      }
    }, { passive: false });

    container.addEventListener("touchend", () => { tLast = null; pLast = null; }, { passive: true });

    try {
      const saved = JSON.parse(sessionStorage.getItem(key));
      if (
        saved?.mode === "manual" &&
        saved?.layout === currentLayout() &&
        [saved.scale, saved.tx, saved.ty].every(Number.isFinite) &&
        saved.scale > 0
      ) {
        ({ scale, tx, ty, mode } = saved);
      }
    } catch {}

    return {
      reset,
      centerToContent: reset,
      autoFitBottom,
      layout,
      getAnchor,
      restoreAnchor,
      showBranch,
      focus,
      isOverview,
      zoomIn() { zoomAt(1.18, container.clientWidth / 2, container.clientHeight / 2); },
      zoomOut() { zoomAt(0.85, container.clientWidth / 2, container.clientHeight / 2); },
    };
  };
})();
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
/* === js/core/app.boot.js === */
(function () {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const t = (k, ...a) => (window.FTI18N?.t ? window.FTI18N.t(k, ...a) : k);

  function applyDesktopLang(lang) {
    const safeLang = (lang === "en" || lang === "ru") ? lang : "hy";
    document.documentElement.lang = safeLang;
    try { localStorage.setItem("ft_lang_v1", safeLang); } catch {}
    document.querySelectorAll("[data-gen-i18n]").forEach((el) => {
      const k = el.getAttribute("data-gen-i18n");
      if (k && window.FTI18N) el.textContent = window.FTI18N.t(k);
    });
    const sel = $("#lang-select");
    if (sel) sel.value = safeLang;
    const layoutBar = $("#tree-layout-bar");
    if (layoutBar) layoutBar.setAttribute("aria-label", t("layoutAria"));
    const isLight = document.body.classList.contains("gen-light");
    const themeLbl = $("#theme-label");
    if (themeLbl) themeLbl.textContent = isLight ? t("darkTheme") : t("lightTheme");
    const srch = $("#d-search-input");
    if (srch) srch.placeholder = t("searchPlaceholder");
    const sb = $("#share-banner");
    if (sb && document.body.dataset.shareMode) {
      const m = document.body.dataset.shareMode;
      const sess = window.FTAppState?.getSession?.();
      const lbl = sess?.shareLabel || "";
      const scopeName = sess?.scopeName || "";
      const prefix = t(m === "edit" ? "shareBannerEdit" : "shareBannerView");
      const parts = [prefix];
      if (scopeName) parts.push(scopeName);
      if (lbl && lbl !== scopeName) parts.push(lbl);
      const span = sb.querySelector("span:last-child");
      if (span) span.textContent = parts.join(" · ");
    }
    // Refresh Settings tab labels & lineage panel on language switch
    window.FTSettingsUI?.refresh?.();
    // Re-render live views so dynamic labels update immediately
    window.FTApp?.redraw?.();
    if ($("#panel") && !$("#panel").classList.contains("hidden") && window.FTAppSelectedPerson) {
      window.FTAppUI?.panel?.open?.(window.FTAppSelectedPerson, window.FTAppState?.getPeople?.());
    }
    if ($("#desktop-stats")?.open) window.FTStats?.render?.();
  }

  function applyDesktopTheme(light, choice) {
    document.body.classList.toggle("gen-light", light);
    const select = $("#gen-theme");
    if (select) select.value = choice;
    const themeLbl = $("#theme-label");
    if (themeLbl) themeLbl.textContent = light ? t("darkTheme") : t("lightTheme");
  }

  function wireDesktopSearch() {
    const modal = $("#searchModal");
    const inp = $("#d-search-input");
    const list = $("#d-search-results");
    if (!modal || !inp || !list) return;

    function render(q) {
      const K = window.FTKinship;
      const people = window.FTAppState?.getPeople?.() || [];
      const branches = window.FTAppState?.getBranches?.() || [];
      const savedRoot = window.FTAppState?.getRootId?.() || null;
      const stats = K.computeTreeStats(people, branches, savedRoot);
      const qq = String(q || "").trim().toLowerCase();

      const filtered = qq
        ? people.filter((p) => {
            const hay = [
              p.name, p.firstName, p.lastName, p.patronymic,
              p.spouse, p.birthPlace, p.residence, p.occupation,
              p.biography, p.note, p.birthYear, p.deathYear,
            ].map((x) => String(x || "").toLowerCase()).join(" ");
            return hay.includes(qq);
          })
        : people.slice(0, 60);

      list.replaceChildren();
      if (!filtered.length) {
        const empty = document.createElement("div");
        empty.style.cssText = "padding:14px;opacity:.7;text-align:center;font-size:13px";
        empty.textContent = t("searchEmpty");
        list.appendChild(empty);
        return;
      }

      for (const p of filtered.slice(0, 100)) {
        const pid = String(p.id);
        const parents = stats.graph.parentsOf.get(pid) || {};
        const parId = parents.fatherId || parents.legacyParentId || parents.motherId;
        const par = parId ? stats.graph.byId.get(parId) : null;
        const genNum = stats.generations.get(pid);
        const br = stats.branchOfPerson.get(pid);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "search-item";

        const left = document.createElement("div");
        left.style.cssText = "display:flex;align-items:center;gap:9px;min-width:0";
        const dot = document.createElement("span");
        dot.style.cssText = `width:9px;height:9px;border-radius:50%;flex:none;background:${br?.color || "#55C9A5"}`;
        const textWrap = document.createElement("div");
        textWrap.style.minWidth = "0";
        const strong = document.createElement("strong");
        strong.textContent = K.getFullName(p);
        textWrap.appendChild(strong);

        const metaBits = [];
        if (genNum) metaBits.push(t("generationFmt", genNum));
        if (par) metaBits.push(`${parents.fatherId ? t("father") : parents.motherId ? t("mother") : t("parentUnspecified")}՝ ${K.getFullName(par)}`);
        if (p.birthPlace) metaBits.push(p.birthPlace);
        if (metaBits.length) {
          const sub = document.createElement("div");
          sub.style.cssText = "font-size:11.5px;opacity:.75";
          sub.textContent = metaBits.join(" · ");
          textWrap.appendChild(sub);
        }
        left.append(dot, textWrap);

        const right = document.createElement("span");
        right.style.cssText = "font-size:12px;opacity:.78;white-space:nowrap";
        right.textContent = p.birthYear ? `${p.birthYear}${p.deathYear ? "–" + p.deathYear : ""}` : "";
        btn.append(left, right);
        btn.addEventListener("click", () => {
          modal.classList.add("hidden");
          window.FTLayout?.expandBranchPath?.(p.id);
          window.FTApp?.redraw?.();
          window.FTApp?.focusPerson?.(p.id);
          window.FTAppUI?.panel?.open?.(p, people);
        });
        list.appendChild(btn);
      }
    }

    $("#btn-search")?.addEventListener("click", () => {
      modal.classList.remove("hidden");
      inp.value = "";
      render("");
      setTimeout(() => inp.focus(), 30);
    });
    $("#d-search-close")?.addEventListener("click", () => modal.classList.add("hidden"));
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });
    inp.addEventListener("input", () => render(inp.value));
  }

  function wireProfile() {
    const tools = $("#profile-tools");
    const toggle = $("#profile-toggle");
    const user = window.FTAppState.getSession();
    const name = user?.fullName || user?.username || "Պրոֆիլ";
    $("#profile-name").textContent = name;
    $("#profile-user").textContent = user?.username ? "@" + user.username : "";
    $("#profile-avatar").textContent = Array.from(name.trim())[0]?.toUpperCase() || "•";

    function close() {
      try { tools.hidePopover(); } catch {}
      toggle.focus({ preventScroll: true });
    }
    tools.addEventListener("click", (e) => {
      if (e.target.closest("button")) close();
    }, true);
    $("#lang-select")?.addEventListener("change", close);
    document.addEventListener("focusin", (e) => {
      try {
        if (tools.matches(":popover-open") && e.target !== toggle && !tools.contains(e.target)) {
          tools.hidePopover();
        }
      } catch {}
    });
  }

  function boot() {
    const container = $("#tree-container");
    const viewport = $("#tree-viewport");
    const group = $("#tree-group");
    if (!container || !viewport || !group) return;

    const pz = window.FT.attachPanZoom(container, viewport);
    window.FTApp = window.FTApp || {};
    window.FTApp.pz = pz;
    window.FTApp.focusPerson = function (id) {
      const pt = window.FT_NODE_POS?.get(String(id));
      if (!pt) return;
      pz.focus(pt);
    };

    wireProfile();

    $("#zoom-in")?.addEventListener("click", () => pz.zoomIn());
    $("#zoom-out")?.addEventListener("click", () => pz.zoomOut());
    $("#reset-view")?.addEventListener("click", () => {
      window.FTLayout?.clearHighlight?.();
      pz.reset();
    });

    $("#tree-layout-bar")?.querySelectorAll("[data-layout]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-layout");
        window.FTLayout?.setMode?.(mode);
      });
    });
    $("#btn-expand-toggle")?.addEventListener("click", () => {
      window.FTLayout?.toggleExpandAll?.();
    });

    $("#btn-fullscreen")?.addEventListener("click", () => {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.().catch(() => {});
    });

    $("#btn-stats")?.addEventListener("click", () => {
      window.FTStats?.render?.();
      $("#desktop-stats")?.showModal?.();
    });
    $("#btn-backup")?.addEventListener("click", () => { location.href = "/gen/backup.html"; });
    $("#btn-full-tree")?.addEventListener("click", () => {
      const K = window.FTKinship;
      const people = window.FTAppState?.getPeople?.() || [];
      if (!K || !people.length) return;
      const graph = K.buildGraph(people);
      // Find top-most ancestor founder and center whole tree cleanly
      let root = K.pickPatriarch(graph, window.FTAppState?.getRootId?.() || null);
      const seen = new Set();
      while (root && !seen.has(String(root.id))) {
        seen.add(String(root.id));
        const pInfo = graph.parentsOf.get(String(root.id));
        const up = pInfo?.fatherId || pInfo?.legacyParentId || pInfo?.motherId;
        if (!up || !graph.byId.has(up)) break;
        root = graph.byId.get(up);
      }
      if (root) {
        if (typeof pz.autoFitBottom === "function") pz.autoFitBottom({ onlyZoomOut: false });
        else pz.reset();
      }
    });

    $("#btn-users")?.addEventListener("click", () => {
      window.FTSettingsUI?.boot?.();
      $("#usersModal")?.classList.remove("hidden");
    });
    $("#btn-collab-users")?.addEventListener("click", () => {
      window.FTSettingsUI?.openTab?.("collaborators");
    });
    $("#u-close")?.addEventListener("click", () => $("#usersModal")?.classList.add("hidden"));
    $("#usersModal")?.addEventListener("click", (e) => {
      if (e.target && e.target.id === "usersModal") $("#usersModal").classList.add("hidden");
    });

    window.FTTheme = window.FTDaylight.watch("ft_theme_choice_v2", applyDesktopTheme);
    $("#btn-theme")?.addEventListener("click", () => {
      window.FTTheme.set(document.body.classList.contains("gen-light") ? "dark" : "light");
    });

    $("#lang-select")?.addEventListener("change", (e) => applyDesktopLang(e.target.value));
    try { applyDesktopLang(localStorage.getItem("ft_lang_v1") || "hy"); } catch {}

    wireDesktopSearch();

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        $("#editModal")?.classList.add("hidden");
        $("#linksModal")?.classList.add("hidden");
        $("#usersModal")?.classList.add("hidden");
        $("#searchModal")?.classList.add("hidden");
      }
    });

    window.FTApp.redraw = function () {
      const people = window.FTAppState.getPeople();
      const branches = window.FTAppState.getBranches();
      window.FTAppUI.legend.rebuild(people);
      window.FT.renderTree(group, people, branches, {
        canQuickEdit: (p) => window.FTAppPerm.canEdit(window.FTAppState.getSession(), p),
        onSelect: (p) => window.FTAppUI.panel.open(p, people),
        onQuickAdd: (p) => window.FTAppModal.person.openAddChild(p),
        onQuickDelete: (p) => window.FTAppModal.person.askDelete(p),
        onInfo: (p) => window.FTAppUI.panel.open(p, people),
      });
      pz.layout();
    };

    window.FTApp.redraw();
    window.FTSettingsUI?.boot?.();
    window.addEventListener("ft:session", () => window.FTApp.redraw());
    window.addEventListener("ft:people", () => window.FTApp.redraw());
    window.addEventListener("ft:branches", () => window.FTApp.redraw());
  }

  window.FTApp = window.FTApp || {};
  window.FTApp.boot = boot;
})();
;
/* === js/bg.preset.js === */
// assets/js/bg.preset.js
// Applies selected background animation preset (bg-1..bg-4) across all pages.
(function(){
  const KEY = "ft_bg_preset_v1"; // values: 1|2|3|4
  function apply(){
    const v = String(localStorage.getItem(KEY) || "1");
    const html = document.documentElement;
    html.classList.toggle("anim-off", localStorage.getItem("ft_anim_on") === "0");
    html.classList.remove("bg-1","bg-2","bg-3","bg-4");
    html.classList.add(v==="2"?"bg-2":v==="3"?"bg-3":v==="4"?"bg-4":"bg-1");
  }
  window.addEventListener("storage", (e)=>{ if(e.key===KEY || e.key==="ft_anim_on") apply(); });
  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded", apply);
  }else{
    apply();
  }
  // expose helper for settings UI
  window.FT_applyBgPreset = apply;
})();
;
/* === js/app.js === */
document.addEventListener("DOMContentLoaded", async () => {
  if (await window.FTGenSync.ready) window.FTApp.boot();
});
;
/* === js/ui/modal.behavior.js === */
// assets/js/ui/modal.behavior.js
// Close modals by clicking outside (backdrop) + ESC.
// Safe: only toggles .hidden on elements with class .modal.
(function(){
  function closeModal(modal){
    if(!modal) return;
    modal.classList.add('hidden');
  }

  function init(){
    const modals = Array.from(document.querySelectorAll('.modal'));
    // Backdrop click (works even if modal has inner overlay wrappers)
    for(const m of modals){
      const isInsideCard = (target)=> !!target.closest?.('.modal-card, .modalCard, .dialog, .panel, .set-box');

      m.addEventListener('click', (e)=>{
        if(!isInsideCard(e.target)) closeModal(m);
      });
      m.addEventListener('touchstart', (e)=>{
        if(!isInsideCard(e.target)) closeModal(m);
      }, {passive:true});
    }

    // ESC closes top-most visible modal
    document.addEventListener('keydown', (e)=>{
      if(e.key !== 'Escape') return;
      const open = modals.filter(x => !x.classList.contains('hidden'));
      const top = open[open.length - 1];
      if(top) closeModal(top);
    });

    // Also ensure common cancel buttons close their modal
    const pairs = [
      ['login-cancel','login'],
      ['m-cancel','editModal'],
    ];
    for(const [btnId, modalId] of pairs){
      const b = document.getElementById(btnId);
      const m = document.getElementById(modalId);
      if(b && m){
        b.addEventListener('click', ()=>closeModal(m));
      }
    }
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  }else{
    init();
  }
})();
;
/* === js/mcp.js === */
(() => {
  "use strict";
  const open = document.getElementById("gm-open");
  if (!open) return;
  const desktop = !!document.getElementById("profile-toggle");
  const dialog = document.createElement("dialog");
  dialog.id = "gm-dialog";
  dialog.setAttribute("aria-labelledby", "gm-title");
  dialog.lang = "hy";
  dialog.innerHTML = desktop ? `
    <header class="gm-head">
      <span class="gm-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="26" height="26"><path d="M10 3Q10 12 19 12Q10 12 10 21Q10 12 1 12Q10 12 10 3ZM19 2V8M16 5H22M19 17V21M17 19H21"/></svg>
      </span>
      <div class="gm-brand">
        <h2 id="gm-title">Claude AI <span>/</span> MCP</h2>
        <small>Տոհմածառի տվյալներ · ըստ ընտրված իրավունքի</small>
      </div>
      <div id="gm-global" hidden>
        <button id="gm-toggle" type="button" role="switch" aria-label="MCP մուտք տոհմածառին" aria-checked="false"></button>
      </div>
      <button type="button" id="gm-close" aria-label="Փակել" autofocus>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M6 18 18 6"/></svg>
      </button>
    </header>
    <div id="gm-notice" role="status" aria-live="polite"></div>
    <button id="gm-refresh" type="button" hidden>Փորձել կրկին</button>
    <div id="gm-off" hidden>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 5v6c0 5 4 9 8 11 4-2 8-6 8-11V5zM9 12l2 2 4-4"/></svg>
      <h3>Արտաքին մուտքն անջատված է</h3>
      <p>Միացրեք MCP-ն, որպեսզի Claude Code-ում կամ այլ համատեղելի ծրագրում կարողանաք հարցեր տալ ձեր տոհմածառի մասին։</p>
      <p>Մուտքի համար անհրաժեշտ է նաև բանալի։ Դուք եք որոշում՝ տրամադրել միայն վիճակագրություն, թե նաև անուններ ու ընտանեկան կապեր։</p>
      <button id="gm-enable" type="button" class="gm-primary">Միացնել MCP-ն</button>
    </div>
    <div id="gm-access" hidden>
      <div class="gm-tabs" role="tablist" aria-label="MCP գործիքներ">
        <button type="button" role="tab" id="gm-tab-keys" aria-selected="true" aria-controls="gm-keys">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M13 13a6 6 0 1 1 3 3l-3 3h-3v3H3v-5zM17 7h.1"/></svg>Բանալիներ
        </button>
        <button type="button" role="tab" id="gm-tab-connect" aria-selected="false" aria-controls="gm-connect" tabindex="-1">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m8 8-5 4 5 4m8-8 5 4-5 4M14 4l-4 16"/></svg>Միացում
        </button>
        <button type="button" role="tab" id="gm-tab-check" aria-selected="false" aria-controls="gm-check" tabindex="-1">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 12h5l3-8 4 16 3-8h5"/></svg>Ստուգում
        </button>
      </div>
      <div class="gm-pages">
        <section id="gm-keys" role="tabpanel" aria-labelledby="gm-tab-keys">
          <div class="gm-list">
            <h3>Գործող բանալիներ <span id="gm-count"></span></h3>
            <div id="gm-grants"></div>
            <p class="gm-hint">Բանալին հետ կանչելուց հետո դրանով այլևս հնարավոր չէ տվյալներ ստանալ։ Նախկինում ստացված տվյալները չեն ջնջվում։</p>
          </div>
          <form id="gm-issue" novalidate>
            <h3>Նոր բանալի</h3>
            <label for="gm-label">Բանալու անվանումը</label>
            <input id="gm-label" maxlength="60" required placeholder="Օրինակ՝ Անիի համակարգիչ" autocomplete="off" aria-describedby="gm-label-error">
            <small id="gm-label-error" role="alert"></small>
            <div class="gm-choices">
              <label>Մուտքի իրավունք
                <select id="gm-role">
                  <option value="summary">Վիճակագրություն</option>
                  <option value="reader">Ընթերցող</option>
                  <option value="editor">Խմբագիր</option>
                </select>
              </label>
              <label>Ժամկետ
                <select id="gm-days">
                  <option value="1">1 օր</option><option value="7">7 օր</option><option value="30">30 օր</option>
                </select>
              </label>
            </div>
            <p id="gm-description" aria-live="polite"></p>
            <button type="submit" class="gm-primary">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M12 5v14"/></svg>Ստեղծել բանալի
            </button>
            <small>Բանալին տրամադրեք միայն վստահելի անձի։</small>
          </form>
          <div id="gm-secret" class="gm-box" hidden>
            <h3>Պահեք նոր բանալին</h3>
            <p>Այն ցուցադրվում է միայն մեկ անգամ։ Մի ուղարկեք զրույցով և մի պահեք Git-ում։</p>
            <input type="password" id="gm-key" readonly aria-label="Նոր բանալի" autocomplete="off">
            <button type="button" data-copy="gm-key" class="gm-primary">Պատճենել բանալին</button>
            <button id="gm-done" type="button">Պահեցի</button>
          </div>
        </section>
        <section id="gm-connect" role="tabpanel" aria-labelledby="gm-tab-connect" hidden>
          <h3>Միացում Claude Code-ին</h3>
          <ol>
            <li>Ստեղծեք բանալի և այն վերագրեք <code>GEN_MCP_TOKEN</code> միջավայրի փոփոխականին։</li>
            <li>Այս կարգավորումն ավելացրեք ձեր նախագծի <code>.mcp.json</code> ֆայլում։</li>
            <li>Նորից բացեք Claude Code-ը և հարցրեք՝ «Քանի՞ մարդ կա իմ տոհմածառում»։</li>
          </ol>
          <div class="gm-code">
            <div><code>.mcp.json</code><button type="button" data-copy="gm-config">Պատճենել</button></div>
            <pre id="gm-config" tabindex="0"></pre>
          </div>
          <p>Հարցման արդյունքները հասանելի կլինեն ձեր ընտրած ծրագրին։</p>
          <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer">Claude Code-ի ուղեցույց ↗</a>
        </section>
        <section id="gm-check" role="tabpanel" aria-labelledby="gm-tab-check" hidden>
          <h3>Ստուգել բանալին</h3>
          <p>Հարցումն ուղարկվում է միայն GEN-ին։ Ստուգման ընթացքում Claude-ին տվյալներ չեն փոխանցվում։</p>
          <form id="gm-test">
            <input id="gm-probe" type="password" aria-label="Ստուգվող բանալի" placeholder="Տեղադրեք բանալին" autocomplete="off">
            <button class="gm-primary">Ստուգել կապը</button>
          </form>
          <div id="gm-output" role="status" aria-live="polite"></div>
          <div id="gm-reader" hidden>
            <h3>Որոնում տոհմածառում</h3>
            <form id="gm-find" novalidate>
              <input aria-label="Անուն կամ ազգանուն" id="gm-query" maxlength="100" required placeholder="Անուն կամ ազգանուն">
              <button>Փնտրել</button>
            </form>
            <div id="gm-results"></div>
            <output id="gm-relations" aria-live="polite"></output>
          </div>
        </section>
      </div>
    </div>` : `
    <div class="gm-head"><h2 id="gm-title">🤖 Claude AI / MCP</h2>
      <button type="button" id="gm-close" aria-label="Փակել">×</button>
    </div>
    <div class="gm-body">
      <p>Միացրեք Claude Code-ը կամ այլ MCP ծրագիր ձեր պահպանված տոհմածառին՝ ընտրված իրավունքով (միայն վիճակագրություն, ընթերցում կամ խմբագրում)։ Մուտքը հետ կանչելը չի ջնջի նախկինում ստացված տվյալները։</p>
      <div id="gm-notice" role="status" aria-live="polite"></div>
      <button id="gm-refresh" type="button" hidden>Փորձել կրկին</button>
      <div class="gm-line" id="gm-global" hidden>
        <strong>Մուտք իմ տոհմածառին</strong>
        <button id="gm-toggle" type="button" role="switch" aria-checked="false"></button>
      </div>
      <section id="gm-access" hidden>
        <h3>Մուտքի բանալիներ</h3>
        <div id="gm-grants"></div>
        <form id="gm-issue">
          <label>Իմ կամ աշխատակցի անունը
            <input id="gm-label" maxlength="60" required placeholder="Օրինակ՝ Անի" autocomplete="off">
          </label>
          <div class="gm-choices">
            <label>Դեր<select id="gm-role">
              <option value="summary">Վիճակագրություն</option>
              <option value="reader">Ընթերցող</option>
              <option value="editor">Խմբագիր</option>
            </select></label>
            <label>Ժամկետ<select id="gm-days">
              <option value="1">1 օր</option><option value="7">7 օր</option><option value="30">30 օր</option>
            </select></label>
          </div>
          <p id="gm-description"></p>
          <p>Բանալին ստացողը կունենա ընտրված իրավունքները։ Անունը միայն ձեր ցուցակի համար է։ Տվեք միայն վստահելի անձի։</p>
          <button class="gm-primary">Ստեղծել բանալի</button>
        </form>
        <div id="gm-secret" hidden>
          <strong>Պահեք բանալին հիմա</strong>
          <p>Փակելուց հետո այն այլևս չի ցուցադրվի։ Մի տեղադրեք բանալին զրույցում կամ Git-ում։</p>
          <div class="gm-line"><input type="password" id="gm-key" readonly aria-label="Բանալի" autocomplete="off">
            <button type="button" data-copy="gm-key">Պատճենել</button></div>
          <button id="gm-done" type="button">Պահեցի</button>
        </div>
        <h3>MCP ստուդիա</h3>
        <p>Claude Code-ի համար սահմանեք GEN_MCP_TOKEN միջավայրի փոփոխականը ձեր բանալիով։ Ձեր անձնական նախագծի .mcp.json ֆայլի մեջ ավելացրեք այս կարգավորումը և նորից բացեք Claude Code-ը։</p>
        <pre id="gm-config"></pre>
        <button type="button" data-copy="gm-config">Պատճենել կարգավորումը</button>
        <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer">Միացման ուղեցույց ↗</a>
        <p>Օրինակ՝ «Քանի՞ մարդ կա իմ տոհմածառում»։ Հարցման արդյունքները հասանելի կլինեն ձեր ընտրած ծրագրին։</p>
        <h3>Ախտորոշում</h3>
        <p>Ստուգեք հասանելի գործիքներն ու վիճակագրությունը հենց GEN-ում՝ առանց Claude-ին տվյալ ուղարկելու։</p>
        <form id="gm-test">
          <input id="gm-probe" type="password" aria-label="Ստուգվող բանալի" placeholder="Մուտքագրեք ձեր բանալին" autocomplete="off">
          <button>Ստուգել կապը</button>
        </form>
        <output id="gm-output" aria-live="polite"></output>
        <div id="gm-reader" hidden>
          <h3>Փորձարկել ընթերցողի գործիքները</h3>
          <form id="gm-find">
            <input aria-label="Անուն կամ ազգանուն" id="gm-query" maxlength="100" required placeholder="Անուն կամ ազգանուն">
            <button>Փնտրել</button>
          </form>
          <div id="gm-results"></div>
          <output id="gm-relations" aria-live="polite"></output>
        </div>
      </section>
    </div>`;
  document.body.append(dialog);
  const el = id => dialog.querySelector("#gm-" + id);
  const endpoint = location.origin + "/api/gen/mcp";
  el("config").textContent = JSON.stringify({mcpServers: {gen: {
    type: "http", url: endpoint, headers: {Authorization: "Bearer ${GEN_MCP_TOKEN}"}
  }}}, null, 2);

  let state, owner, revision = 0, updating = false;
  const tabs = [...dialog.querySelectorAll('[role="tab"]')];
  function page(tab) {
    if (!tab) return;
    for (const item of tabs) {
      item.setAttribute("aria-selected", String(item === tab));
      item.tabIndex = item === tab ? 0 : -1;
      document.getElementById(item.getAttribute("aria-controls")).hidden = item !== tab;
    }
    dialog.querySelector(".gm-pages").scrollTop = 0;
  }
  function labelError(message) {
    if (!desktop) return;
    el("label-error").textContent = message;
    el("label").setAttribute("aria-invalid", String(!!message));
  }
  if (desktop) {
    tabs.forEach((tab, index) => {
      tab.onclick = () => page(tab);
      tab.onkeydown = event => {
        const next = {ArrowLeft:index-1, ArrowRight:index+1, Home:0, End:tabs.length-1}[event.key];
        if (next === undefined) return;
        event.preventDefault();
        const target = tabs[(next + tabs.length) % tabs.length];
        page(target);
        target.focus();
      };
    });
    el("enable").onclick = () => update({action:"toggle",enabled:true});
    el("label").oninput = () => labelError("");
  }
  function expiry(time) {
    const date = new Date(time);
    const pad = n => String(n).padStart(2,"0");
    return [pad(date.getDate()),pad(date.getMonth()+1),date.getFullYear()].join(".") +
      " · " + pad(date.getHours()) + ":" + pad(date.getMinutes());
  }
  const describe = () => {
    const map = {
      summary: "Միայն մարդկանց և կապերի քանակը՝ առանց անունների։",
      reader: "Վիճակագրություն, անուններով և տարեթվերով որոնում, ծնող–երեխա կապեր։",
      editor: "Ամբողջական ընթերցում + ավելացնել, փոխել, կապել, վերականգնելի ջնջել և պատմություն պահել։ Տրամադրեք միայն վստահելի ծրագրին։",
    };
    el("description").textContent = map[el("role").value] || map.summary;
  };
  el("role").onchange = describe;
  let lookup = 0;
  function resetSearch() {
    lookup++;
    el("reader").hidden = true;
    el("query").value = "";
    el("results").replaceChildren();
    el("relations").textContent = "";
    el("find").onsubmit = null;
  }
  function clearSecret() {
    resetSearch();
    el("secret").hidden = true;
    el("key").value = el("probe").value = el("output").textContent = "";
    if (desktop) {
      delete el("output").dataset.result;
      el("probe").placeholder = "Տեղադրեք բանալին";
    }
    el("issue").hidden = (state?.grants.length || 0) >= 5;
    labelError("");
    if (desktop) el("grants").inert = false;
  }
  function render(data) {
    const { token, ...status } = data;
    state = status;
    el("global").hidden = false;
    el("access").hidden = !state.enabled;
    if (desktop) {
      el("off").hidden = state.enabled;
      el("count").textContent = state.grants.length + " / 5";
    }
    el("toggle").setAttribute("aria-checked", String(state.enabled));
    el("toggle").textContent = state.enabled ? "Միացված է" : "Անջատված է";
    el("grants").replaceChildren();
    if (!state.grants.length) {
      const empty = document.createElement("p");
      empty.className = "gm-empty";
      empty.textContent = desktop ? "Դեռ բանալի չկա։ Սկսեք նոր բանալի ստեղծելով։" : "Գործող բանալի չկա։";
      el("grants").append(empty);
    }
    for (const grant of state.grants) {
      const row = document.createElement("div");
      row.className = "gm-line";
      const label = document.createElement("div");
      label.textContent = grant.label;
      const info = document.createElement("small");
      const role = grant.role === "editor" ? "Խմբագիր" : grant.role === "reader" ? "Ընթերցող" : "Վիճակագրություն";
      if (desktop) {
        const tag = document.createElement("span");
        tag.className = "gm-role";
        tag.textContent = role;
        label.append(tag);
        info.textContent = "Մինչև " + expiry(grant.expires);
      } else {
        info.textContent = role + " · " + new Date(grant.expires).toLocaleString("hy-AM");
      }
      label.append(info);
      const revoke = document.createElement("button");
      revoke.textContent = "Հետ կանչել";
      revoke.setAttribute("aria-label", "Հետ կանչել «" + grant.label + "» բանալին");
      revoke.onclick = () => {
        if (confirm("Հետ կանչե՞լ «" + grant.label + "» բանալին։")) update({action:"revoke", slot:grant.slot});
      };
      row.append(label, revoke);
      el("grants").append(row);
    }
    clearSecret();
    if (token) {
      el("issue").reset();
      describe();
      el("issue").hidden = true;
      el("secret").hidden = false;
      if (desktop) {
        el("grants").inert = true;
        el("probe").placeholder = "Կստուգվի նոր ստեղծված բանալին";
      }
      el("key").value = token;
      el("key").focus();
    }
    el("notice").textContent = data.conflict ? "Ցանկը փոխվել է։ Կրկին փորձեք։" :
      !state.enabled && !desktop ? "Արտաքին ծրագրերը մուտք չունեն։" :
      state.grants.length === 5 && !token ? "Նոր բանալի ստեղծելու համար հետ կանչեք գործողներից մեկը։" : "";
  }
  async function update(action) {
    if (updating) return;
    updating = true;
    const rev = ++revision;
    resetSearch();
    el("notice").textContent = "Ստուգվում է…";
    el("refresh").hidden = true;
    dialog.querySelectorAll("button:not(#gm-close),input,select").forEach(b => b.disabled = true);
    try {
      const res = await fetch(endpoint + "/access", {
        method: "POST", credentials: "same-origin", cache: "no-store",
        headers: {"Content-Type":"application/json"}, signal: AbortSignal.timeout(30000),
        body: JSON.stringify({...action, userId:owner}),
      });
      if (res.status === 401 || res.status === 409) return location.replace("/login");
      if (!res.ok) throw Object.assign(new Error(), {status:res.status});
      const data = await res.json();
      if (rev === revision && dialog.open) {
        render(data);
        if (desktop && action.action === "toggle" && data.enabled) page(tabs[0]);
      }
    } catch (error) {
      if (rev !== revision) return;
      clearSecret();
      el("access").hidden = el("global").hidden = true;
      if (desktop) el("off").hidden = true;
      el("notice").textContent = error.status === 429 ? "Հարցումները շատ են։ Փորձեք մեկ րոպեից։" :
        "Չհաջողվեց ստուգել մուտքերը։ Թարմացրեք ցանկը։";
      el("refresh").hidden = false;
    } finally {
      if (rev === revision) {
        updating = false;
        dialog.querySelectorAll("button,input,select").forEach(b => b.disabled = false);
        if (desktop && !el("secret").hidden) el("key").focus();
      }
    }
  }
  open.onclick = async () => {
    if (!await window.FTGenSync?.ready || dialog.open) return;
    owner = window.FTGenSync.getUserId();
    if (!owner) return location.replace("/login");
    el("global").hidden = el("access").hidden = true;
    if (desktop) el("off").hidden = true;
    page(tabs[0]);
    describe();
    dialog.showModal();
    dialog.scrollTop = 0;
    update({action:"status"});
  };
  el("close").onclick = () => dialog.close();
  dialog.onclose = () => {
    revision++;
    updating = false;
    clearSecret();
    el("issue").reset();
    el("grants").replaceChildren();
    state = owner = null;
    if (desktop) document.getElementById("profile-toggle")?.focus({preventScroll:true});
  };
  el("refresh").onclick = () => update({action:"status"});
  el("done").onclick = () => {
    revision++;
    clearSecret();
    if (desktop) {
      el("notice").textContent = state.grants.length === 5 ? "Նոր բանալի ստեղծելու համար հետ կանչեք գործողներից մեկը։" : "";
      (el("issue").hidden ? tabs[0] : el("label")).focus();
    }
  };
  el("toggle").onclick = () => {
    if (state.enabled && !confirm("Անջատե՞լ կապը և անվավեր դարձնել բոլոր բանալիները։")) return;
    update({action:"toggle", enabled:!state.enabled});
  };
  el("issue").onsubmit = event => {
    event.preventDefault();
    const slot = [1,2,3,4,5].find(n => !state.grants.some(g => g.slot === n));
    const label = el("label").value.trim();
    if (!label) {
      labelError("Գրեք բանալու անվանումը։");
      el("label").focus();
      return;
    }
    if (slot && label) update({action:"issue",slot,label,role:el("role").value,days:Number(el("days").value)});
  };
  for (const button of dialog.querySelectorAll("[data-copy]")) {
    button.onclick = async () => {
      const source = dialog.querySelector("#" + button.dataset.copy);
      if (!source.value && !source.textContent) return;
      try {
        await navigator.clipboard.writeText(source.value || source.textContent);
        const label = button.dataset.original || button.textContent;
        button.dataset.original = label;
        button.textContent = "Պատճենված է";
        setTimeout(() => button.textContent = label, 1400);
      } catch {
        if (source.select) source.select();
        else window.getSelection().selectAllChildren(source);
        el("notice").textContent = "Պատճենեք ընտրված տեքստը ձեռքով։";
      }
    };
  }
  function enableSearch(rpc) {
    el("reader").hidden = false;
    const display = person => person.name + " (" + person.id + ")";
    async function run(name, args, show) {
      const current = ++lookup;
      el("relations").textContent = "Բեռնվում է…";
      try {
        const result = await rpc(current + 3, "tools/call", {name, arguments:args});
        if (current !== lookup) return;
        el("relations").textContent = "";
        show(JSON.parse(result.content[0].text));
      } catch {
        if (current === lookup) el("relations").textContent = "Հարցումը չհաջողվեց։ Ստուգեք կապը։";
      }
    }
    el("find").onsubmit = event => {
      event.preventDefault();
      const name = el("query").value.trim();
      if (!name) {
        el("relations").textContent = "Գրեք անուն կամ ազգանուն։";
        el("query").focus();
        return;
      }
      el("results").replaceChildren();
      run("find_people", {name}, matches => {
        if (!matches.length) el("relations").textContent = "Արդյունք չկա։";
        for (const person of matches) {
          const button = document.createElement("button");
          button.type = "button";
          button.textContent = display(person);
          button.onclick = () => run("family_links", {id:person.id}, links => {
            if (!links.member) return el("relations").textContent = "Տվյալները փոխվել են։ Կրկին փնտրեք։";
            el("relations").textContent = display(links.member) + "\\nԾնող՝ " +
              (links.parent ? display(links.parent) : "նշված չէ") + "\\nԵրեխաներ՝ " + links.totalChildren +
              "\\n" + links.children.map(display).join(", ") + (links.totalChildren > 50 ? "…" : "");
          });
          el("results").append(button);
        }
      });
    };
  }
  el("test").onsubmit = async event => {
    event.preventDefault();
    if (updating) return;
    const rev = ++revision;
    const token = el("probe").value.trim() || el("key").value;
    resetSearch();
    if (desktop) delete el("output").dataset.result;
    if (!token) {
      el("output").textContent = "Նախ մուտքագրեք կամ ստեղծեք բանալի։";
      el("probe").focus();
      return;
    }
    el("probe").value = "";
    el("output").textContent = "Ստուգվում է…";
    async function rpc(id, method, params) {
      const r = await fetch(endpoint, {
        method:"POST", credentials:"omit", redirect:"error", signal:AbortSignal.timeout(20000),
        headers: { Authorization:"Bearer " + token, "Content-Type":"application/json", Accept:"application/json, text/event-stream" },
        body:JSON.stringify({jsonrpc:"2.0",id,method,params}),
      });
      if (!r.ok) throw Error();
      const { result } = await r.json();
      if (!result || result.isError) throw Error();
      return result;
    }
    try {
      const list = await rpc(1,"tools/list",{});
      if (rev !== revision) return;
      const summary = await rpc(2,"tools/call",{name:"tree_summary",arguments:{}});
      const info = JSON.parse(summary.content[0].text);
      if (rev !== revision) return;
      if (list.tools.some(t => t.name === "find_people")) enableSearch(rpc);
      if (desktop) {
        const output = el("output");
        output.dataset.result = "success";
        const modeLabel = list.tools.some(t => t.name === "add_person") ? "Խմբագիր" : el("reader").hidden ? "Վիճակագրություն" : "Ընթերցող";
        output.textContent = "Կապը գործում է · " + modeLabel;
        const stats = document.createElement("dl");
        for (const [name, value] of [["Անձինք", info.people], ["Կապեր", info.links], ["Չգտնված ծնողներ", info.missingParents]]) {
          const pair = document.createElement("div");
          const title = document.createElement("dt");
          const count = document.createElement("dd");
          title.textContent = name;
          count.textContent = value;
          pair.append(title, count);
          stats.append(pair);
        }
        output.append(stats);
        return;
      }
      el("output").textContent = "Կապը գործում է։ Մարդիկ՝ " + info.people +
        " · կապեր՝ " + info.links + " · չգտնված ծնողներ՝ " + info.missingParents +
        "։ Գործիքներ՝ " + list.tools.map(t=>t.name).join(", ");
    } catch {
      if (rev === revision) {
        if (desktop) el("output").dataset.result = "error";
        el("output").textContent = "Կապը չհաստատվեց։ Ստուգեք բանալին, ժամկետն ու հասանելիությունը։";
      }
    }
  };
})();
;
/* === js/share.js === */
(() => {
  "use strict";
  const openBtn = document.getElementById("btn-share");
  if (!openBtn) return;

  const t = (k, ...a) => (window.FTI18N?.t ? window.FTI18N.t(k, ...a) : k);

  const dialog = document.createElement("dialog");
  dialog.id = "sh-dialog";
  dialog.setAttribute("aria-labelledby", "sh-title");
  document.body.append(dialog);

  let busy = false;
  let links = [];

  function getLineages() {
    const K = window.FTKinship;
    const people = window.FTAppState?.getPeople?.() || window.FT?.people || [];
    const branches = window.FTAppState?.getBranches?.() || window.FT?.branches || [];
    const savedRoot = window.FTAppState?.getRootId?.() || null;
    if (!K || !people.length) return [];
    const stats = K.computeTreeStats(people, branches, savedRoot);
    return stats.branches || [];
  }

  function buildMarkup(presetClan = "") {
    const lineages = getLineages();
    const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const scopeOpts = [`<option value="">${esc(t("shareScopeAll"))}</option>`]
      .concat(lineages.map((b) => `<option value="${esc(b.key)}"${presetClan && (presetClan === b.key || presetClan === b.founderId) ? " selected" : ""}>${esc(b.name)} (${b.total})</option>`))
      .join("");

    dialog.innerHTML = `
      <header class="sh-head">
        <div class="sh-head-left">
          <span class="sh-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5 15.4 17.5M15.4 6.5 8.6 10.5"/></svg>
          </span>
          <div>
            <h2 id="sh-title">${esc(t("shareTitle"))}</h2>
            <small>${esc(t("shareSubtitle"))}</small>
          </div>
        </div>
        <button type="button" id="sh-close" aria-label="${esc(t("close"))}">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
        </button>
      </header>
      <div class="sh-body">
        <div id="sh-notice" role="status" aria-live="polite"></div>

        <section class="sh-secret" id="sh-secret" hidden>
          <div class="sh-secret-head">
            <span class="sh-ok-dot" aria-hidden="true"></span>
            <h3>${esc(t("shareCreatedTitle"))}</h3>
          </div>
          <p>${esc(t("shareOnceNote"))}</p>
          <input type="text" id="sh-url" readonly aria-label="${esc(t("shareTitle"))}" autocomplete="off" />
          <div class="sh-secret-actions">
            <button type="button" id="sh-copy" class="sh-primary">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              <span>${esc(t("shareCopy"))}</span>
            </button>
            <button type="button" id="sh-done" class="sh-secondary">${esc(t("shareDone"))}</button>
          </div>
        </section>

        <form class="sh-form" id="sh-create-form" novalidate>
          <h3>${esc(t("shareNew"))}</h3>
          <label class="sh-field">
            <span>${esc(t("shareLabel"))}</span>
            <input type="text" id="sh-label" maxlength="60" placeholder="${esc(t("shareLabelPlaceholder"))}" autocomplete="off" required />
          </label>
          <div class="sh-row-2">
            <label class="sh-field">
              <span>${esc(t("shareScopeLabel"))}</span>
              <select id="sh-scope">${scopeOpts}</select>
            </label>
            <label class="sh-field">
              <span>${esc(t("shareExpiry"))}</span>
              <select id="sh-days">
                <option value="7" selected>${esc(t("shareDays7"))}</option>
                <option value="30">${esc(t("shareDays30"))}</option>
                <option value="90">${esc(t("shareDays90"))}</option>
              </select>
            </label>
          </div>
          <div class="sh-modes">
            <label class="sh-mode-card" data-mode="view">
              <input type="radio" name="sh-mode" value="view" checked />
              <div class="sh-mode-top">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                <strong>${esc(t("shareModeView"))}</strong>
                <span class="sh-mode-dot" aria-hidden="true"></span>
              </div>
              <small>${esc(t("shareModeViewDesc"))}</small>
            </label>
            <label class="sh-mode-card" data-mode="edit">
              <input type="radio" name="sh-mode" value="edit" />
              <div class="sh-mode-top">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                <strong>${esc(t("shareModeEdit"))}</strong>
                <span class="sh-mode-dot" aria-hidden="true"></span>
              </div>
              <small>${esc(t("shareModeEditDesc"))}</small>
            </label>
          </div>
          <label class="sh-confirm-card" for="sh-confirm">
            <input type="checkbox" id="sh-confirm" required />
            <span>${esc(t("shareConfirmLegal"))} <a href="/privacy#gen" target="_blank" rel="noopener noreferrer">${esc(t("shareRules"))} ↗</a></span>
          </label>
          <button type="submit" class="sh-primary sh-submit" id="sh-submit">${esc(t("shareCreateBtn"))}</button>
        </form>

        <section class="sh-list">
          <h3>${esc(t("shareActive"))} <span class="sh-count-pill"><span id="sh-count">0</span> / 10</span></h3>
          <div class="sh-links" id="sh-links"></div>
        </section>
      </div>
    `;

    dialog.querySelector("#sh-close").onclick = () => dialog.close();
    dialog.querySelector("#sh-done").onclick = () => {
      dialog.querySelector("#sh-url").value = "";
      dialog.querySelector("#sh-secret").hidden = true;
    };
    dialog.querySelector("#sh-copy").onclick = async () => {
      const inp = dialog.querySelector("#sh-url");
      if (!inp.value) return;
      try {
        await navigator.clipboard.writeText(inp.value);
        notice(t("shareCopied"));
      } catch {
        inp.select();
        notice(t("shareCopyManual"));
      }
    };
    dialog.querySelector("#sh-create-form").onsubmit = onCreate;
  }

  function notice(msg, kind = "ok") {
    const el = dialog.querySelector("#sh-notice");
    if (!el) return;
    el.dataset.kind = kind;
    el.textContent = msg || "";
  }

  function fmtExpiry(ts) {
    if (!ts) return t("shareNoExpiry");
    const d = new Date(ts);
    const pad = (n) => String(n).padStart(2, "0");
    return `${t("shareUntil")} ${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
  }

  function renderLinks() {
    const wrap = dialog.querySelector("#sh-links");
    const count = dialog.querySelector("#sh-count");
    if (!wrap || !count) return;
    count.textContent = String(links.length);
    wrap.replaceChildren();
    if (!links.length) {
      const p = document.createElement("p");
      p.className = "sh-empty";
      p.textContent = t("shareEmpty");
      wrap.append(p);
      return;
    }
    for (const item of links) {
      const row = document.createElement("div");
      row.className = "sh-item";

      const main = document.createElement("div");
      main.className = "sh-item-main";
      const title = document.createElement("div");
      title.className = "sh-item-title";
      const lbl = document.createElement("span");
      lbl.textContent = item.label;
      const badge = document.createElement("span");
      badge.className = "sh-badge";
      badge.dataset.mode = item.mode;
      badge.textContent = item.mode === "edit" ? t("shareModeEdit") : t("shareModeView");
      const scopeBadge = document.createElement("span");
      scopeBadge.className = "sh-badge sh-scope-badge";
      scopeBadge.dataset.scoped = item.scopeClan ? "1" : "0";
      scopeBadge.textContent = item.scopeClan ? `${t("shareScopeBadge")}: ${item.scopeName || item.scopeClan}` : t("shareBadgeAll");
      title.append(lbl, badge, scopeBadge);
      const meta = document.createElement("small");
      meta.textContent = fmtExpiry(item.expiresAt);
      main.append(title, meta);

      const rev = document.createElement("button");
      rev.type = "button";
      rev.className = "sh-revoke";
      rev.textContent = t("shareRevoke");
      rev.onclick = () => onRevoke(item);

      row.append(main, rev);
      wrap.append(row);
    }
  }

  async function api(url, opts) {
    const res = await fetch(url, Object.assign({
      credentials: "same-origin",
      cache: "no-store",
      signal: AbortSignal.timeout(20000),
      headers: { "Content-Type": "application/json" },
    }, opts || {}));
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) {
      location.replace("/login");
      throw new Error("Unauthorized");
    }
    if (!res.ok || data?.ok === false) {
      throw new Error(data?.error || t("shareErrGeneric"));
    }
    return data;
  }

  async function loadLinks() {
    notice("");
    try {
      const data = await api("/api/gen/share", { method: "GET" });
      links = Array.isArray(data.links) ? data.links : [];
      renderLinks();
    } catch (err) {
      notice(err.message || t("shareErrGeneric"), "error");
    }
  }

  async function onCreate(e) {
    e.preventDefault();
    if (busy) return;
    const label = dialog.querySelector("#sh-label").value.trim();
    if (!label) {
      notice(t("shareLabelRequired"), "error");
      dialog.querySelector("#sh-label").focus();
      return;
    }
    const mode = dialog.querySelector('input[name="sh-mode"]:checked')?.value === "edit" ? "edit" : "view";
    const days = Number(dialog.querySelector("#sh-days").value);
    const scopeClan = dialog.querySelector("#sh-scope")?.value?.trim() || null;
    const scopeName = scopeClan
      ? (dialog.querySelector("#sh-scope")?.selectedOptions?.[0]?.textContent || "").replace(/\s*\(\d+\)\s*$/, "").trim() || null
      : null;
    busy = true;
    const btn = dialog.querySelector("#sh-submit");
    btn.disabled = true;
    notice("");
    try {
      const payload = { action: "create", label, mode, days, confirmSharing: dialog.querySelector("#sh-confirm").checked };
      if (scopeClan) {
        payload.scopeClan = scopeClan;
        if (scopeName) payload.scopeName = scopeName;
      }
      const data = await api("/api/gen/share", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      links = Array.isArray(data.links) ? data.links : links;
      renderLinks();
      dialog.querySelector("#sh-label").value = "";
      dialog.querySelector("#sh-confirm").checked = false;
      if (data.url) {
        const inp = dialog.querySelector("#sh-url");
        inp.value = data.url;
        dialog.querySelector("#sh-secret").hidden = false;
        inp.focus();
        inp.select();
      }
    } catch (err) {
      notice(err.message || t("shareErrGeneric"), "error");
    } finally {
      busy = false;
      btn.disabled = false;
    }
  }

  async function onRevoke(item) {
    if (busy) return;
    if (!confirm(t("shareConfirmRevoke", item.label))) return;
    busy = true;
    try {
      const data = await api("/api/gen/share", {
        method: "POST",
        body: JSON.stringify({ action: "revoke", slot: item.slot }),
      });
      links = Array.isArray(data.links) ? data.links : [];
      renderLinks();
      notice(t("shareRevoked"));
    } catch (err) {
      notice(err.message || t("shareErrGeneric"), "error");
    } finally {
      busy = false;
    }
  }

  function openDialog(presetClan = "", presetLabel = "") {
    if (document.body.dataset.shareMode) return;
    document.getElementById("profile-tools")?.hidePopover?.();
    buildMarkup(presetClan);
    if (presetLabel) {
      const lbl = dialog.querySelector("#sh-label");
      if (lbl) lbl.value = presetLabel;
    }
    if (!dialog.open) dialog.showModal();
    loadLinks();
  }

  openBtn.addEventListener("click", () => openDialog());
  window.FTShare = {
    open: () => openDialog(),
    openForLineage: (clanKey, clanName) => {
      document.getElementById("usersModal")?.classList.add("hidden");
      openDialog(clanKey || "", clanName || "");
    },
  };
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
