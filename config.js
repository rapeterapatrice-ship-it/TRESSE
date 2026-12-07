/*
 * CONFIGURATION DU SITE — modifiez uniquement les valeurs de ce fichier.
 *
 * FORMAT DES NUMÉROS :
 * - phone : format international AVEC le signe + pour les appels et les SMS.
 *   Exemple : "+261 34 00 000 00" ou "+261340000000".
 * - whatsapp : format international SANS le signe +, ni espaces, pour WhatsApp.
 *   Exemple : "261340000000".
 *
 * AJOUTER / MODIFIER UN MODÈLE :
 * 1. Copiez un bloc entre accolades dans la liste `styles`.
 * 2. Donnez-lui un `id` unique sans espace.
 * 3. Modifiez `name`, `description`, `price` et `image`.
 * 4. `image` pointe vers un fichier local, par exemple "images/tresse5.jpg".
 *    La page n'impose aucune limite de resolution ni de qualite; le navigateur adapte
 *    seulement l'affichage a la taille de la carte. Si la photo est absente, une
 *    vignette de secours s'affiche automatiquement.
 *
 * AJOUTER / MODIFIER LES INFORMATIONS D’UNE PHOTO :
 * - Déposez votre photo dans le dossier `images/`.
 * - Ajoutez un bloc dans `gallery` avec un `image` (ex. "images/mon-modele.jpg"),
 *   un `styleId` correspondant à un modèle, une courte `caption` et son crédit.
 * - Associez la même image au modèle dans `styles` : cliquer sur sa photo l’affiche
 *   en grand avec sa légende et son crédit.
 */
window.SITE_CONFIG = {
  businessName: "Tresses & Coiffure",
  city: "Mahanoro",
  tagline: "Des tresses propres, précises et réalisées avec soin, à votre rythme.",
  taglines: {
    fr: "Des tresses propres, précises et réalisées avec soin, à votre rythme.",
    mg: "Randrana madio sy marina, atao am-pitandremana araka izay itiavanao azy.",
    en: "Clean, precise braids made with care, at your own pace."
  },
  phone: "+261 38 15 334 31",
  whatsapp: "261381533431",
  facebookUrl: "https://www.facebook.com/",
  messengerUrl: "https://m.me/",
  availability: {
    days: "Du lundi au samedi",
    hours: "08h00 — 17h00",
    note: "Sur rendez-vous, à la maison ou à domicile selon disponibilité à Mahanoro."
  },
  gallery: [
    { id: "photo-1", styleId: "nattes-collees", image: "images/tresse1.jpg", caption: "Nattes collées — lignes nettes et élégantes", credit: "Ben Iwara — Unsplash", creditUrl: "https://unsplash.com/photos/a-woman-with-cornrows-and-a-denim-jacket-w_zA_e8TRfM" },
    { id: "photo-2", styleId: "vanilles", image: "images/tresse2.jpg", caption: "Vanilles — finition souple et naturelle", credit: "Malama Mushitu — Unsplash", creditUrl: "https://unsplash.com/photos/close-up-of-long-dark-braided-hair-S2QtsqLkysk" },
    { id: "photo-3", styleId: "box-tresses", image: "images/tresse3.jpg", caption: "Box tresses — style protecteur et durable", credit: "Alex Robinson — Unsplash", creditUrl: "https://unsplash.com/photos/black-and-gray-round-ornament-3IhcN94zWwk" },
    { id: "photo-4", styleId: "enfants", image: "images/tresse4.jpg", caption: "Coiffure enfant — jolie et confortable", credit: "Umshushima — Wikimedia Commons", creditUrl: "https://commons.wikimedia.org/wiki/File:A_lady_braiding_a_child_(hair_style_weaving)_01.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
    { id: "photo-5", styleId: "knotless", image: "images/tresse5.jpg", caption: "Knotless — tresses légères et finition soignée", credit: "Ben Masora — Unsplash", creditUrl: "https://unsplash.com/photos/a-woman-with-braids-smiling-at-the-camera-dniqlp0RJT0" },
    { id: "photo-6", styleId: "stitch-braids", image: "images/tresse6.jpg", caption: "Stitch braids — lignes nettes et régulières", credit: "Gama. Films — Unsplash", creditUrl: "https://unsplash.com/photos/woman-in-yellow-shirt-wearing-black-braided-hair-tZx2TIOBQnQ" },
    { id: "photo-7", styleId: "fulani-braids", image: "images/tresse7.jpg", caption: "Fulani — tresses graphiques et élégantes", credit: "Gustavo Spindula — Unsplash", creditUrl: "https://unsplash.com/photos/woman-wearing-multicolored-blouse-and-braided-hair-K2D7muBun1A" },
    { id: "photo-8", styleId: "petites-filles-motifs", image: "images/tresse8.jpg", caption: "Nattes à motifs géométriques — inspiration pour petites filles", credit: "Gift Habeshaw — Pexels", creditUrl: "https://www.pexels.com/photo/person-s-head-with-braided-hair-style-4671331/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-9", styleId: "enfants", image: "images/tresse9.jpg", caption: "Nattes collées et chignon haut — inspiration enfant", credit: "Ebony Scott — Pexels", creditUrl: "https://www.pexels.com/photo/portrait-of-little-girl-in-pink-sweater-14670843/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-10", styleId: "petites-filles-couettes", image: "images/tresse10.jpg", caption: "Couettes tressées avec perles — inspiration pour petites filles", credit: "Gift Habeshaw — Pexels", creditUrl: "https://www.pexels.com/photo/selective-focus-photo-of-little-girl-lying-forward-on-the-bed-3145570/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-11", styleId: "petites-filles-perles", image: "images/tresse11.jpg", caption: "Tresses avec perles colorées — inspiration pour petites filles", credit: "Noah Denhe — Pexels", creditUrl: "https://www.pexels.com/photo/close-up-photo-of-a-girl-with-braided-hair-6310631/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-12", styleId: "petits-couettes-quotidien", image: "images/tresse12.jpg", caption: "Couettes tressées du quotidien — inspiration enfant", credit: "Luong Nam Chien — Pexels", creditUrl: "https://www.pexels.com/photo/smiling-child-outdoors-with-pigtails-41135882/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-13", styleId: "petites-couettes-festives", image: "images/tresse13.jpg", caption: "Couettes tressées avec petits nœuds — inspiration enfant", credit: "Serdi Nam — Pexels", creditUrl: "https://www.pexels.com/photo/a-little-girl-in-a-black-tutu-dress-and-pink-shoes-27505695/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-14", styleId: "petites-filles-perles-festives", image: "images/tresse14.jpg", caption: "Tresses perlées de fête — photo prise à Abuja, Nigeria", credit: "Muhammad-Taha Ibrahim — Pexels", creditUrl: "https://www.pexels.com/photo/portrait-of-a-cheerful-child-with-braided-hair-31870637/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-15", styleId: "petites-filles-tresse-rose", image: "images/tresse15.jpg", caption: "Tresse longue ornée de mèches roses — inspiration enfant", credit: "Déjà vu Studio — Pexels", creditUrl: "https://www.pexels.com/photo/young-girl-with-braided-hair-outdoors-33119935/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-16", styleId: "lyceennes-traces-fins", image: "images/tresse16.jpg", caption: "Nattes fines et tracés nets — inspiration pour lycéennes", credit: "Bello Olamide — Pexels", creditUrl: "https://www.pexels.com/photo/a-woman-with-a-cornrow-wearing-a-black-shirt-11728787/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-17", styleId: "lyceennes-tresses-laterales", image: "images/tresse17.jpg", caption: "Tresses longues avec raie latérale — inspiration pour lycéennes", credit: "Joaquin Reyes Ramos — Pexels", creditUrl: "https://www.pexels.com/photo/portrait-of-smiling-girl-with-braids-in-black-and-white-37118938/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-18", styleId: "lyceennes-tresses-turquoise", image: "images/tresse18.jpg", caption: "Tresses longues aux accents turquoise — inspiration pour lycéennes", credit: "Praygod Aristarick — Pexels", creditUrl: "https://www.pexels.com/photo/a-woman-in-white-long-sleeve-shirt-wearing-brown-sunglasses-4708719/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-19", styleId: "lyceennes-perles", image: "images/tresse19.jpg", caption: "Nattes graphiques avec perles colorées — inspiration pour lycéennes", credit: "Kold Shots — Pexels", creditUrl: "https://www.pexels.com/photo/colorful-beaded-hairstyle-in-ado-ekiti-nigeria-37489452/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-20", styleId: "lyceennes-attaches-colorees", image: "images/tresse20.jpg", caption: "Longues tresses avec attaches colorées — inspiration pour lycéennes", credit: "Wayne Fotografias — Pexels", creditUrl: "https://www.pexels.com/photo/woman-in-braid-hair-with-colorful-rubber-bands-5706984/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-21", styleId: "lyceennes-tresses-fines", image: "images/tresse21.jpg", caption: "Tresses fines et bien définies — inspiration pour lycéennes", credit: "Royal Wave ENT — Pexels", creditUrl: "https://www.pexels.com/photo/face-of-woman-with-braided-hair-19177101/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-22", styleId: "lyceennes-motif-geometrique", image: "images/tresse22.jpg", caption: "Nattes collées en motif géométrique — inspiration pour lycéennes", credit: "Charles Awelewa — Pexels", creditUrl: "https://www.pexels.com/photo/top-view-of-stylish-braided-hairstyle-on-woman-33664383/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-23", styleId: "lyceennes-chignon-accessoires", image: "images/tresse23.jpg", caption: "Chignon tressé avec épingles décoratives — inspiration pour lycéennes", credit: "Mitchel Onwuchuruba — Pexels", creditUrl: "https://www.pexels.com/photo/elegant-braided-updo-with-hair-accessories-31065905/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-24", styleId: "lyceennes-nattes-chignon", image: "images/tresse24.jpg", caption: "Nattes collées relevées en chignon — inspiration pour lycéennes", credit: "Luc AVE — Pexels", creditUrl: "https://www.pexels.com/photo/elegant-profile-portrait-of-woman-with-braids-31937845/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-25", styleId: "lyceennes-meches-roses", image: "images/tresse25.jpg", caption: "Nattes collées avec mèches roses — inspiration pour lycéennes", credit: "Natalia García Prieto — Pexels", creditUrl: "https://www.pexels.com/photo/close-up-photo-of-a-woman-with-braided-hair-10810251/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-26", styleId: "adultes-tresses-coquillage", image: "images/tresse26.jpg", caption: "Longues tresses avec coquillage décoratif — inspiration adulte", credit: "FPD Images — Pexels", creditUrl: "https://www.pexels.com/photo/woman-with-long-braided-hair-14037647/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-27", styleId: "adultes-box-braids-anneaux", image: "images/tresse27.jpg", caption: "Box braids avec anneaux métalliques — inspiration adulte", credit: "Geezy Photography — Pexels", creditUrl: "https://www.pexels.com/photo/portrait-of-woman-with-box-braids-among-leaves-13767165/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-28", styleId: "adultes-tresses-texturees", image: "images/tresse28.jpg", caption: "Tresses texturées au volume naturel — inspiration adulte", credit: "Malama Mushitu — Pexels", creditUrl: "https://www.pexels.com/photo/close-up-of-textured-braids-on-a-woman-34191088/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-29", styleId: "adultes-chignon-tresse", image: "images/tresse29.jpg", caption: "Chignon tressé élégant — inspiration adulte", credit: "Gloria Edukere — Pexels", creditUrl: "https://www.pexels.com/photo/selective-focus-photography-of-smiling-woman-wearing-plaid-collared-top-3252637/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-30", styleId: "adultes-nattes-chignon-haut", image: "images/tresse30.jpg", caption: "Nattes collées réunies en chignon haut — inspiration adulte", credit: "cottonbro studio — Pexels", creditUrl: "https://www.pexels.com/photo/woman-with-braided-hair-doing-tattoo-7190011/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-31", styleId: "adultes-deux-tresses", image: "images/tresse31.jpg", caption: "Deux longues tresses classiques — inspiration adulte", credit: "Studio Pilot Photography — Pexels", creditUrl: "https://www.pexels.com/photo/woman-in-tank-top-with-her-eyes-closed-7271995/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" },
    { id: "photo-32", styleId: "adultes-box-braids-longues", image: "images/tresse32.jpg", caption: "Box braids longues avec raie centrale — inspiration adulte", credit: "Bello Olamide — Pexels", creditUrl: "https://www.pexels.com/photo/grayscale-photo-of-woman-with-braided-hair-7206751/", license: "Licence Pexels", licenseUrl: "https://www.pexels.com/license/" }
  ],
  translations: {
    fr: {
      languageName: "Français", heroTitle: "Des tresses qui parlent de vous.", heroEyebrow: "Mahanoro — sur rendez-vous", heroCta: "Voir les modèles", whatsappCta: "Écrire sur WhatsApp", manualEyebrow: "Le geste manuel", manualTitle: "Propre. Précis. Personnel.", manualText: "Chaque rendez-vous est préparé avec attention, pour une coiffure confortable et durable.", servicesEyebrow: "Nos savoir-faire", servicesTitle: "Choisissez votre style", servicesIntro: "Cliquez sur une photo pour la voir en grand. Ce sont des exemples d’inspiration, pas des réalisations du salon.", howEyebrow: "Simple et clair", howTitle: "Comment ça marche", availabilityEyebrow: "Disponibilités", availabilityTitle: "On trouve un moment qui vous convient.", bookingEyebrow: "Votre rendez-vous", bookingTitle: "Réserver en quelques secondes", bookingIntro: "Remplissez les trois champs : un message prêt à envoyer sera préparé pour vous. Nous confirmerons ensuite le jour et le lieu du rendez-vous.", firstName: "Votre prénom", styleLabel: "Modèle choisi", stylePlaceholder: "Choisir un modèle", messagePlaceholder: "Le message de réservation apparaîtra ici après avoir rempli le formulaire.", choose: "Choisir", reserve: "Réserver", sms: "SMS", call: "Appeler", messenger: "Messenger", messengerNote: "Messenger ouvre la conversation directe, sans texte pré-rempli.", footerConfirm: "Rendez-vous sur confirmation.", languageLabel: "Langue", viewPhoto: "Voir la photo en détail", closePhoto: "Fermer la photo"
    },
    mg: {
      languageName: "Malagasy", heroTitle: "Randrana maneho anao.", heroEyebrow: "Mahanoro — amin’ny fotoana ifanarahana", heroCta: "Jereo ny modely", whatsappCta: "Hifandray amin’ny WhatsApp", manualEyebrow: "Asa tanana", manualTitle: "Madio. Marina. Ho anao.", manualText: "Karakaraina am-pitandremana ny fotoana tsirairay mba hahazoana taovolo mahazo aina sy maharitra.", servicesEyebrow: "Ny fahaizanay", servicesTitle: "Fidio ny modely", servicesIntro: "Tsindrio ny sary mba hijery azy lehibe. Aingam-panahy ireo sary fa tsy asa vitan’ny salon.", howEyebrow: "Tsotra sy mazava", howTitle: "Ahoana ny fandehany", availabilityEyebrow: "Fotoana malalaka", availabilityTitle: "Mitady fotoana mety aminao isika.", bookingEyebrow: "Fotoanao", bookingTitle: "Mamandrika ao anatin’ny segondra", bookingIntro: "Fenoy ireo saha telo : hafatra vonona halefa no havoaka. Hamafisinay avy eo ny andro sy ny toerana.", firstName: "Anaranao", styleLabel: "Modely fidina", stylePlaceholder: "Fidio ny modely", dayLabel: "Andro tiana", messagePlaceholder: "Hiseho eto ny hafatra rehefa fenoinao ny saha.", choose: "Fidio", reserve: "Hamandrika", sms: "SMS", call: "Antsoy", messenger: "Messenger", messengerNote: "Manokatra resaka mivantana ny Messenger, tsy misy hafatra efa feno.", footerConfirm: "Fotoana voamarina ihany.", languageLabel: "Fiteny", viewPhoto: "Hijery akaiky ny sary", closePhoto: "Hanidy ny sary"
    },
    en: {
      languageName: "English", heroTitle: "Braids that speak about you.", heroEyebrow: "Mahanoro — by appointment", heroCta: "See the styles", whatsappCta: "Message on WhatsApp", manualEyebrow: "Handmade care", manualTitle: "Clean. Precise. Personal.", manualText: "Every appointment is prepared with care for a comfortable, long-lasting hairstyle.", servicesEyebrow: "Our craft", servicesTitle: "Choose your style", servicesIntro: "Click a photo to view it full size. Photos are inspiration examples, not work completed by the salon.", howEyebrow: "Simple and clear", howTitle: "How it works", availabilityEyebrow: "Availability", availabilityTitle: "We will find a time that works for you.", bookingEyebrow: "Your appointment", bookingTitle: "Book in a few seconds", bookingIntro: "Fill in the three fields and a ready-to-send message will be prepared for you. We will confirm the day and location.", firstName: "Your first name", styleLabel: "Selected style", stylePlaceholder: "Choose a style", dayLabel: "Preferred day", messagePlaceholder: "Your booking message will appear here after filling in the form.", choose: "Choose", reserve: "Book", sms: "SMS", call: "Call", messenger: "Messenger", messengerNote: "Messenger opens a direct conversation without pre-filled text.", footerConfirm: "Appointments by confirmation.", languageLabel: "Language", viewPhoto: "View photo in detail", closePhoto: "Close photo"
    }
  },
  content: {
    fr: {
      homeAriaLabel: "Retour en haut",
      languageSelectAriaLabel: "Choisir la langue",
      heroCardAriaLabel: "Présentation du service",
      heroPhotoAlt: "Femme souriante portant un chignon tressé",
      footerLinksAriaLabel: "Liens rapides",
      photoCreditLabel: "Photo :",
      daysLabel: "Jours",
      hoursLabel: "Horaires",
      availabilityDays: "Du lundi au samedi",
      availabilityHours: "08h00 — 17h00",
      availabilityNote: "Sur rendez-vous, à la maison ou à domicile selon disponibilité à Mahanoro.",
      firstNamePlaceholder: "Ex. : Fara",
      dayPlaceholder: "Ex. : samedi 14 décembre",
      nameFallback: "[Prénom]",
      styleFallback: "[modèle]",
      dayFallback: "[jour souhaité]",
      steps: [
        { title: "Réservez à l’avance", text: "Réservez à l’avance pour choisir tranquillement votre créneau." },
        { title: "Préparez vos produits", text: "La cliente apporte ses propres mèches, rajouts et produits capillaires." },
        { title: "On confirme ensemble", text: "Le lieu — à la maison ou à domicile — est confirmé avec vous au moment du rendez-vous." }
      ],
      styles: {
        "nattes-collees": { name: "Nattes collées", description: "Des lignes nettes et élégantes, adaptées au quotidien comme aux occasions.", price: "À partir de 8 000 Ar", tag: "Précision" },
        vanilles: { name: "Vanilles & tresses libres", description: "Une finition souple et naturelle, avec le volume et la longueur qui vous ressemblent.", price: "À partir de 10 000 Ar", tag: "Naturel" },
        "box-tresses": { name: "Box tresses", description: "Un style protecteur et durable, réalisé avec patience et soin jusque dans les détails.", price: "À partir de 15 000 Ar", tag: "Protecteur" },
        enfants: { name: "Coiffures enfants", description: "Des coiffures jolies et confortables pour l’école, les sorties et les journées spéciales.", price: "À partir de 5 000 Ar", tag: "En douceur" },
        knotless: { name: "Knotless braids", description: "Des tresses individuelles sans nœud apparent à la racine, pour une finition légère et naturelle.", price: "Sur devis", tag: "Tendance" },
        "fulani-braids": { name: "Tresses Fulani", description: "Un mélange raffiné de tresses collées et de longues nattes, parfois rehaussé de perles.", price: "Sur devis", tag: "Orné" },
        "stitch-braids": { name: "Stitch braids", description: "Des lignes sculptées et régulières qui donnent du relief aux nattes collées.", price: "Sur devis", tag: "Graphique" },
        "petites-filles-motifs": { name: "Nattes à motifs pour petites filles", description: "Des nattes délicates et confortables, faciles à porter pour l’école et les sorties.", price: "Sur devis", tag: "Petites filles" },
        "petites-filles-couettes": { name: "Couettes tressées pour petites filles", description: "Deux couettes tressées pour une coiffure pratique et dégagée au quotidien.", price: "Sur devis", tag: "Petites filles" },
        "petites-filles-perles": { name: "Tresses avec perles colorées", description: "Des tresses ornées de perles colorées pour une coiffure joyeuse et soignée.", price: "Sur devis", tag: "Petites filles" },
        "petits-couettes-quotidien": { name: "Couettes tressées du quotidien", description: "Deux couettes tressées simples et confortables, faciles à porter pour les tout-petits.", price: "Sur devis", tag: "Tout-petits" },
        "petites-couettes-festives": { name: "Couettes tressées avec petits nœuds", description: "Deux couettes tressées avec de petits nœuds pour une coiffure adorable les jours de fête.", price: "Sur devis", tag: "Petites filles" },
        "petites-filles-perles-festives": { name: "Tresses de fête avec perles colorées", description: "Des tresses mises en valeur par de grandes perles colorées pour un style joyeux et affirmé.", price: "Sur devis", tag: "Petites filles" },
        "petites-filles-tresse-rose": { name: "Tresse longue avec mèches roses", description: "Une longue tresse ornée de mèches roses pour un look créatif et plein de couleur.", price: "Sur devis", tag: "Créatif" },
        "lyceennes-vanilles": { name: "Vanilles mi-longues pour lycéennes", description: "Des vanilles légères et pratiques, adaptées aux journées de cours comme aux sorties.", price: "Sur devis", tag: "Lycéennes" },
        "lyceennes-nattes": { name: "Nattes collées pour lycéennes", description: "Des nattes soignées et faciles à porter au lycée, avec un style net et élégant.", price: "Sur devis", tag: "Lycéennes" },
        "lyceennes-traces-fins": { name: "Tracés fins et élégants pour lycéennes", description: "Des lignes régulières et soignées pour un style net, facile à porter en cours.", price: "Sur devis", tag: "Élégant" },
        "lyceennes-tresses-laterales": { name: "Tresses longues avec raie latérale", description: "Des tresses longues avec une raie latérale nette, pour un rendu classique et raffiné.", price: "Sur devis", tag: "Classique" },
        "lyceennes-tresses-turquoise": { name: "Longues tresses aux accents turquoise", description: "De longues tresses avec une touche turquoise, pour un look moderne lors des sorties.", price: "Sur devis", tag: "Tendance" },
        "lyceennes-perles": { name: "Nattes graphiques avec perles colorées", description: "Des nattes régulières ponctuées de perles pour une touche originale lors des sorties.", price: "Sur devis", tag: "Orné" },
        "lyceennes-attaches-colorees": { name: "Longues tresses avec attaches colorées", description: "Des tresses longues rehaussées de petites attaches colorées, pour un style moderne et soigné.", price: "Sur devis", tag: "Tendance" },
        "lyceennes-tresses-fines": { name: "Tresses fines à finition naturelle", description: "Des tresses fines et bien définies pour un rendu élégant, facile à porter au quotidien.", price: "Sur devis", tag: "Élégant" },
        "lyceennes-motif-geometrique": { name: "Nattes collées en motif géométrique", description: "Un tracé précis qui dessine un motif raffiné et met en valeur les racines.", price: "Sur devis", tag: "Graphique" },
        "lyceennes-chignon-accessoires": { name: "Chignon tressé avec accessoires discrets", description: "Un chignon soigné construit autour de nattes, agrémenté de petites épingles.", price: "Sur devis", tag: "Cérémonie" },
        "lyceennes-nattes-chignon": { name: "Nattes collées relevées en chignon", description: "Des nattes fines réunies en chignon pour dégager le visage avec élégance.", price: "Sur devis", tag: "Pratique" },
        "lyceennes-meches-roses": { name: "Nattes collées avec mèches roses", description: "Une base de nattes précises rehaussée de mèches roses pour un style affirmé en sortie.", price: "Sur devis", tag: "Créatif" },
        "adultes-tresses-coquillage": { name: "Longues tresses avec coquillage décoratif", description: "Des tresses longues agrémentées d’un coquillage pour une finition élégante et personnelle.", price: "Sur devis", tag: "Orné" },
        "adultes-box-braids-anneaux": { name: "Box braids avec anneaux métalliques", description: "Des box braids mises en valeur par quelques anneaux pour un style affirmé.", price: "Sur devis", tag: "Chic" },
        "adultes-tresses-texturees": { name: "Tresses texturées au volume naturel", description: "Un rendu texturé et généreux qui met en valeur le mouvement des tresses.", price: "Sur devis", tag: "Naturel" },
        "adultes-chignon-tresse": { name: "Chignon tressé élégant", description: "Un chignon soigné réalisé avec des tresses, idéal pour une occasion ou une journée habillée.", price: "Sur devis", tag: "Cérémonie" },
        "adultes-nattes-chignon-haut": { name: "Nattes collées réunies en chignon haut", description: "Des nattes précises rassemblées en chignon pour dégager le visage avec style.", price: "Sur devis", tag: "Protecteur" },
        "adultes-deux-tresses": { name: "Deux longues tresses classiques", description: "Deux tresses longues et nettes, faciles à porter et à personnaliser.", price: "Sur devis", tag: "Classique" },
        "adultes-box-braids-longues": { name: "Box braids longues avec raie centrale", description: "Des box braids longues et régulières avec une raie centrale bien définie.", price: "Sur devis", tag: "Élégant" }
      },
      gallery: {
        "photo-1": "Nattes collées — lignes nettes et élégantes",
        "photo-2": "Vanilles — finition souple et naturelle",
        "photo-3": "Box tresses — style protecteur et durable",
        "photo-4": "Coiffure enfant — jolie et confortable",
        "photo-5": "Knotless — tresses légères et finition soignée",
        "photo-6": "Stitch braids — lignes nettes et régulières",
        "photo-7": "Fulani — tresses graphiques et élégantes",
        "photo-8": "Nattes à motifs géométriques — inspiration pour petites filles",
        "photo-9": "Nattes collées et chignon haut — inspiration enfant",
        "photo-10": "Couettes tressées avec perles — inspiration pour petites filles",
        "photo-11": "Tresses avec perles colorées — inspiration pour petites filles",
        "photo-12": "Couettes tressées du quotidien — inspiration enfant",
        "photo-13": "Couettes tressées avec petits nœuds — inspiration enfant",
        "photo-14": "Tresses perlées de fête — photo prise à Abuja, Nigeria",
        "photo-15": "Tresse longue ornée de mèches roses — inspiration enfant",
        "photo-16": "Nattes fines et tracés nets — inspiration pour lycéennes",
        "photo-17": "Tresses longues avec raie latérale — inspiration pour lycéennes",
        "photo-18": "Tresses longues aux accents turquoise — inspiration pour lycéennes",
        "photo-19": "Nattes graphiques avec perles colorées — inspiration pour lycéennes",
        "photo-20": "Longues tresses avec attaches colorées — inspiration pour lycéennes",
        "photo-21": "Tresses fines et bien définies — inspiration pour lycéennes",
        "photo-22": "Nattes collées en motif géométrique — inspiration pour lycéennes",
        "photo-23": "Chignon tressé avec épingles décoratives — inspiration pour lycéennes",
        "photo-24": "Nattes collées relevées en chignon — inspiration pour lycéennes",
        "photo-25": "Nattes collées avec mèches roses — inspiration pour lycéennes",
        "photo-26": "Longues tresses avec coquillage décoratif — inspiration adulte",
        "photo-27": "Box braids avec anneaux métalliques — inspiration adulte",
        "photo-28": "Tresses texturées au volume naturel — inspiration adulte",
        "photo-29": "Chignon tressé élégant — inspiration adulte",
        "photo-30": "Nattes collées réunies en chignon haut — inspiration adulte",
        "photo-31": "Deux longues tresses classiques — inspiration adulte",
        "photo-32": "Box braids longues avec raie centrale — inspiration adulte"
      }
    },
    mg: {
      homeAriaLabel: "Hiverina eny an-tampony",
      languageSelectAriaLabel: "Fidio ny fiteny",
      heroCardAriaLabel: "Fampahafantarana ny tolotra",
      heroPhotoAlt: "Vehivavy mitsiky manao chignon randrana",
      footerLinksAriaLabel: "Rohy haingana",
      photoCreditLabel: "Sary :",
      daysLabel: "Andro",
      hoursLabel: "Ora",
      availabilityDays: "Alatsinainy hatramin’ny Sabotsy",
      availabilityHours: "08:00 — 17:00",
      availabilityNote: "Amin’ny fotoana ifanarahana, ato an-trano na any an-tranon’ny mpanjifa araka ny fahafahana eto Mahanoro.",
      firstNamePlaceholder: "Ohatra: Fara",
      dayPlaceholder: "Ohatra: Sabotsy 14 Desambra",
      nameFallback: "[Anarana]",
      styleFallback: "[modely]",
      dayFallback: "[andro tiana]",
      steps: [
        { title: "Mamandriha mialoha", text: "Mamandriha mialoha mba hahafahanao misafidy am-pitoniana ny fotoana mety aminao." },
        { title: "Omano ny fitaovana", text: "Entin’ny mpanjifa ny mèches, rajouts ary vokatra fikarakarana volo ilainy." },
        { title: "Hamafisintsika miaraka", text: "Hamarininay miaraka aminao amin’ny fotoana famandrihana ny toerana: ato an-trano na any aminao." }
      ],
      styles: {
        "nattes-collees": { name: "Randrana miraikitra", description: "Randrana milahatra tsara sy kanto, mety amin’ny andavanandro sy ny lanonana.", price: "Manomboka amin’ny 8 000 Ar", tag: "Marina" },
        vanilles: { name: "Vanilles sy randrana malalaka", description: "Vita malefaka sy voajanahary, miaraka amin’ny habeny sy halavany mifanaraka aminao.", price: "Manomboka amin’ny 10 000 Ar", tag: "Voajanahary" },
        "box-tresses": { name: "Box braids", description: "Randrana miaro sy maharitra, vita amim-paharetana sy fitandremana hatramin’ny antsipiriany.", price: "Manomboka amin’ny 15 000 Ar", tag: "Miaro" },
        enfants: { name: "Taovolo ho an’ny ankizy", description: "Taovolo tsara tarehy sady mahazo aina ho an’ny sekoly, fivoahana ary andro manokana.", price: "Manomboka amin’ny 5 000 Ar", tag: "Malefaka" },
        knotless: { name: "Knotless braids", description: "Randrana tsirairay tsy misy fatotra hita eo amin’ny fakany, ka maivana sy voajanahary ny endriny.", price: "Arakaraka ny modely", tag: "Malaza" },
        "fulani-braids": { name: "Randrana Fulani", description: "Fampifangaroana randrana miraikitra sy randrana lava, azo haingoina vakana.", price: "Arakaraka ny modely", tag: "Voahaingo" },
        "stitch-braids": { name: "Stitch braids", description: "Randrana miraikitra misy tsipika voasokitra tsara sy mirindra.", price: "Arakaraka ny modely", tag: "Misy endrika" },
        "petites-filles-motifs": { name: "Randrana misy endrika ho an’ny zazavavy kely", description: "Randrana malefaka sy mahazo aina, mety amin’ny sekoly sy ny fivoahana.", price: "Arakaraka ny modely", tag: "Zazavavy kely" },
        "petites-filles-couettes": { name: "Randrana roa mifatotra ho an’ny zazavavy kely", description: "Randrana roa mifatotra mba hahazoana taovolo milamina sy mora entina isan’andro.", price: "Arakaraka ny modely", tag: "Zazavavy kely" },
        "petites-filles-perles": { name: "Randrana misy vakana maro loko", description: "Randrana voahaingo vakana maro loko mba hahazoana taovolo falifaly sy milamina.", price: "Arakaraka ny modely", tag: "Zazavavy kely" },
        "petits-couettes-quotidien": { name: "Randrana roa ho an’ny ankizy madinika", description: "Randrana roa tsotra sy mahazo aina, mora entin’ny ankizy madinika isan’andro.", price: "Arakaraka ny modely", tag: "Ankizy madinika" },
        "petites-couettes-festives": { name: "Randrana roa misy fehy kely", description: "Randrana roa nasiana fehy kely, mety amin’ny lanonana sy andro manokana.", price: "Arakaraka ny modely", tag: "Zazavavy kely" },
        "petites-filles-perles-festives": { name: "Randrana fety misy vakana maro loko", description: "Randrana voahaingo vakana lehibe sy maro loko mba hahazoana endrika falifaly sy miavaka.", price: "Arakaraka ny modely", tag: "Zazavavy kely" },
        "petites-filles-tresse-rose": { name: "Randrana lava misy kofehy mavokely", description: "Randrana lava voaravaka kofehy mavokely mba hahazoana endrika mamorona sy maro loko.", price: "Arakaraka ny modely", tag: "Mamorona" },
        "lyceennes-vanilles": { name: "Vanilles antonony ho an’ny mpianatra lycée", description: "Vanilles maivana sy mora entina, mety amin’ny fianarana sy ny fivoahana.", price: "Arakaraka ny modely", tag: "Mpianatra lycée" },
        "lyceennes-nattes": { name: "Randrana miraikitra ho an’ny mpianatra lycée", description: "Randrana milamina sy kanto, mora entina any an-tsekoly.", price: "Arakaraka ny modely", tag: "Mpianatra lycée" },
        "lyceennes-traces-fins": { name: "Randrana miraikitra misy tsipika kanto ho an’ny mpianatra lycée", description: "Tsipika mirindra sy voakarakara tsara, mety amin’ny fianarana isan’andro.", price: "Arakaraka ny modely", tag: "Kanto" },
        "lyceennes-tresses-laterales": { name: "Randrana lava misy fisarahana amin’ny ilany", description: "Randrana lava misy fisarahana mazava amin’ny ilany, manome endrika milamina sy kanto.", price: "Arakaraka ny modely", tag: "Mahazatra" },
        "lyceennes-tresses-turquoise": { name: "Randrana lava misy loko maitso-manga", description: "Randrana lava nasiana loko maitso-manga mba hahazoana endrika maoderina rehefa mivoaka.", price: "Arakaraka ny modely", tag: "Malaza" },
        "lyceennes-perles": { name: "Randrana misy vakana maro loko", description: "Randrana milahatra tsara misy vakana, manampy haingo miavaka rehefa mivoaka.", price: "Arakaraka ny modely", tag: "Voahaingo" },
        "lyceennes-attaches-colorees": { name: "Randrana lava misy fatorana maro loko", description: "Randrana lava nasiana fatorana kely maro loko mba hahazoana endrika maoderina sy milamina.", price: "Arakaraka ny modely", tag: "Malaza" },
        "lyceennes-tresses-fines": { name: "Randrana manify vita tsara sy voajanahary", description: "Randrana manify sy voalamina tsara, kanto sady mora entina isan’andro.", price: "Arakaraka ny modely", tag: "Kanto" },
        "lyceennes-motif-geometrique": { name: "Randrana miraikitra misy endrika jeometrika", description: "Tsipika voarindra tsara mamorona endrika kanto eo amin’ny fakany.", price: "Arakaraka ny modely", tag: "Misy endrika" },
        "lyceennes-chignon-accessoires": { name: "Taovolo randrana afatotra misy haingo kely", description: "Randrana voaangona tsara ary nasiana haingo kely mba hahazoana endrika manokana.", price: "Arakaraka ny modely", tag: "Lanonana" },
        "lyceennes-nattes-chignon": { name: "Randrana miraikitra afatotra ambony", description: "Randrana manify voaangona ho chignon, manala volo amin’ny tarehy sady kanto.", price: "Arakaraka ny modely", tag: "Mora entina" },
        "lyceennes-meches-roses": { name: "Randrana miraikitra misy kofehy mavokely", description: "Randrana milamina nasiana kofehy mavokely mba hahazoana endrika miavaka rehefa mivoaka.", price: "Arakaraka ny modely", tag: "Mamorona" },
        "adultes-tresses-coquillage": { name: "Randrana lava misy akorandriaka haingo", description: "Randrana lava nasiana akorandriaka kely mba hahazoana endrika kanto sy manokana.", price: "Arakaraka ny modely", tag: "Voahaingo" },
        "adultes-box-braids-anneaux": { name: "Box braids misy peratra metaly", description: "Box braids nasiana peratra metaly vitsivitsy mba hahazoana endrika miavaka.", price: "Arakaraka ny modely", tag: "Kanto" },
        "adultes-tresses-texturees": { name: "Randrana misy endrika sy habetsahana voajanahary", description: "Randrana misy endrika voajanahary sy volony manasongadina ny fihetsiky ny randrana.", price: "Arakaraka ny modely", tag: "Voajanahary" },
        "adultes-chignon-tresse": { name: "Chignon randrana kanto", description: "Chignon voalamina tsara vita amin’ny randrana, mety amin’ny lanonana sy fotoana manokana.", price: "Arakaraka ny modely", tag: "Lanonana" },
        "adultes-nattes-chignon-haut": { name: "Randrana miraikitra afatotra ambony", description: "Randrana miraikitra voaangona ho chignon mba hampisongadina ny tarehy.", price: "Arakaraka ny modely", tag: "Miaro" },
        "adultes-deux-tresses": { name: "Randrana roa lava mahazatra", description: "Randrana roa lava sy milamina, mora entina sy azo haingoina.", price: "Arakaraka ny modely", tag: "Mahazatra" },
        "adultes-box-braids-longues": { name: "Box braids lava misy fisarahana eo afovoany", description: "Box braids lava sy milahatra tsara misy fisarahana mazava eo afovoany.", price: "Arakaraka ny modely", tag: "Kanto" }
      },
      gallery: {
        "photo-1": "Randrana miraikitra — milahatra tsara sy kanto",
        "photo-2": "Vanilles — malefaka sy voajanahary",
        "photo-3": "Box braids — miaro sady maharitra",
        "photo-4": "Taovolo ho an’ny ankizy — tsara tarehy sy mahazo aina",
        "photo-5": "Knotless — randrana maivana sy vita tsara",
        "photo-6": "Stitch braids — tsipika mazava sy mirindra",
        "photo-7": "Fulani — randrana mirindra sy kanto",
        "photo-8": "Randrana misy endrika — aingam-panahy ho an’ny zazavavy kely",
        "photo-9": "Randrana miraikitra sy volo afatotra ambony — aingam-panahy ho an’ny ankizy",
        "photo-10": "Randrana roa misy vakana — aingam-panahy ho an’ny zazavavy kely",
        "photo-11": "Randrana misy vakana maro loko — aingam-panahy ho an’ny zazavavy kely",
        "photo-12": "Randrana roa isan’andro — aingam-panahy ho an’ny ankizy",
        "photo-13": "Randrana roa misy fehy kely — aingam-panahy ho an’ny ankizy",
        "photo-14": "Randrana fety misy vakana maro loko — nalaina sary tany Abuja, Nizeria",
        "photo-15": "Randrana lava misy kofehy mavokely — aingam-panahy ho an’ny ankizy",
        "photo-16": "Randrana madinika milahatra tsara — aingam-panahy ho an’ny mpianatra lycée",
        "photo-17": "Randrana lava misy fisarahana amin’ny ilany — aingam-panahy ho an’ny mpianatra lycée",
        "photo-18": "Randrana lava misy loko maitso-manga — aingam-panahy ho an’ny mpianatra lycée",
        "photo-19": "Randrana misy vakana maro loko — aingam-panahy ho an’ny mpianatra lycée",
        "photo-20": "Randrana lava misy fatorana maro loko — aingam-panahy ho an’ny mpianatra lycée",
        "photo-21": "Randrana manify sy voalamina tsara — aingam-panahy ho an’ny mpianatra lycée",
        "photo-22": "Randrana miraikitra misy endrika jeometrika — aingam-panahy ho an’ny mpianatra lycée",
        "photo-23": "Chignon randrana misy haingo kely — aingam-panahy ho an’ny mpianatra lycée",
        "photo-24": "Randrana miraikitra afatotra ambony — aingam-panahy ho an’ny mpianatra lycée",
        "photo-25": "Randrana miraikitra misy kofehy mavokely — aingam-panahy ho an’ny mpianatra lycée",
        "photo-26": "Randrana lava misy akorandriaka haingo — aingam-panahy ho an’ny olon-dehibe",
        "photo-27": "Box braids misy peratra metaly — aingam-panahy ho an’ny olon-dehibe",
        "photo-28": "Randrana misy endrika sy habetsahana voajanahary — aingam-panahy ho an’ny olon-dehibe",
        "photo-29": "Chignon randrana kanto — aingam-panahy ho an’ny olon-dehibe",
        "photo-30": "Randrana miraikitra afatotra ambony — aingam-panahy ho an’ny olon-dehibe",
        "photo-31": "Randrana roa lava mahazatra — aingam-panahy ho an’ny olon-dehibe",
        "photo-32": "Box braids lava misy fisarahana eo afovoany — aingam-panahy ho an’ny olon-dehibe"
      }
    },
    en: {
      homeAriaLabel: "Back to top",
      languageSelectAriaLabel: "Choose language",
      heroCardAriaLabel: "About the service",
      heroPhotoAlt: "Smiling woman wearing a braided bun",
      footerLinksAriaLabel: "Quick links",
      photoCreditLabel: "Photo:",
      daysLabel: "Days",
      hoursLabel: "Hours",
      availabilityDays: "Monday to Saturday",
      availabilityHours: "8:00 am — 5:00 pm",
      availabilityNote: "By appointment, at home or at your place in Mahanoro, depending on availability.",
      firstNamePlaceholder: "e.g. Fara",
      dayPlaceholder: "e.g. Saturday, December 14",
      nameFallback: "[First name]",
      styleFallback: "[style]",
      dayFallback: "[preferred day]",
      steps: [
        { title: "Book ahead", text: "Book in advance so you can choose a time that suits you." },
        { title: "Bring your products", text: "Clients bring their own extensions, braiding hair and hair-care products." },
        { title: "We confirm together", text: "We will confirm the appointment location with you when booking: at home or at your place." }
      ],
      styles: {
        "nattes-collees": { name: "Cornrow braids", description: "Neat, elegant rows that work beautifully for everyday wear or special occasions.", price: "From 8,000 Ar", tag: "Precise" },
        vanilles: { name: "Twists & loose braids", description: "A soft, natural finish with volume and length that feel like you.", price: "From 10,000 Ar", tag: "Natural" },
        "box-tresses": { name: "Box braids", description: "A protective, long-lasting style, carefully finished down to the smallest detail.", price: "From 15,000 Ar", tag: "Protective" },
        enfants: { name: "Children’s hairstyles", description: "Pretty, comfortable hairstyles for school, outings and special days.", price: "From 5,000 Ar", tag: "Gentle" },
        knotless: { name: "Knotless braids", description: "Individual braids without a visible knot at the roots, for a lighter, more natural finish.", price: "Price on request", tag: "Trending" },
        "fulani-braids": { name: "Fulani braids", description: "An elegant blend of cornrows and longer braids, sometimes finished with beads.", price: "Price on request", tag: "Decorative" },
        "stitch-braids": { name: "Stitch braids", description: "Clean, sculpted rows that add definition and texture to cornrows.", price: "Price on request", tag: "Graphic" },
        "petites-filles-motifs": { name: "Patterned braids for little girls", description: "Gentle, comfortable braids that are easy to wear to school and on outings.", price: "Price on request", tag: "Little girls" },
        "petites-filles-couettes": { name: "Braided pigtails for little girls", description: "Two braided pigtails for a practical, out-of-the-way everyday style.", price: "Price on request", tag: "Little girls" },
        "petites-filles-perles": { name: "Colorful beaded braids for little girls", description: "Braids finished with colorful beads for a cheerful, polished style.", price: "Price on request", tag: "Little girls" },
        "petits-couettes-quotidien": { name: "Everyday braided pigtails for little kids", description: "Two simple, comfortable braided pigtails for little kids to wear every day.", price: "Price on request", tag: "Little kids" },
        "petites-couettes-festives": { name: "Braided pigtails with little bows", description: "Two braided pigtails finished with small bows for a sweet party-day look.", price: "Price on request", tag: "Little girls" },
        "petites-filles-perles-festives": { name: "Festive braids with colorful beads", description: "Braids accented with bold, colorful beads for a joyful, eye-catching style.", price: "Price on request", tag: "Little girls" },
        "petites-filles-tresse-rose": { name: "Long braid with pink accents", description: "A long braid finished with pink accents for a creative, colorful look.", price: "Price on request", tag: "Creative" },
        "lyceennes-vanilles": { name: "Medium twists for high-school students", description: "Light, practical twists for school days and outings.", price: "Price on request", tag: "High-school students" },
        "lyceennes-nattes": { name: "Cornrows for high-school students", description: "Neat, elegant braids that are easy to wear to school.", price: "Price on request", tag: "High-school students" },
        "lyceennes-traces-fins": { name: "Neat Cornrows for High-School Students", description: "Clean, even rows for a polished style that works well for school.", price: "Price on request", tag: "Elegant" },
        "lyceennes-tresses-laterales": { name: "Long Braids with a Side Part", description: "Long braids with a clean side part for a classic, refined finish.", price: "Price on request", tag: "Classic" },
        "lyceennes-tresses-turquoise": { name: "Long Braids with Turquoise Accents", description: "Long braids with a touch of turquoise for a modern look on outings.", price: "Price on request", tag: "Trending" },
        "lyceennes-perles": { name: "Patterned Braids with Colorful Beads", description: "Neat braids finished with beads for a distinctive touch on outings.", price: "Price on request", tag: "Decorative" },
        "lyceennes-attaches-colorees": { name: "Long Braids with Colorful Bands", description: "Long braids accented with small colorful bands for a modern, polished look.", price: "Price on request", tag: "Trending" },
        "lyceennes-tresses-fines": { name: "Fine Braids with a Natural Finish", description: "Fine, well-defined braids for an elegant style that is easy to wear every day.", price: "Price on request", tag: "Elegant" },
        "lyceennes-motif-geometrique": { name: "Geometric Cornrow Design", description: "Precise braiding creates a refined pattern that highlights the roots.", price: "Price on request", tag: "Graphic" },
        "lyceennes-chignon-accessoires": { name: "Braided Updo with Subtle Pins", description: "A polished braided updo finished with small decorative pins.", price: "Price on request", tag: "Occasion" },
        "lyceennes-nattes-chignon": { name: "Cornrows Gathered into a Bun", description: "Fine cornrows gathered into a bun for a neat, face-framing style.", price: "Price on request", tag: "Practical" },
        "lyceennes-meches-roses": { name: "Pink-Accented Cornrows", description: "Neat cornrows with pink accents for a confident look on outings.", price: "Price on request", tag: "Creative" },
        "adultes-tresses-coquillage": { name: "Long Braids with a Shell Accent", description: "Long braids finished with a small shell for a personal, elegant touch.", price: "Price on request", tag: "Decorative" },
        "adultes-box-braids-anneaux": { name: "Box Braids with Metal Cuffs", description: "Box braids accented with a few metal cuffs for a distinctive style.", price: "Price on request", tag: "Chic" },
        "adultes-tresses-texturees": { name: "Textured Braids with Natural Volume", description: "A full, textured finish that highlights the movement of the braids.", price: "Price on request", tag: "Natural" },
        "adultes-chignon-tresse": { name: "Elegant Braided Bun", description: "A polished braided bun for special occasions or a dressed-up day.", price: "Price on request", tag: "Occasion" },
        "adultes-nattes-chignon-haut": { name: "Cornrows Gathered into a High Bun", description: "Neat cornrows gathered into a high bun to keep the face clear and polished.", price: "Price on request", tag: "Protective" },
        "adultes-deux-tresses": { name: "Two Classic Long Braids", description: "Two neat, long braids that are easy to wear and personalize.", price: "Price on request", tag: "Classic" },
        "adultes-box-braids-longues": { name: "Long Box Braids with a Center Part", description: "Long, even box braids with a clearly defined center part.", price: "Price on request", tag: "Elegant" }
      },
      gallery: {
        "photo-1": "Cornrows — neat, elegant rows",
        "photo-2": "Twists — soft, natural finish",
        "photo-3": "Box braids — protective and long-lasting",
        "photo-4": "Children’s style — pretty and comfortable",
        "photo-5": "Knotless — light braids with a seamless finish",
        "photo-6": "Stitch braids — clean, defined rows",
        "photo-7": "Fulani — elegant, patterned braids",
        "photo-8": "Geometric patterned braids — inspiration for little girls",
        "photo-9": "Cornrows and a high bun — child hairstyle inspiration",
        "photo-10": "Braided pigtails with beads — inspiration for little girls",
        "photo-11": "Colorful beaded braids — inspiration for little girls",
        "photo-12": "Everyday braided pigtails — child hairstyle inspiration",
        "photo-13": "Braided pigtails with little bows — child hairstyle inspiration",
        "photo-14": "Festive beaded braids — photo taken in Abuja, Nigeria",
        "photo-15": "Long braid with pink accents — child hairstyle inspiration",
        "photo-16": "Neat, fine cornrows — inspiration for high-school students",
        "photo-17": "Long braids with a side part — inspiration for high-school students",
        "photo-18": "Long braids with turquoise accents — inspiration for high-school students",
        "photo-19": "Patterned braids with colorful beads — inspiration for high-school students",
        "photo-20": "Long braids with colorful bands — inspiration for high-school students",
        "photo-21": "Fine, well-defined braids — inspiration for high-school students",
        "photo-22": "Geometric cornrows — inspiration for high-school students",
        "photo-23": "Braided updo with decorative pins — inspiration for high-school students",
        "photo-24": "Cornrows gathered into a bun — inspiration for high-school students",
        "photo-25": "Pink-accented cornrows — inspiration for high-school students",
        "photo-26": "Long braids with a shell accent — adult inspiration",
        "photo-27": "Box braids with metal cuffs — adult inspiration",
        "photo-28": "Textured braids with natural volume — adult inspiration",
        "photo-29": "Elegant braided bun — adult inspiration",
        "photo-30": "Cornrows gathered into a high bun — adult inspiration",
        "photo-31": "Two classic long braids — adult inspiration",
        "photo-32": "Long box braids with a center part — adult inspiration"
      }
    }
  },
  styles: [
    {
      id: "nattes-collees",
      name: "Nattes collées",
      description: "Des lignes nettes et élégantes, adaptées au quotidien comme aux occasions.",
      price: "À partir de 8 000 Ar",
      image: "images/tresse1.jpg",
      tag: "Précision"
    },
    {
      id: "vanilles",
      name: "Vanilles & tresses libres",
      description: "Une finition souple et naturelle, avec le volume et la longueur qui vous ressemblent.",
      price: "À partir de 10 000 Ar",
      image: "images/tresse2.jpg",
      tag: "Naturel"
    },
    {
      id: "box-tresses",
      name: "Box tresses",
      description: "Un style protecteur et durable, réalisé avec patience et soin jusque dans les détails.",
      price: "À partir de 15 000 Ar",
      image: "images/tresse3.jpg",
      tag: "Protecteur"
    },
    {
      id: "enfants",
      name: "Coiffures enfants",
      description: "Des coiffures jolies et confortables pour l’école, les sorties et les journées spéciales.",
      price: "À partir de 5 000 Ar",
      image: "images/tresse9.jpg",
      tag: "En douceur"
    },
    {
      id: "knotless",
      name: "Knotless braids",
      description: "Des tresses individuelles sans nœud apparent à la racine, pour une finition légère et naturelle.",
      price: "Sur devis",
      image: "images/tresse5.jpg",
      tag: "Tendance"
    },
    {
      id: "fulani-braids",
      name: "Tresses Fulani",
      description: "Un mélange raffiné de tresses collées et de longues nattes, parfois rehaussé de perles.",
      price: "Sur devis",
      image: "images/tresse7.jpg",
      tag: "Orné"
    },
    {
      id: "stitch-braids",
      name: "Stitch braids",
      description: "Des lignes sculptées et régulières qui donnent du relief aux nattes collées.",
      price: "Sur devis",
      image: "images/tresse6.jpg",
      tag: "Graphique"
    },
    {
      id: "petites-filles-motifs",
      name: "Nattes à motifs pour petites filles",
      description: "Des nattes délicates et confortables, faciles à porter pour l’école et les sorties.",
      price: "Sur devis",
      image: "images/tresse8.jpg",
      tag: "Petites filles"
    },
    {
      id: "petites-filles-couettes",
      name: "Couettes tressées pour petites filles",
      description: "Deux couettes tressées pour une coiffure pratique et dégagée au quotidien.",
      price: "Sur devis",
      image: "images/tresse10.jpg",
      tag: "Petites filles"
    },
    {
      id: "petites-filles-perles",
      name: "Tresses avec perles colorées",
      description: "Des tresses ornées de perles colorées pour une coiffure joyeuse et soignée.",
      price: "Sur devis",
      image: "images/tresse11.jpg",
      tag: "Petites filles"
    },
    {
      id: "petits-couettes-quotidien",
      name: "Couettes tressées du quotidien",
      description: "Deux couettes tressées simples et confortables, faciles à porter pour les tout-petits.",
      price: "Sur devis",
      image: "images/tresse12.jpg",
      tag: "Tout-petits"
    },
    {
      id: "petites-couettes-festives",
      name: "Couettes tressées avec petits nœuds",
      description: "Deux couettes tressées avec de petits nœuds pour une coiffure adorable les jours de fête.",
      price: "Sur devis",
      image: "images/tresse13.jpg",
      tag: "Petites filles"
    },
    {
      id: "petites-filles-perles-festives",
      name: "Tresses de fête avec perles colorées",
      description: "Des tresses mises en valeur par de grandes perles colorées pour un style joyeux et affirmé.",
      price: "Sur devis",
      image: "images/tresse14.jpg",
      tag: "Petites filles"
    },
    {
      id: "petites-filles-tresse-rose",
      name: "Tresse longue avec mèches roses",
      description: "Une longue tresse ornée de mèches roses pour un look créatif et plein de couleur.",
      price: "Sur devis",
      image: "images/tresse15.jpg",
      tag: "Créatif"
    },
    {
      id: "lyceennes-vanilles",
      name: "Vanilles mi-longues pour lycéennes",
      description: "Des vanilles légères et pratiques, adaptées aux journées de cours comme aux sorties.",
      price: "Sur devis",
      image: "images/tresse2.jpg",
      tag: "Lycéennes"
    },
    {
      id: "lyceennes-nattes",
      name: "Nattes collées pour lycéennes",
      description: "Des nattes soignées et faciles à porter au lycée, avec un style net et élégant.",
      price: "Sur devis",
      image: "images/tresse1.jpg",
      tag: "Lycéennes"
    },
    {
      id: "lyceennes-traces-fins",
      name: "Tracés fins et élégants pour lycéennes",
      description: "Des lignes régulières et soignées pour un style net, facile à porter en cours.",
      price: "Sur devis",
      image: "images/tresse16.jpg",
      tag: "Élégant"
    },
    {
      id: "lyceennes-tresses-laterales",
      name: "Tresses longues avec raie latérale",
      description: "Des tresses longues avec une raie latérale nette, pour un rendu classique et raffiné.",
      price: "Sur devis",
      image: "images/tresse17.jpg",
      tag: "Classique"
    },
    {
      id: "lyceennes-tresses-turquoise",
      name: "Longues tresses aux accents turquoise",
      description: "De longues tresses avec une touche turquoise, pour un look moderne lors des sorties.",
      price: "Sur devis",
      image: "images/tresse18.jpg",
      tag: "Tendance"
    },
    {
      id: "lyceennes-perles",
      name: "Nattes graphiques avec perles colorées",
      description: "Des nattes régulières ponctuées de perles pour une touche originale lors des sorties.",
      price: "Sur devis",
      image: "images/tresse19.jpg",
      tag: "Orné"
    },
    {
      id: "lyceennes-attaches-colorees",
      name: "Longues tresses avec attaches colorées",
      description: "Des tresses longues rehaussées de petites attaches colorées, pour un style moderne et soigné.",
      price: "Sur devis",
      image: "images/tresse20.jpg",
      tag: "Tendance"
    },
    {
      id: "lyceennes-tresses-fines",
      name: "Tresses fines à finition naturelle",
      description: "Des tresses fines et bien définies pour un rendu élégant, facile à porter au quotidien.",
      price: "Sur devis",
      image: "images/tresse21.jpg",
      tag: "Élégant"
    },
    {
      id: "lyceennes-motif-geometrique",
      name: "Nattes collées en motif géométrique",
      description: "Un tracé précis qui dessine un motif raffiné et met en valeur les racines.",
      price: "Sur devis",
      image: "images/tresse22.jpg",
      tag: "Graphique"
    },
    {
      id: "lyceennes-chignon-accessoires",
      name: "Chignon tressé avec accessoires discrets",
      description: "Un chignon soigné construit autour de nattes, agrémenté de petites épingles.",
      price: "Sur devis",
      image: "images/tresse23.jpg",
      tag: "Cérémonie"
    },
    {
      id: "lyceennes-nattes-chignon",
      name: "Nattes collées relevées en chignon",
      description: "Des nattes fines réunies en chignon pour dégager le visage avec élégance.",
      price: "Sur devis",
      image: "images/tresse24.jpg",
      tag: "Pratique"
    },
    {
      id: "lyceennes-meches-roses",
      name: "Nattes collées avec mèches roses",
      description: "Une base de nattes précises rehaussée de mèches roses pour un style affirmé en sortie.",
      price: "Sur devis",
      image: "images/tresse25.jpg",
      tag: "Créatif"
    },
    {
      id: "adultes-tresses-coquillage",
      name: "Longues tresses avec coquillage décoratif",
      description: "Des tresses longues agrémentées d’un coquillage pour une finition élégante et personnelle.",
      price: "Sur devis",
      image: "images/tresse26.jpg",
      tag: "Orné"
    },
    {
      id: "adultes-box-braids-anneaux",
      name: "Box braids avec anneaux métalliques",
      description: "Des box braids mises en valeur par quelques anneaux pour un style affirmé.",
      price: "Sur devis",
      image: "images/tresse27.jpg",
      tag: "Chic"
    },
    {
      id: "adultes-tresses-texturees",
      name: "Tresses texturées au volume naturel",
      description: "Un rendu texturé et généreux qui met en valeur le mouvement des tresses.",
      price: "Sur devis",
      image: "images/tresse28.jpg",
      tag: "Naturel"
    },
    {
      id: "adultes-chignon-tresse",
      name: "Chignon tressé élégant",
      description: "Un chignon soigné réalisé avec des tresses, idéal pour une occasion ou une journée habillée.",
      price: "Sur devis",
      image: "images/tresse29.jpg",
      tag: "Cérémonie"
    },
    {
      id: "adultes-nattes-chignon-haut",
      name: "Nattes collées réunies en chignon haut",
      description: "Des nattes précises rassemblées en chignon pour dégager le visage avec style.",
      price: "Sur devis",
      image: "images/tresse30.jpg",
      tag: "Protecteur"
    },
    {
      id: "adultes-deux-tresses",
      name: "Deux longues tresses classiques",
      description: "Deux tresses longues et nettes, faciles à porter et à personnaliser.",
      price: "Sur devis",
      image: "images/tresse31.jpg",
      tag: "Classique"
    },
    {
      id: "adultes-box-braids-longues",
      name: "Box braids longues avec raie centrale",
      description: "Des box braids longues et régulières avec une raie centrale bien définie.",
      price: "Sur devis",
      image: "images/tresse32.jpg",
      tag: "Élégant"
    }
  ]
};
