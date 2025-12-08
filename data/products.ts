import { Product } from '../types';

export const CATEGORY_DATA: Record<string, { fr: { title: string, subtitle: string }, en: { title: string, subtitle: string }, image: string }> = {
  'encens-poudre': { fr: { title: 'Encens et Poudres Magiques', subtitle: 'Purification & Élévation' }, en: { title: 'Incense and Magic Powders', subtitle: 'Purification & Elevation' }, image: 'images/category/encens.jpg' },
  'parfums-huiles': { fr: { title: 'Parfums, Lotions et Huiles', subtitle: 'Essences Sacrées' }, en: { title: 'Perfumes, Lotions and Oils', subtitle: 'Sacred Essences' }, image: 'https://i.pinimg.com/1200x/6a/a8/23/6aa823c3daf4cd38b71990a6427f613d.jpg' },
  'pierres': { fr: { title: 'Pierres Naturelles', subtitle: 'Lithothérapie' }, en: { title: 'Natural Stones', subtitle: 'Lithotherapy' }, image: 'images/category/pierres.jpg' },
  'bijoux': { fr: { title: 'Bijoux Ésotériques', subtitle: 'Portez votre Magie' }, en: { title: 'Esoteric Jewelry', subtitle: 'Wear your Magic' }, image: 'images/category/bijoux.jpg' },
  'bougies-neuvaines': { fr: { title: 'Bougies, Cierges, Neuvaines', subtitle: 'Lumière & Prière' }, en: { title: 'Candles, Tapers, Novenas', subtitle: 'Light & Prayer' }, image: 'images/category/bougies.jpg' },
  'bougies-macumba': { fr: { title: 'Bougies Macumba', subtitle: 'Rituels Puissants' }, en: { title: 'Macumba Candles', subtitle: 'Powerful Rituals' }, image: 'images/category/macumba.jpg' },
  'talismans': { fr: { title: 'Talismans', subtitle: 'Protection Ancienne' }, en: { title: 'Talismans', subtitle: 'Ancient Protection' }, image: 'images/category/talismans.jpg' },
  'pentacles': { fr: { title: 'Pentacles', subtitle: 'Symboles de Force' }, en: { title: 'Pentacles', subtitle: 'Symbols of Strength' }, image: 'images/category/pentacles.jpg' },
  'medailles': { fr: { title: 'Médailles', subtitle: 'Saints & Divinités' }, en: { title: 'Medals', subtitle: 'Saints & Deities' }, image: 'images/category/medailles.jpg' },
  'bagues': { fr: { title: 'Bagues', subtitle: 'Alliances Spirituelles' }, en: { title: 'Rings', subtitle: 'Spiritual Alliances' }, image: 'images/category/bagues.jpg' },
  'divers': { fr: { title: 'Divers Amulettes', subtitle: 'Objets Curieux' }, en: { title: 'Misc Amulets', subtitle: 'Curious Objects' }, image: 'images/category/divers.jpg' },
  'librairie': { fr: { title: 'La Librairie', subtitle: 'Savoir & Connaissance' }, en: { title: 'The Bookstore', subtitle: 'Knowledge & Wisdom' }, image: 'images/category/librairie.jpg' }
};

const generateProducts = (categoryId: string, count: number, lang: 'fr' | 'en'): Product[] => {
    // Ne pas générer pour les catégories statiques
    const staticCategories = ['librairie', 'pierres', 'bougies-neuvaines', 'parfums-huiles'];
    if (staticCategories.includes(categoryId)) return [];

    const products: Product[] = [];
    for (let i = 1; i <= count; i++) {
        const id = `${categoryId}-${i}`;
        const name = lang === 'fr' ? `Produit ${i} de ${categoryId}` : `Product ${i} of ${categoryId}`;
        const description = lang === 'fr' ? `Ceci est une description détaillée pour le produit ${i} de la catégorie ${categoryId}. Il possède des qualités uniques.` : `This is a detailed description for product ${i} of category ${categoryId}. It has unique qualities.`;
        products.push({
            id,
            name,
            price: parseFloat((Math.random() * (100 - 5) + 5).toFixed(2)),
            category: categoryId,
            categoryId,
            description,
            image: `https://picsum.photos/seed/${id}/600/800`
        });
    }
    return products;
}

// --- LOTIONS & PARFUMS (NOUVEAU) ---
const LOTIONS_DATA = [
    {
        id: 'lotion-1',
        name: "Lait d'Iris",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=1000',
        descFr: "Le Lait d'Iris est une lotion douce et apaisante, réputée pour ses vertus d'harmonisation et de pureté. Son parfum poudré et délicat est traditionnellement associé à l'amour pur, à la paix intérieure et à la séduction subtile. C'est un produit idéal pour calmer les esprits agités et attirer la sympathie.\n\nSelon les traditions, le Lait d'Iris est utilisé dilué dans l'eau du bain pour attirer l'affection et nettoyer l'aura des ondes agressives. Il est recommandé de le diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Iris Milk is a gentle and soothing lotion, renowned for its virtues of harmonization and purity. Its powdery and delicate fragrance is traditionally associated with pure love, inner peace, and subtle seduction. It is an ideal product to calm agitated minds and attract sympathy.\n\nAccording to traditions, Iris Milk is used diluted in bath water to attract affection and cleanse the aura of aggressive waves. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-2',
        name: "Héliotrope Blanc",
        price: 12000,
        image: 'https://asieantillesafrique.fr/WebRoot/Store4/Shops/29b3484e-604c-4c0e-a93b-c6ab31e9f8d2/5539/3946/EBBB/50A0/C4E4/0A48/350A/EBAE/heliotrope-blanc-lotion-magique-antillaise.jpg',
        descFr: "L’Héliotrope Blanc est une essence spirituelle élevée, connue pour favoriser la clairvoyance et les rêves prophétiques. Dégageant une odeur florale et vanillée, ce parfum est utilisé pour élever les vibrations, chasser les influences ténébreuses et attirer la chance solaire.\n\nSelon les traditions, l'Héliotrope Blanc est utilisé en quelques gouttes dans un diffuseur ou une eau de rinçage pour illuminer l'esprit et favoriser l'intuition. Il est recommandé de le diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "White Heliotrope is a high spiritual essence, known to promote clairvoyance and prophetic dreams. Releasing a floral and vanilla scent, this perfume is used to raise vibrations, chase away dark influences, and attract solar luck.\n\nAccording to traditions, White Heliotrope is used in a few drops in a diffuser or rinsing water to illuminate the mind and promote intuition. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-3',
        name: "Parfum Aphrodisia",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&q=80&w=1000',
        descFr: "Le Parfum Aphrodisia est un concentré d'attraction puissant, conçu pour éveiller le désir et renforcer le magnétisme personnel. Sa composition envoûtante vise à captiver l'entourage, raviver la flamme dans le couple et créer une atmosphère de sensualité intense.\n\nSelon les traditions, Aphrodisia est utilisé dilué pour parfumer l'atmosphère d'une chambre ou lors de rituels visant à attirer l'amour et la passion. Il est recommandé de le diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Aphrodisia Perfume is a powerful attraction concentrate, designed to awaken desire and strengthen personal magnetism. Its bewitching composition aims to captivate those around you, rekindle the flame in the couple, and create an atmosphere of intense sensuality.\n\nAccording to traditions, Aphrodisia is used diluted to perfume the atmosphere of a room or during rituals aimed at attracting love and passion. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-4',
        name: "Pompeia",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1541108564883-b68dd655974f?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion Pompeia est une référence mythique dans le monde spirituel, utilisée depuis des décennies pour le succès et la protection. C'est un parfum aux notes fleuries et chyprées, réputé pour attirer les faveurs, l'argent et pour 'adoucir' les personnes influentes.\n\nSelon les traditions, Pompeia est utilisée diluée dans de l'eau pour le nettoyage des mains avant une transaction ou pour purifier les objets de culte. Il est recommandé de le diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Pompeia Lotion is a mythical reference in the spiritual world, used for decades for success and protection. It is a perfume with floral and chypre notes, reputed to attract favors, money, and to 'soften' influential people.\n\nAccording to traditions, Pompeia is used diluted in water for hand cleansing before a transaction or to purify objects of worship. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-5',
        name: "Parfum Bantar",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1620917670397-a331405e608a?auto=format&fit=crop&q=80&w=1000',
        descFr: "Le Parfum Bantar est une essence de domination et de force, souvent sollicitée pour asseoir son autorité et gagner le respect. C'est un concentré vibrant utilisé pour les situations difficiles où il faut faire preuve de courage et de leadership face à l'adversité.\n\nSelon les traditions, Bantar est utilisé dilué dans l'eau de lavage des sols (bureau ou commerce) pour imposer sa présence et repousser les rivaux. Il est recommandé de le diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Bantar Perfume is an essence of domination and strength, often sought after to establish authority and gain respect. It is a vibrant concentrate used for difficult situations where one must show courage and leadership in the face of adversity.\n\nAccording to traditions, Bantar is used diluted in floor washing water (office or business) to impose one's presence and repel rivals. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-6',
        name: "Parfum Djorato",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1594132049103-241f3e792e34?auto=format&fit=crop&q=80&w=1000',
        descFr: "Le Parfum Djorato est un puissant ouvreur de chemins, conçu pour débloquer les situations financières stagnantes. Il est composé d'essences dynamisantes qui visent à attirer la clientèle, favoriser le commerce et faire tourner la roue de la fortune dans le bon sens.\n\nSelon les traditions, Djorato est utilisé dilué pour asperger devant les commerces ou les lieux de travail afin d'inviter la prospérité. Il est recommandé de le diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Djorato Perfume is a powerful path opener, designed to unblock stagnant financial situations. It is composed of energizing essences aimed at attracting customers, promoting trade, and turning the wheel of fortune in the right direction.\n\nAccording to traditions, Djorato is used diluted to sprinkle in front of businesses or workplaces to invite prosperity. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-7',
        name: "Parfum Paissa",
        price: 12000,
        image: 'https://grossiste-esoterique.biz/9271-cart_default/paissa-par167brattire-largent.jpg',
        descFr: "Le Parfum Paissa est une lotion de protection occulte, redoutable pour créer une barrière contre le mauvais œil et la jalousie. Sa fragrance mystique est élaborée pour rendre l'utilisateur 'invisible' aux attaques spirituelles et renvoyer les ondes négatives.\n\nSelon les traditions, Paissa est utilisé dilué dans un bain de purification pour se dégager des lourdeurs et retrouver sa vitalité spirituelle. Il est recommandé de le diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Paissa Perfume is an occult protection lotion, formidable for creating a barrier against the evil eye and jealousy. Its mystical fragrance is elaborated to make the user 'invisible' to spiritual attacks and return negative waves.\n\nAccording to traditions, Paissa is used diluted in a purification bath to free oneself from heaviness and regain spiritual vitality. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-8',
        name: "Parfum Nadjar",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&q=80&w=1000',
        descFr: "Le Parfum Nadjar est une essence de charisme et de gloire, destinée aux personnes souhaitant briller en société ou réussir artistiquement. Il favorise la renommée, l'éloquence et aide à se faire remarquer positivement par les bonnes personnes.\n\nSelon les traditions, Nadjar est utilisé dilué lors de rituels précédant un entretien ou une représentation pour augmenter l'aura de celui qui l'utilise. Il est recommandé de le diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Nadjar Perfume is an essence of charisma and glory, intended for people wishing to shine in society or succeed artistically. It promotes fame, eloquence, and helps to get noticed positively by the right people.\n\nAccording to traditions, Nadjar is used diluted during rituals preceding an interview or performance to increase the user's aura. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-9',
        name: "Parfum Nassib",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1616421937965-063625f4625d?auto=format&fit=crop&q=80&w=1000',
        descFr: "Le Parfum Nassib, dont le nom évoque le 'Destin', est un concentré de chance pure. Il est formulé pour provoquer les heureuses coïncidences, attirer le bon partenaire ou saisir les opportunités inattendues. C'est le parfum du 'bon moment, au bon endroit'.\n\nSelon les traditions, Nassib est utilisé dilué dans l'eau pour laver le seuil de la porte, invitant ainsi la chance à entrer dans la maison. Il est recommandé de le diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Nassib Perfume, whose name evokes 'Destiny', is a concentrate of pure luck. It is formulated to provoke happy coincidences, attract the right partner, or seize unexpected opportunities. It is the perfume of 'the right time, at the right place'.\n\nAccording to traditions, Nassib is used diluted in water to wash the doorstep, thus inviting luck to enter the house. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-10',
        name: "Parfum Djougar",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1631730486784-5456119f69ae?auto=format&fit=crop&q=80&w=1000',
        descFr: "Le Parfum Djougar est une essence de combat spirituel, utilisée pour terrasser les obstacles tenaces et les ennemis cachés. C'est un parfum à l'énergie 'guerrière', idéal pour ceux qui se sentent oppressés et qui veulent reprendre le contrôle de leur vie.\n\nSelon les traditions, Djougar est utilisé dilué pour des bains de dégagement puissant afin de briser les malédictions ou la malchance persistante. Il est recommandé de le diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Djougar Perfume is a spiritual combat essence, used to defeat stubborn obstacles and hidden enemies. It is a perfume with 'warrior' energy, ideal for those who feel oppressed and want to regain control of their life.\n\nAccording to traditions, Djougar is used diluted for powerful cleansing baths to break curses or persistent bad luck. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-11',
        name: "Parfum Danda",
        price: 12000,
        image: 'https://grossiste-esoterique.biz/9269-cart_default/danda-par169.jpg',
        descFr: "Le Parfum Danda est une base parfumée d'ancrage et de stabilité. Il est réputé pour consolider les acquis, que ce soit une relation amoureuse, un emploi ou un patrimoine. C'est le parfum de la fondation solide et de la durabilité.\n\nSelon les traditions, Danda est utilisé dilué pour nettoyer les objets précieux ou les murs de la maison afin de sceller la protection et la conservation des biens. Il est recommandé de le diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Danda Perfume is a scented base for grounding and stability. It is renowned for consolidating achievements, whether it be a romantic relationship, a job, or assets. It is the perfume of solid foundation and durability.\n\nAccording to traditions, Danda is used diluted to clean precious objects or the walls of the house to seal protection and conservation of goods. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-12',
        name: "Lotion 7 Potentias Africanas",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1543329188-4a5789128de1?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion 7 Potentias Africanas (7 Puissances Africaines) est un mélange sacré universel, invoquant sept forces spirituelles majeures pour la santé, l'amour, la chance, l'argent, la paix, la sagesse et la protection. C'est une lotion 'tout-en-un' très puissante.\n\nSelon les traditions, cette lotion est utilisée diluée dans l'eau du bain hebdomadaire pour équilibrer tous les aspects de la vie et demander un soutien divin global. Il est recommandé de la diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "7 Potentias Africanas Lotion (7 African Powers) is a universal sacred blend, invoking seven major spiritual forces for health, love, luck, money, peace, wisdom, and protection. It is a very powerful 'all-in-one' lotion.\n\nAccording to traditions, this lotion is used diluted in the weekly bath water to balance all aspects of life and ask for global divine support. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-13',
        name: "Lotion Rompe Muraille",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1594040226829-7f251ab46d80?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion Rompe Muraille (Casse-Muraille) est un destructeur d'obstacles radical. Elle est formulée pour abattre les murs invisibles qui vous empêchent d'avancer, que ce soit dans le domaine professionnel, sentimental ou administratif.\n\nSelon les traditions, Rompe Muraille est utilisée diluée pour nettoyer les accès (portes, allées) afin d'ouvrir la voie vers le succès et libérer le passage. Il est recommandé de la diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Rompe Muraille Lotion (Wall Breaker) is a radical obstacle destroyer. It is formulated to break down the invisible walls that prevent you from moving forward, whether in the professional, sentimental, or administrative field.\n\nAccording to traditions, Rompe Muraille is used diluted to clean accesses (doors, paths) in order to open the way to success and clear the passage. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-14',
        name: "Lotion Rompe Cadenas",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1589317621382-085775c5e887?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion Rompe Cadenas (Brise Cadenas) est une essence de libération. Elle est spécifiquement conçue pour déverrouiller les situations bloquées, libérer des emprises, sortir de prison (au sens propre comme figuré) et ouvrir ce qui était fermé.\n\nSelon les traditions, Rompe Cadenas est utilisée diluée dans des rituels de déblocage pour faire sauter les verrous de la malchance. Il est recommandé de la diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Rompe Cadenas Lotion (Chain Breaker) is an essence of liberation. It is specifically designed to unlock blocked situations, release from holds, get out of prison (literally and figuratively), and open what was closed.\n\nAccording to traditions, Rompe Cadenas is used diluted in unblocking rituals to blow the locks of bad luck. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-15',
        name: "Lotion Succès",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1590736997486-061034f71122?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion Succès est un amplificateur de réussite, aux notes vibrantes et positives. Elle est utilisée pour couronner de succès les projets, réussir les examens, obtenir une promotion ou faire fructifier une affaire. Elle attire la reconnaissance et l'abondance.\n\nSelon les traditions, la Lotion Succès est utilisée diluée en friction sur les vêtements ou dans le bain avant un événement important pour attirer la victoire. Il est recommandé de la diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Success Lotion is a success amplifier, with vibrant and positive notes. It is used to crown projects with success, pass exams, obtain a promotion, or grow a business. It attracts recognition and abundance.\n\nAccording to traditions, Success Lotion is used diluted as a rub on clothes or in the bath before an important event to attract victory. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-16',
        name: "Lotion Ralez Mini Vini",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1620917670397-a331405e608a?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion Ralez Mini Vini ('Venez à moi' ou 'Ramenez-les') est une puissante lotion d'attraction magnétique. Elle est célèbre pour faire revenir une personne éloignée, attirer des clients dans un commerce vide ou faire rentrer de l'argent attendu.\n\nSelon les traditions, cette lotion est utilisée diluée pour vaporiser l'entrée d'un lieu ou utilisée dans des bains pour créer un champ d'attraction irrésistible. Il est recommandé de la diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Ralez Mini Vini Lotion ('Come to me' or 'Bring them back') is a powerful magnetic attraction lotion. It is famous for bringing back a distant person, attracting customers to an empty shop, or bringing in expected money.\n\nAccording to traditions, this lotion is used diluted to spray the entrance of a place or used in baths to create an irresistible field of attraction. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-17',
        name: "Lotion Buda",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1545625700-09a2444c5c8e?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion Buda (Bouddha) est une essence de sérénité et de fortune. Inspirée par la sagesse et l'abondance du Bouddha rieur, elle est utilisée pour attirer la richesse matérielle tout en maintenant une atmosphère de paix, de joie et de spiritualité au foyer.\n\nSelon les traditions, la Lotion Buda est utilisée diluée pour nettoyer les statuettes, les autels ou les coins 'richesse' de la maison pour stimuler la chance. Il est recommandé de la diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Buda Lotion (Buddha) is an essence of serenity and fortune. Inspired by the wisdom and abundance of the Laughing Buddha, it is used to attract material wealth while maintaining an atmosphere of peace, joy, and spirituality at home.\n\nAccording to traditions, Buda Lotion is used diluted to clean statuettes, altars, or 'wealth' corners of the house to stimulate luck. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-18',
        name: "Lotion Verglage",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1543329188-4a5789128de1?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion Verglage (ou Verglas) est une lotion de fluidité et de rapidité. Elle est conçue pour que les problèmes 'glissent' sur vous sans vous atteindre, et pour que l'argent et les opportunités 'glissent' facilement dans vos poches. Elle accélère les processus lents.\n\nSelon les traditions, Verglage est utilisée diluée pour nettoyer les poignées de porte ou les sols afin de rendre les situations fluides et rapides. Il est recommandé de la diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Verglage Lotion (or Icy) is a lotion of fluidity and speed. It is designed so that problems 'slide' off you without reaching you, and so that money and opportunities 'slide' easily into your pockets. It accelerates slow processes.\n\nAccording to traditions, Verglage is used diluted to clean door handles or floors to make situations fluid and fast. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-19',
        name: "Lotion Gâté Ça",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1596481778735-866417d4745e?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion Gâté Ça est une lotion d'abondance extrême (pour être 'gâté' par la vie) ou, selon l'intention, pour annuler ('gâter') les plans des ennemis. Elle est principalement utilisée pour attirer une chance insolente et obtenir plus que le nécessaire.\n\nSelon les traditions, Gâté Ça est utilisée diluée dans un bain pour provoquer un changement radical de fortune et attirer la générosité. Il est recommandé de la diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Gâté Ça Lotion is a lotion of extreme abundance (to be 'spoiled' by life) or, depending on the intention, to cancel ('spoil') the plans of enemies. It is mainly used to attract insolent luck and obtain more than necessary.\n\nAccording to traditions, Gâté Ça is used diluted in a bath to provoke a radical change of fortune and attract generosity. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-20',
        name: "Lotion Chat Noir",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1596436647226-538162235286?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion Chat Noir est une essence de mystère et de hasard. Contrairement aux superstitions, elle est très prisée par les joueurs pour déjouer la malchance, renforcer l'intuition et gagner aux jeux de hasard. Elle chasse le 'mauvais sort' pour le remplacer par une chance féline.\n\nSelon les traditions, Chat Noir est utilisée diluée pour se rincer les mains avant de jouer ou de prendre un billet de loterie pour forcer le destin. Il est recommandé de la diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Black Cat Lotion is an essence of mystery and chance. Contrary to superstitions, it is very popular with gamblers to outsmart bad luck, strengthen intuition, and win at games of chance. It chases away 'bad luck' to replace it with feline luck.\n\nAccording to traditions, Black Cat is used diluted to rinse hands before playing or taking a lottery ticket to force destiny. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-21',
        name: "Lotion Bruyère",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion Bruyère est une essence de protection naturelle et vigoureuse. Elle est réputée pour briser l'envie, balayer les ondes négatives et apporter une force de caractère. C'est une lotion de 'grand nettoyage' énergétique.\n\nSelon les traditions, la Lotion Bruyère est utilisée diluée dans l'eau de ménage pour balayer le négatif hors de la maison et instaurer une protection durable. Il est recommandé de la diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Heather Lotion is an essence of natural and vigorous protection. It is renowned for breaking envy, sweeping away negative waves, and bringing strength of character. It is an energetic 'deep cleaning' lotion.\n\nAccording to traditions, Heather Lotion is used diluted in cleaning water to sweep the negative out of the house and establish lasting protection. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-22',
        name: "Lotion Lilas",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1584988358451-249594f71933?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion Lilas est une lotion d'harmonie familiale et spirituelle. Son parfum printanier est utilisé pour adoucir les cœurs, favoriser la réconciliation et apporter une ambiance paisible et joyeuse dans un lieu de vie. Elle éloigne les esprits chagrins.\n\nSelon les traditions, la Lotion Lilas est utilisée diluée en vaporisation ou dans l'eau de lavage pour pacifier l'atmosphère après une dispute. Il est recommandé de la diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Lilac Lotion is a lotion of family and spiritual harmony. Its spring scent is used to soften hearts, promote reconciliation, and bring a peaceful and joyful atmosphere to a living space. It keeps sorrowful spirits away.\n\nAccording to traditions, Lilac Lotion is used diluted in spray or washing water to pacify the atmosphere after an argument. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-23',
        name: "Lotion Travail",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1605389657476-46c53c44c502?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion Travail est un activateur professionnel. Spécialement formulée pour ceux qui cherchent un emploi, une promotion ou qui souhaitent stabiliser leur position actuelle. Elle favorise l'activité, l'effort récompensé et la reconnaissance hiérarchique.\n\nSelon les traditions, cette lotion est utilisée diluée dans le bain la veille d'un entretien d'embauche ou pour nettoyer ses outils de travail afin d'attirer la clientèle. Il est recommandé de la diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Work Lotion is a professional activator. Specially formulated for those seeking a job, a promotion, or wishing to stabilize their current position. It promotes activity, rewarded effort, and hierarchical recognition.\n\nAccording to traditions, this lotion is used diluted in the bath the day before a job interview or to clean work tools to attract customers. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-24',
        name: "Lotion 13 Rayons de Soleil",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1565611484214-3a7891280386?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion 13 Rayons de Soleil est un concentré de lumière et de positivité. Elle symbolise la chance totale et l'éclaircissement de toutes les zones d'ombre de la vie. Elle est utilisée pour redonner espoir, joie de vivre et attirer une réussite éclatante.\n\nSelon les traditions, elle est utilisée diluée dans l'eau du bain matinal pour rayonner d'énergie positive et attirer les bonnes nouvelles tout au long de la journée. Il est recommandé de la diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "13 Sunrays Lotion is a concentrate of light and positivity. It symbolizes total luck and the brightening of all the shadowy areas of life. It is used to restore hope, joy of life, and attract dazzling success.\n\nAccording to traditions, it is used diluted in the morning bath water to radiate positive energy and attract good news throughout the day. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-25',
        name: "Lotion Réussite",
        price: 12000,
        image: 'https://tse1.mm.bing.net/th/id/OIP.-nsd84AuvrWhGyfFNIyQ9QAAAA?rs=1&pid=ImgDetMain&o=7&rm=3',
        descFr: "La Lotion Réussite est une formule classique de succès. Elle vise à lever les doutes et à transformer les essais en victoires. Que ce soit pour les études, le commerce ou les projets personnels, elle apporte le soutien énergétique nécessaire à l'accomplissement.\n\nSelon les traditions, la Lotion Réussite est utilisée diluée pour nettoyer le bureau ou l'espace d'étude afin de favoriser la concentration et l'aboutissement des projets. Il est recommandé de la diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Achievement Lotion is a classic formula for success. It aims to remove doubts and turn attempts into victories. Whether for studies, business, or personal projects, it provides the energy support needed for accomplishment.\n\nAccording to traditions, Achievement Lotion is used diluted to clean the desk or study space to promote concentration and the completion of projects. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-26',
        name: "Lotion Paix et Justice",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1615485925763-867862889095?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion Paix et Justice est une essence d'équilibre et de vérité. Elle est invoquée lors de conflits juridiques, de procès ou de disputes administratives. Elle aide à calmer les animosités et à faire triompher la vérité et l'équité.\n\nSelon les traditions, Paix et Justice est utilisée diluée dans un bain avant une audience ou pour nettoyer des papiers importants afin d'obtenir gain de cause dans le calme. Il est recommandé de la diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Peace and Justice Lotion is an essence of balance and truth. It is invoked during legal conflicts, trials, or administrative disputes. It helps to calm animosities and make truth and fairness triumph.\n\nAccording to traditions, Peace and Justice is used diluted in a bath before a hearing or to clean important papers in order to win the case calmly. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-27',
        name: "Lotion Baume du Commandeur",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1620917670397-a331405e608a?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion Baume du Commandeur est une essence d'autorité suprême. Elle confère charisme, leadership et pouvoir de décision. Elle est idéale pour les chefs d'entreprise ou toute personne ayant besoin de se faire obéir et respecter sans hausser le ton.\n\nSelon les traditions, le Baume du Commandeur est utilisé dilué en friction légère sur les vêtements pour renforcer l'assurance et dominer les situations complexes. Il est recommandé de le diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Commander's Balm Lotion is an essence of supreme authority. It confers charisma, leadership, and decision-making power. It is ideal for business leaders or anyone needing to be obeyed and respected without raising their voice.\n\nAccording to traditions, Commander's Balm is used diluted as a light rub on clothes to strengthen assurance and dominate complex situations. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-28',
        name: "Lotion Baume Tranquille",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1591185283437-013df8db374b?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion Baume Tranquille est un apaisant spirituel puissant. Elle est utilisée pour 'tranquilliser' les ennemis, faire taire les rumeurs, calmer les créanciers ou apaiser les tensions nerveuses. Elle installe un silence protecteur autour de l'utilisateur.\n\nSelon les traditions, le Baume Tranquille est utilisé dilué pour nettoyer le pas de la porte afin d'empêcher les problèmes d'entrer et maintenir la paix au foyer. Il est recommandé de le diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Tranquil Balm Lotion is a powerful spiritual sedative. It is used to 'tranquilize' enemies, silence rumors, calm creditors, or soothe nervous tensions. It installs a protective silence around the user.\n\nAccording to traditions, Tranquil Balm is used diluted to clean the doorstep to prevent problems from entering and maintain peace at home. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-29',
        name: "Lotion Réséda",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1563200782-b78cb472300b?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion Réséda est une essence de guérison du cœur et de chance. Traditionnellement liée à la plante du même nom, elle est utilisée pour réparer les peines d'amour, attirer de nouvelles amitiés sincères et porter chance dans les jeux de sentiments.\n\nSelon les traditions, Réséda est utilisée diluée dans un bain de douceur pour retrouver la joie de vivre et attirer des personnes bienveillantes. Il est recommandé de la diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Reseda Lotion is an essence of heart healing and luck. Traditionally linked to the plant of the same name, it is used to repair heartbreaks, attract new sincere friendships, and bring luck in games of feelings.\n\nAccording to traditions, Reseda is used diluted in a gentle bath to regain the joy of life and attract benevolent people. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-30',
        name: "Lotion Ramenante",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1620917670397-a331405e608a?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion Ramenante est une lotion de retour. Comme son nom l'indique, elle est formulée pour 'ramener' ce qui est parti : un amour perdu, une chance égarée, de l'argent prêté ou un animal disparu. Elle agit comme un aimant inversé.\n\nSelon les traditions, Ramenante est utilisée diluée dans l'eau pour laver le sol de l'extérieur vers l'intérieur de la maison, afin de faire revenir ce qui vous appartient. Il est recommandé de la diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Ramenante Lotion is a return lotion. As its name suggests, it is formulated to 'bring back' what is gone: a lost love, lost luck, loaned money, or a missing animal. It acts like a reverse magnet.\n\nAccording to traditions, Ramenante is used diluted in water to wash the floor from the outside to the inside of the house, in order to bring back what belongs to you. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-31',
        name: "Lotion Qui Veut, Qui Veut Pas",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion 'Qui Veut, Qui Veut Pas' est une essence de persuasion et de volonté. Elle est utilisée pour influencer les indécis, forcer une décision en votre faveur et plier la volonté d'autrui à vos désirs, que la personne le veuille ou non.\n\nSelon les traditions, cette lotion est utilisée diluée lors de rituels d'influence pour imposer sa volonté et obtenir un 'oui' là où il y avait un doute. Il est recommandé de la diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "'Who Wants, Who Doesn't' Lotion is an essence of persuasion and will. It is used to influence the undecided, force a decision in your favor, and bend the will of others to your desires, whether the person wants it or not.\n\nAccording to traditions, this lotion is used diluted during influence rituals to impose one's will and obtain a 'yes' where there was doubt. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    },
    {
        id: 'lotion-32',
        name: "Lotion Doudou Retourné",
        price: 12000,
        image: 'https://images.unsplash.com/photo-1563200782-b78cb472300b?auto=format&fit=crop&q=80&w=1000',
        descFr: "La Lotion Doudou Retourné est un classique du retour d'affection. Elle est spécifiquement élaborée pour raviver les sentiments d'un partenaire distant, stopper l'infidélité et 'retourner' l'être aimé vers le foyer conjugal avec passion.\n\nSelon les traditions, Doudou Retourné est utilisé dilué dans l'eau de bain ou pour parfumer le linge de lit afin de resserrer les liens amoureux et capturer le cœur. Il est recommandé de le diluer avant chaque utilisation et de l'utiliser avec précaution. Ne pas avaler. Ne pas appliquer sur la peau.",
        descEn: "Returned Sweetheart Lotion (Doudou Retourné) is a classic for returning affection. It is specifically developed to revive the feelings of a distant partner, stop infidelity, and 'return' the loved one to the marital home with passion.\n\nAccording to traditions, Returned Sweetheart is used diluted in bath water or to perfume bed linen to tighten love bonds and capture the heart. It is recommended to dilute it before each use and to use it with caution. Do not swallow. Do not apply to skin."
    }
];

// Liste des livres statiques
const BOOKS_DATA = [
    {
        id: 'lib-1',
        name: 'Père Riche, Père Pauvre',
        author: 'Robert T. Kiyosaki',
        price: 22.00,
        image: 'https://covers.openlibrary.org/b/isbn/9782892259551-L.jpg',
        descFr: "Ce livre brise le mythe selon lequel il faut gagner beaucoup d'argent pour devenir riche. Il remet en question cette croyance populaire et explique ce qu'il faut vraiment enseigner aux enfants sur l'argent pour leur réussite financière future.",
        descEn: "This book explodes the myth that you need to earn a high income to become rich. It challenges the belief that your house is an asset and defines once and for all what an asset and a liability are."
    },
    {
        id: 'lib-2',
        name: 'Réfléchissez et devenez riche',
        author: 'Napoleon Hill',
        price: 18.50,
        image: 'https://covers.openlibrary.org/b/isbn/9782290032549-L.jpg',
        descFr: "Le fruit d'une étude de vingt années sur les hommes les plus riches de leur époque. Napoleon Hill vous livre 13 principes universels pour atteindre la richesse et la réussite personnelle.",
        descEn: "The result of twenty years of study of the richest men of their time. Napoleon Hill gives you 13 universal principles to achieve wealth and personal success."
    },
    {
        id: 'lib-3',
        name: "L'homme est le reflet de ses pensées",
        author: 'James Allen',
        price: 12.00,
        image: 'https://m.media-amazon.com/images/I/71wE6-jBf2L._AC_UF1000,1000_QL80_.jpg',
        descFr: "Un classique intemporel qui explique comment nos pensées façonnent notre personnalité, nos circonstances et notre destin. Changez vos pensées et vous changerez votre vie.",
        descEn: "A timeless classic explaining how our thoughts shape our character, circumstances, and destiny. Change your thoughts and you change your life."
    },
    {
        id: 'lib-4',
        name: 'Les 48 lois du pouvoir',
        author: 'Robert Greene',
        price: 24.90,
        image: 'https://covers.openlibrary.org/b/isbn/9782848993240-L.jpg',
        descFr: "Amoral, intelligent, impitoyable et captivant, cet ouvrage condense trois mille ans d'histoire du pouvoir en quarante-huit lois pour réussir, se défendre ou simplement comprendre les règles du jeu.",
        descEn: "Amoral, cunning, ruthless, and instructive, this book synthesizes three thousand years of the history of power into forty-eight laws to help you achieve success, defend yourself, or simply understand the game."
    },
    {
        id: 'lib-5',
        name: 'Le plus grand vendeur du monde',
        author: 'Og Mandino',
        price: 14.50,
        image: 'https://covers.openlibrary.org/b/isbn/9782890747449-L.jpg',
        descFr: "Un livre inspirant qui raconte l'histoire d'Hafid, un pauvre gardien de chameaux qui devient riche grâce à dix rouleaux anciens contenant la sagesse nécessaire pour transformer sa vie.",
        descEn: "An inspiring book telling the story of Hafid, a poor camel boy who achieves a life of abundance through ten ancient scrolls containing the wisdom needed to transform his life."
    },
    {
        id: 'lib-6',
        name: 'Le plus grand miracle du monde',
        author: 'Og Mandino',
        price: 15.00,
        image: 'https://m.media-amazon.com/images/I/51r+fK+2TXL._AC_UF1000,1000_QL80_.jpg',
        descFr: "La suite spirituelle du 'Plus grand vendeur du monde'. Ce livre révèle le 'Mémorandum de Dieu', un message puissant pour redécouvrir votre estime de soi et votre potentiel divin.",
        descEn: "The spiritual sequel to 'The Greatest Salesman in the World'. This book reveals the 'God Memorandum', a powerful message to rediscover your self-worth and divine potential."
    },
    {
        id: 'lib-7',
        name: 'Le Mémorandum de Dieu',
        author: 'Og Mandino',
        price: 13.00,
        image: 'https://images-na.ssl-images-amazon.com/images/I/61Nl-P0u9BL.jpg',
        descFr: "Un petit livre mais un grand message. Il s'agit du texte intégral du mémorandum trouvé dans 'Le plus grand miracle du monde', un guide pour une vie épanouie.",
        descEn: "A small book but a great message. This is the full text of the memorandum found in 'The Greatest Miracle in the World', a guide to a fulfilled life."
    },
    {
        id: 'lib-8',
        name: 'Exploitez la puissance de votre subconscient',
        author: 'Dr. Joseph Murphy',
        price: 16.90,
        image: 'https://covers.openlibrary.org/b/isbn/9782761901819-L.jpg',
        descFr: "Découvrez comment vos schémas de pensée habituels façonnent votre destinée et comment vous pouvez rediriger cette énergie pour créer la vie que vous désirez.",
        descEn: "Discover how your habitual thought patterns shape your destiny and how you can redirect this energy to create the life you desire."
    },
    {
        id: 'lib-9',
        name: 'Le Secret',
        author: 'Rhonda Byrne',
        price: 19.95,
        image: 'https://covers.openlibrary.org/b/isbn/9782922405460-L.jpg',
        descFr: "Ce livre révèle la loi de l'attraction. Des fragments d'un grand secret ont été trouvés dans les traditions orales, la littérature, les religions et les philosophies à travers les siècles.",
        descEn: "This book reveals the Law of Attraction. Fragments of a Great Secret have been found in the oral traditions, in literature, in religions and philosophies throughout the centuries."
    },
    {
        id: 'lib-10',
        name: 'L\'Alchimiste',
        author: 'Paulo Coelho',
        price: 12.50,
        image: 'https://covers.openlibrary.org/b/isbn/9782290004447-L.jpg',
        descFr: "Un conte philosophique qui nous invite à écouter notre cœur, à lire les signes du destin et, par-dessus tout, à aller au bout de nos rêves.",
        descEn: "A philosophical tale that invites us to listen to our hearts, read the signs of destiny, and, above all, follow our dreams."
    },
    {
        id: 'lib-11',
        name: 'Les Quatre Accords Toltèques',
        author: 'Don Miguel Ruiz',
        price: 11.00,
        image: 'https://covers.openlibrary.org/b/isbn/9782883532298-L.jpg',
        descFr: "Révèle la source des croyances limitatrices qui nous privent de joie. Quatre accords simples pour transformer rapidement votre vie en une expérience de liberté.",
        descEn: "Reveals the source of self-limiting beliefs that rob us of joy. Four simple agreements to rapidly transform your life into an experience of freedom."
    },
    {
        id: 'lib-12',
        name: 'Le Pouvoir du moment présent',
        author: 'Eckhart Tolle',
        price: 14.00,
        image: 'https://covers.openlibrary.org/b/isbn/9782290020201-L.jpg',
        descFr: "Un guide d'éveil spirituel. Pour accéder au pouvoir du moment présent, il faut laisser derrière soi son esprit analytique et son faux moi, l'ego.",
        descEn: "A guide to spiritual enlightenment. To access the power of the Now, we need to leave our analytical mind and its false created self, the ego, behind."
    },
    {
        id: 'lib-13',
        name: 'Comment se faire des amis',
        author: 'Dale Carnegie',
        price: 13.50,
        image: 'https://covers.openlibrary.org/b/isbn/9782253004347-L.jpg',
        descFr: "Le livre de référence pour améliorer vos relations humaines, développer votre influence et votre leadership.",
        descEn: "The benchmark book for improving your human relations, developing your influence and leadership."
    },
    {
        id: 'lib-14',
        name: 'La Prophétie des Andes',
        author: 'James Redfield',
        price: 15.00,
        image: 'https://covers.openlibrary.org/b/isbn/9782290336692-L.jpg',
        descFr: "Un roman d'aventure initiatique qui révèle neuf clés pour comprendre le destin et donner un sens à sa vie à travers une nouvelle vision spirituelle.",
        descEn: "An initiatory adventure novel that reveals nine keys to understanding destiny and giving meaning to life through a new spiritual vision."
    },
    {
        id: 'lib-15',
        name: 'Miracle Morning',
        author: 'Hal Elrod',
        price: 16.00,
        image: 'https://covers.openlibrary.org/b/isbn/9782754084727-L.jpg',
        descFr: "Offrez-vous un supplément de vie en vous levant plus tôt ! Une méthode simple pour améliorer tous les aspects de votre vie.",
        descEn: "Give yourself a life supplement by waking up earlier! A simple method to improve all aspects of your life."
    },
    {
        id: 'lib-16',
        name: 'L\'homme le plus riche de Babylone',
        author: 'George S. Clason',
        price: 11.50,
        image: 'https://covers.openlibrary.org/b/isbn/9782922405002-L.jpg',
        descFr: "À travers des paraboles situées dans l'antique Babylone, ce livre délivre des conseils financiers intemporels sur l'épargne et l'investissement.",
        descEn: "Through parables set in ancient Babylon, this book delivers timeless financial advice on saving and investing."
    },
    {
        id: 'lib-17',
        name: 'La Magie de voir grand',
        author: 'David J. Schwartz',
        price: 17.00,
        image: 'https://images-na.ssl-images-amazon.com/images/I/71Yy3gW0RPL.jpg',
        descFr: "Nul besoin d'être un intellectuel ou d'avoir un talent inné pour réussir. Ce livre vous donne les méthodes pour changer votre vie en changeant votre pensée.",
        descEn: "No need to be an intellectual or have innate talent to succeed. This book gives you the methods to change your life by changing your thinking."
    },
    {
        id: 'lib-18',
        name: 'Les 7 habitudes de ceux qui réalisent tout',
        author: 'Stephen R. Covey',
        price: 21.00,
        image: 'https://covers.openlibrary.org/b/isbn/9782290352524-L.jpg',
        descFr: "Un ouvrage puissant sur le leadership personnel et l'efficacité, basé sur des principes d'équité, d'intégrité et de dignité humaine.",
        descEn: "A powerful book on personal leadership and effectiveness, based on principles of fairness, integrity, and human dignity."
    },
    {
        id: 'lib-19',
        name: 'Le Moine qui vendit sa Ferrari',
        author: 'Robin Sharma',
        price: 14.50,
        image: 'https://covers.openlibrary.org/b/isbn/9782290348398-L.jpg',
        descFr: "Une fable spirituelle sur la façon de réaliser ses rêves et d'accomplir sa destinée, nous apprenant à valoriser le temps et nos relations.",
        descEn: "A spiritual fable about fulfilling your dreams and reaching your destiny, teaching us to value time and our relationships."
    },
    {
        id: 'lib-20',
        name: 'Ne les motivez pas, allumez-les !',
        author: 'Michel Poulaert',
        price: 19.00,
        image: 'https://m.media-amazon.com/images/I/61X-jC+lI0L._SL1360_.jpg',
        descFr: "Oubliez la motivation 'bâton-carotte'. Ce livre propose une approche nouvelle pour inspirer et engager vos équipes ou vous-même de l'intérieur.",
        descEn: "Forget 'carrot-and-stick' motivation. This book offers a new approach to inspire and engage your teams or yourself from within."
    },
    {
        id: 'lib-21',
        name: 'Sainte Bible',
        author: 'Louis Segond',
        price: 25.00,
        image: 'https://m.media-amazon.com/images/I/71a+67t592L._AC_UF1000,1000_QL80_.jpg',
        descFr: "Les Écritures Saintes, source inépuisable de sagesse, de prophéties et d'enseignements spirituels pour des milliards de croyants.",
        descEn: "The Holy Scriptures, an inexhaustible source of wisdom, prophecy, and spiritual teachings for billions of believers."
    },
    {
        id: 'lib-22',
        name: 'Enchiridion',
        author: 'Pape Léon III',
        price: 18.00,
        image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=1000&auto=format&fit=crop',
        descFr: "Un recueil d'oraisons et de prières mystiques attribué au Pape Léon III, offert à Charlemagne pour sa protection divine.",
        descEn: "A collection of orisons and mystical prayers attributed to Pope Leo III, gifted to Charlemagne for divine protection."
    },
    {
        id: 'lib-23',
        name: 'Les 151 Psaumes de David',
        author: 'Tradition Biblique',
        price: 12.00,
        image: 'https://m.media-amazon.com/images/I/7161+o9Z7EL._AC_UF1000,1000_QL80_.jpg',
        descFr: "Le livre des louanges. Chaque psaume possède une vertu spirituelle spécifique pour la protection, la guérison et l'élévation de l'âme.",
        descEn: "The book of praises. Each psalm possesses a specific spiritual virtue for protection, healing, and soul elevation."
    },
    {
        id: 'lib-24',
        name: 'Le Livre de la Flamme Violette',
        author: 'Comte de Saint-Germain',
        price: 16.50,
        image: 'https://m.media-amazon.com/images/I/51wXk-i-pPL.jpg',
        descFr: "Découvrez le pouvoir de la transmutation alchimique par la Flamme Violette, pour purifier le karma et accélérer votre évolution spirituelle.",
        descEn: "Discover the power of alchemical transmutation through the Violet Flame, to purify karma and accelerate your spiritual evolution."
    },
    {
        id: 'lib-25',
        name: 'Le Christ Revient',
        author: 'Anonyme (Lettres)',
        price: 22.00,
        image: 'https://m.media-amazon.com/images/I/41-v8aK3v5L.jpg',
        descFr: "Ces lettres se présentent comme dictées par le Christ pour rectifier les interprétations de ses enseignements et révéler la vérité de l'existence.",
        descEn: "These letters present themselves as dictated by Christ to rectify interpretations of his teachings and reveal the truth of existence."
    },
    {
        id: 'lib-26',
        name: 'La Lumière sur le Royaume',
        author: 'Alexandre Moryason',
        price: 35.00,
        image: 'https://m.media-amazon.com/images/I/51Q-w2+e5CL._AC_UF1000,1000_QL80_.jpg',
        descFr: "Un guide pratique de haute théurgie et de magie sacrée, pour ceux qui cherchent la voie de l'illumination et de la pratique occulte sérieuse.",
        descEn: "A practical guide to high theurgy and sacred magic, for those seeking the path of enlightenment and serious occult practice."
    },
    {
        id: 'lib-27',
        name: 'Le Kybalion',
        author: 'Trois Initiés',
        price: 14.00,
        image: 'https://covers.openlibrary.org/b/isbn/9782844545689-L.jpg',
        descFr: "Étude sur la philosophie hermétique de l'ancienne Égypte et de la Grèce. 'Tout est Esprit ; l'Univers est Mental.'",
        descEn: "A study of the Hermetic philosophy of ancient Egypt and Greece. 'All is Mind; The Universe is Mental.'"
    },
    {
        id: 'lib-28',
        name: 'Le Guerrier Pacifique',
        author: 'Dan Millman',
        price: 15.50,
        image: 'https://covers.openlibrary.org/b/isbn/9782290333332-L.jpg',
        descFr: "Le voyage d'un champion de gymnastique guidé par un vieux maître spirituel, Socrate, vers la découverte que la véritable force est intérieure.",
        descEn: "The journey of a champion gymnast guided by an old spiritual master, Socrates, to the discovery that true strength is inner."
    },
    {
        id: 'lib-29',
        name: 'Les 5 blessures qui empêchent d\'être soi-même',
        author: 'Lise Bourbeau',
        price: 16.00,
        image: 'https://covers.openlibrary.org/b/isbn/9782266229486-L.jpg',
        descFr: "Rejet, abandon, humiliation, trahison et injustice. Apprenez à identifier ces blessures et à entamer votre processus de guérison.",
        descEn: "Rejection, abandonment, humiliation, betrayal, and injustice. Learn to identify these wounds and begin your healing process."
    },
    {
        id: 'lib-30',
        name: 'Transurfing',
        author: 'Vadim Zeland',
        price: 24.00,
        image: 'https://m.media-amazon.com/images/I/51e+Yt2R+uL.jpg',
        descFr: "Une technique révolutionnaire de gestion de la réalité. Apprenez à glisser sur les lignes de vie pour choisir la variante de réalité qui vous convient.",
        descEn: "A revolutionary reality management technique. Learn to surf lifelines to choose the reality variant that suits you."
    },
    {
        id: 'lib-31',
        name: 'La Clé de la Maîtrise',
        author: 'Charles F. Haanel',
        price: 18.00,
        image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop',
        descFr: "L'ouvrage qui a inspiré 'Le Secret'. Un système complet de développement mental pour libérer votre potentiel créatif.",
        descEn: "The book that inspired 'The Secret'. A complete system of mental development to unleash your creative potential."
    },
    {
        id: 'lib-32',
        name: 'Le Livre des Esprits',
        author: 'Allan Kardec',
        price: 13.00,
        image: 'https://covers.openlibrary.org/b/isbn/9782290343249-L.jpg',
        descFr: "Le fondement du spiritisme. Contient les principes de la doctrine spirite sur l'immortalité de l'âme et la nature des esprits.",
        descEn: "The foundation of Spiritism. Contains the principles of the spiritist doctrine on the immortality of the soul and the nature of spirits."
    },
    {
        id: 'lib-33',
        name: 'Le Livre des Médiums',
        author: 'Allan Kardec',
        price: 13.00,
        image: 'https://covers.openlibrary.org/b/isbn/9782290033195-L.jpg',
        descFr: "Guide des médiums et des évocateurs, contenant l'enseignement spécial des esprits sur la théorie de tous les genres de manifestations.",
        descEn: "Guide for mediums and evocators, containing the special teaching of spirits on the theory of all kinds of manifestations."
    },
    {
        id: 'lib-34',
        name: 'Dogme et Rituel de la Haute Magie',
        author: 'Eliphas Lévi',
        price: 28.00,
        image: 'https://m.media-amazon.com/images/I/81hD0V+a6WL._AC_UF1000,1000_QL80_.jpg',
        descFr: "L'œuvre magistrale de l'occultisme français du XIXe siècle, réunissant la théorie (Dogme) et la pratique (Rituel) des sciences magiques.",
        descEn: "The masterwork of 19th-century French occultism, uniting the theory (Dogma) and practice (Ritual) of magical sciences."
    },
    {
        id: 'lib-35',
        name: 'Traité de Magie Pratique',
        author: 'Papus',
        price: 30.00,
        image: 'https://m.media-amazon.com/images/I/71X8k+p+uZL._AC_UF1000,1000_QL80_.jpg',
        descFr: "Un ouvrage dense et complet sur l'application des forces occultes, écrit par l'une des figures majeures du martinisme.",
        descEn: "A dense and complete work on the application of occult forces, written by one of the major figures of Martinism."
    },
    {
        id: 'lib-36',
        name: 'Le Grand Secret',
        author: 'Maurice Maeterlinck',
        price: 15.00,
        image: 'https://images.unsplash.com/photo-1519791883288-dc8bd696e667?q=80&w=1000&auto=format&fit=crop',
        descFr: "Une exploration des origines de l'occultisme à travers les âges, de l'Inde à l'Égypte, cherchant l'unité derrière les mystères.",
        descEn: "An exploration of the origins of occultism through the ages, from India to Egypt, seeking the unity behind the mysteries."
    },
    {
        id: 'lib-37',
        name: 'La Voie du Tarot',
        author: 'Alexandro Jodorowsky',
        price: 22.00,
        image: 'https://covers.openlibrary.org/b/isbn/9782226151917-L.jpg',
        descFr: "Plus qu'un livre sur la divination, une bible pour comprendre la structure psychologique et spirituelle du Tarot de Marseille.",
        descEn: "More than a book on divination, a bible to understand the psychological and spiritual structure of the Tarot de Marseille."
    },
    {
        id: 'lib-38',
        name: 'Femmes qui courent avec les loups',
        author: 'Clarissa Pinkola Estés',
        price: 24.00,
        image: 'https://covers.openlibrary.org/b/isbn/9782253147853-L.jpg',
        descFr: "Une analyse jungienne des mythes et contes de fées pour aider les femmes à renouer avec leur nature sauvage et instinctive.",
        descEn: "A Jungian analysis of myths and fairy tales to help women reconnect with their wild and instinctive nature."
    },
    {
        id: 'lib-39',
        name: 'Le Prophète',
        author: 'Khalil Gibran',
        price: 10.00,
        image: 'https://covers.openlibrary.org/b/isbn/9782253007133-L.jpg',
        descFr: "Un chef-d'œuvre de poésie spirituelle. Almustafa partage sa sagesse sur l'amour, le travail, la joie et la mort avant de quitter la cité d'Orphalese.",
        descEn: "A masterpiece of spiritual poetry. Almustafa shares his wisdom on love, work, joy, and death before leaving the city of Orphalese."
    },
    {
        id: 'lib-40',
        name: 'Conversations avec Dieu',
        author: 'Neale Donald Walsch',
        price: 18.00,
        image: 'https://covers.openlibrary.org/b/isbn/9782290338047-L.jpg',
        descFr: "Le dialogue inspirant d'un homme désespéré qui pose ses questions à Dieu et reçoit des réponses sur la vie, l'amour et l'univers.",
        descEn: "The inspiring dialogue of a desperate man who asks his questions to God and receives answers about life, love, and the universe."
    },
    {
        id: 'lib-41',
        name: 'Clavicules de Salomon',
        author: 'Salomon (Attribué)',
        price: 26.00,
        image: 'https://m.media-amazon.com/images/I/81+X3+z+e6L._AC_UF1000,1000_QL80_.jpg',
        descFr: "Le grimoire magique par excellence. Il contient les secrets des talismans, des pentacles et des invocations.",
        descEn: "The magical grimoire par excellence. It contains the secrets of talismans, pentacles, and invocations."
    }
];

// Liste des pierres statiques
const STONES_DATA = [
    {
        id: 'pierre-1',
        nameFr: 'Améthyste',
        nameEn: 'Amethyst',
        price: 12.00,
        image: 'https://images.unsplash.com/photo-1569395231737-14ae3b2b8045?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre de la sagesse et de l'humilité. L'améthyste favorise l'élévation spirituelle, la concentration et la méditation. Elle apaise les angoisses et les colères, favorise la créativité et aide à combattre les dépendances. Idéale pour purifier l'atmosphère d'une pièce.",
        descEn: "Stone of wisdom and humility. Amethyst promotes spiritual elevation, concentration, and meditation. It soothes anxiety and anger, promotes creativity and helps fight addictions. Ideal for purifying the atmosphere of a room."
    },
    {
        id: 'pierre-2',
        nameFr: 'Œil de Tigre',
        nameEn: 'Tiger\'s Eye',
        price: 10.00,
        image: 'https://images.unsplash.com/photo-1596556108139-447087754316?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre de protection par excellence, l'Œil de Tigre agit comme un miroir en renvoyant les énergies négatives vers leur émetteur. Elle apporte confiance en soi, courage et énergie, et aide à atteindre ses objectifs en débloquant les barrières émotionnelles.",
        descEn: "A stone of protection par excellence, Tiger's Eye acts as a mirror by sending negative energies back to their sender. It brings self-confidence, courage and energy, and helps achieve goals by unlocking emotional barriers."
    },
    {
        id: 'pierre-3',
        nameFr: 'Onyx Noir',
        nameEn: 'Black Onyx',
        price: 9.00,
        image: 'https://images.unsplash.com/photo-1615486511484-92e172cc416d?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre d'ancrage et de stabilité. L'Onyx noir confère de la force et du soutien dans les moments difficiles. Elle aide à garder le contrôle de soi, favorise le sens des responsabilités et repousse les énergies négatives.",
        descEn: "Stone of grounding and stability. Black Onyx provides strength and support in difficult times. It helps maintain self-control, promotes a sense of responsibility and repels negative energies."
    },
    {
        id: 'pierre-4',
        nameFr: 'Agate',
        nameEn: 'Agate',
        price: 8.50,
        image: 'https://images.unsplash.com/photo-1590422207901-447d6d5eb703?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre d'équilibre et d'harmonie. L'Agate apaise l'environnement, calme les angoisses et harmonise le yin et le yang. Elle est réputée pour attirer la chance et favoriser la stabilité émotionnelle.",
        descEn: "Stone of balance and harmony. Agate soothes the environment, calms anxieties and harmonizes yin and yang. It is known to attract luck and promote emotional stability."
    },
    {
        id: 'pierre-5',
        nameFr: 'Quartz Rose',
        nameEn: 'Rose Quartz',
        price: 11.00,
        image: 'https://images.unsplash.com/photo-1591185283437-013df8db374b?auto=format&fit=crop&q=80&w=1000',
        descFr: "La pierre de l'amour inconditionnel et de la paix infinie. Le Quartz Rose guérit les blessures affectives, apporte tendresse et douceur. Il favorise l'amour de soi, l'amitié et la paix intérieure. Indispensable pour le chakra du cœur.",
        descEn: "The stone of unconditional love and infinite peace. Rose Quartz heals emotional wounds, brings tenderness and gentleness. It promotes self-love, friendship and inner peace. Essential for the heart chakra."
    },
    {
        id: 'pierre-6',
        nameFr: 'Labradorite',
        nameEn: 'Labradorite',
        price: 14.00,
        image: 'https://images.unsplash.com/photo-1596950274175-19943398935a?auto=format&fit=crop&q=80&w=1000',
        descFr: "La pierre des thérapeutes et de la protection. La Labradorite agit comme un bouclier en absorbant les énergies négatives d'autrui pour protéger son porteur. Elle stimule également l'intuition et les dons psychiques.",
        descEn: "The stone of therapists and protection. Labradorite acts as a shield by absorbing negative energies from others to protect its wearer. It also stimulates intuition and psychic gifts."
    },
    {
        id: 'pierre-7',
        nameFr: 'Lapis Lazuli',
        nameEn: 'Lapis Lazuli',
        price: 16.00,
        image: 'https://images.unsplash.com/photo-1628189856338-89c0b021d746?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre de la communication et de la vérité. Le Lapis Lazuli stimule l'intelligence, la créativité et la finesse d'esprit. Il favorise l'expression de ses sentiments et de sa vérité intérieure. Lié au chakra de la gorge et du troisième œil.",
        descEn: "Stone of communication and truth. Lapis Lazuli stimulates intelligence, creativity and finesse of mind. It promotes the expression of one's feelings and inner truth. Linked to the throat and third eye chakras."
    },
    {
        id: 'pierre-8',
        nameFr: 'Cristal de Roche',
        nameEn: 'Clear Quartz',
        price: 10.00,
        image: 'https://images.unsplash.com/photo-1566671079339-c56a8775691c?auto=format&fit=crop&q=80&w=1000',
        descFr: "Le maître guérisseur. Le Cristal de Roche est un amplificateur énergétique puissant. Il peut être programmé pour n'importe quel but, purifie l'aura, aligne les chakras et amplifie les propriétés des autres pierres.",
        descEn: "The master healer. Clear Quartz is a powerful energy amplifier. It can be programmed for any purpose, purifies the aura, aligns the chakras and amplifies the properties of other stones."
    },
    {
        id: 'pierre-9',
        nameFr: 'Citrine',
        nameEn: 'Citrine',
        price: 13.00,
        image: 'https://images.unsplash.com/photo-1629199321305-6490656a84c8?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre de l'abondance et de la joie. La Citrine est une pierre solaire qui réchauffe, nettoie et régénère. Elle attire la richesse, la prospérité et la réussite. Elle favorise la confiance en soi et l'optimisme.",
        descEn: "Stone of abundance and joy. Citrine is a solar stone that warms, cleanses and regenerates. It attracts wealth, prosperity and success. It promotes self-confidence and optimism."
    },
    {
        id: 'pierre-10',
        nameFr: 'Cornaline',
        nameEn: 'Carnelian',
        price: 9.50,
        image: 'https://images.unsplash.com/photo-1596481778735-866417d4745e?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre de la vitalité et de la créativité. La Cornaline ancre dans la réalité présente, stabilise, restaure la vitalité et la motivation. Elle stimule la créativité et dissipe la peur de la mort. Excellente pour le chakra sacré.",
        descEn: "Stone of vitality and creativity. Carnelian grounds in the present reality, stabilizes, restores vitality and motivation. It stimulates creativity and dispels the fear of death. Excellent for the sacral chakra."
    },
    {
        id: 'pierre-11',
        nameFr: 'Aventurine Verte',
        nameEn: 'Green Aventurine',
        price: 8.00,
        image: 'https://images.unsplash.com/photo-1600778338950-67c4f1c107c1?auto=format&fit=crop&q=80&w=1000',
        descFr: "La pierre de la chance et de l'opportunité. L'Aventurine verte absorbe les ondes électromagnétiques, apaise les émotions et renforce le self-control. Elle est idéale pour attirer la prospérité et calmer les colères.",
        descEn: "The stone of luck and opportunity. Green Aventurine absorbs electromagnetic waves, soothes emotions and strengthens self-control. It is ideal for attracting prosperity and calming anger."
    },
    {
        id: 'pierre-12',
        nameFr: 'Sodalite',
        nameEn: 'Sodalite',
        price: 9.00,
        image: 'https://images.unsplash.com/photo-1594242270908-011242306d88?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre de la logique et de la rationalité. La Sodalite instille une soif de vérité et une envie idéaliste, permettant de rester fidèle à soi-même. Elle favorise la pensée rationnelle, l'objectivité et l'intuition.",
        descEn: "Stone of logic and rationality. Sodalite instills a thirst for truth and an idealistic urge, allowing one to remain true to oneself. It promotes rational thought, objectivity and intuition."
    },
    {
        id: 'pierre-13',
        nameFr: 'Pierre de Lune',
        nameEn: 'Moonstone',
        price: 15.00,
        image: 'https://images.unsplash.com/photo-1627993072337-3770460c58e1?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre de la féminité et de l'intuition. La Pierre de Lune est liée aux cycles lunaires, elle apaise les émotions, favorise les rêves lucides et développe l'intuition. Elle est bénéfique pour la fécondité et l'équilibre hormonal.",
        descEn: "Stone of femininity and intuition. Moonstone is linked to lunar cycles, it soothes emotions, promotes lucid dreams and develops intuition. It is beneficial for fertility and hormonal balance."
    },
    {
        id: 'pierre-14',
        nameFr: 'Jaspe Rouge',
        nameEn: 'Red Jasper',
        price: 8.00,
        image: 'https://images.unsplash.com/photo-1610446700813-2d259c833215?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre de force et d'ancrage. Le Jaspe Rouge stimule l'énergie vitale, apporte courage et dynamisme. Il aide à la prise de décision rapide et soutient durant les périodes de stress ou de conflit.",
        descEn: "Stone of strength and grounding. Red Jasper stimulates vital energy, brings courage and dynamism. It helps with quick decision making and supports during times of stress or conflict."
    },
    {
        id: 'pierre-15',
        nameFr: 'Amazonite',
        nameEn: 'Amazonite',
        price: 11.50,
        image: 'https://images.unsplash.com/photo-1590422207399-6f91d8481232?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre de la tendresse et de la sincérité. L'Amazonite apaise les traumatismes émotionnels, allège l'inquiétude et la peur. Elle favorise la communication affectueuse et filtre les informations passant par le cerveau.",
        descEn: "Stone of tenderness and sincerity. Amazonite soothes emotional trauma, alleviates worry and fear. It promotes affectionate communication and filters information passing through the brain."
    },
    {
        id: 'pierre-16',
        nameFr: 'Tourmaline Noire',
        nameEn: 'Black Tourmaline',
        price: 13.00,
        image: 'https://images.unsplash.com/photo-1596700593466-9e96e0018597?auto=format&fit=crop&q=80&w=1000',
        descFr: "Protection électromagnétique puissante. La Tourmaline Noire protège contre les ondes des téléphones et ordinateurs. C'est une excellente pierre d'ancrage qui purifie les chakras et transforme l'énergie dense en une vibration plus légère.",
        descEn: "Powerful electromagnetic protection. Black Tourmaline protects against waves from phones and computers. It is an excellent grounding stone that purifies the chakras and transforms dense energy into a lighter vibration."
    },
    {
        id: 'pierre-17',
        nameFr: 'Malachite',
        nameEn: 'Malachite',
        price: 18.00,
        image: 'https://images.unsplash.com/photo-1593021946050-25e407886498?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre de transformation et de guérison. La Malachite absorbe les énergies négatives et les polluants. Elle ouvre le cœur à l'amour inconditionnel et encourage la prise de risque et le changement. (Attention : ne pas utiliser en élixir).",
        descEn: "Stone of transformation and healing. Malachite absorbs negative energies and pollutants. It opens the heart to unconditional love and encourages risk-taking and change. (Caution: do not use as an elixir)."
    },
    {
        id: 'pierre-18',
        nameFr: 'Obsidienne Noire',
        nameEn: 'Black Obsidian',
        price: 12.00,
        image: 'https://images.unsplash.com/photo-1601391699990-28564e9e0231?auto=format&fit=crop&q=80&w=1000',
        descFr: "Bouclier protecteur puissant. L'Obsidienne est une pierre de vérité sans concession. Elle expose les défauts, les faiblesses et les blocages. Elle protège contre la négativité et ancre l'âme dans l'incarnation. À utiliser avec respect.",
        descEn: "Powerful protective shield. Obsidian is a stone of uncompromising truth. It exposes flaws, weaknesses and blockages. It protects against negativity and grounds the soul in incarnation. Use with respect."
    },
    {
        id: 'pierre-19',
        nameFr: 'Hématite',
        nameEn: 'Hematite',
        price: 7.50,
        image: 'https://images.unsplash.com/photo-1615485925763-867862889095?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre du sang et du courage. L'Hématite harmonise le mental, le corps et l'esprit. Elle dissipe la négativité et empêche les énergies négatives de pénétrer dans l'aura. Elle renforce la volonté et la confiance.",
        descEn: "Stone of blood and courage. Hematite harmonizes the mind, body and spirit. It dispels negativity and prevents negative energies from entering the aura. It strengthens will and confidence."
    },
    {
        id: 'pierre-20',
        nameFr: 'Fluorite',
        nameEn: 'Fluorite',
        price: 11.00,
        image: 'https://images.unsplash.com/photo-1605389657476-46c53c44c502?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre de la concentration et de l'ordre. La Fluorite est excellente pour l'apprentissage et la mémorisation. Elle stabilise l'aura, purifie et réorganise tout ce qui n'est pas harmonieux dans le corps.",
        descEn: "Stone of concentration and order. Fluorite is excellent for learning and memorization. It stabilizes the aura, purifies and reorganizes anything that is not harmonious within the body."
    },
    {
        id: 'pierre-21',
        nameFr: 'Aigue-marine',
        nameEn: 'Aquamarine',
        price: 17.00,
        image: 'https://images.unsplash.com/photo-1608226068222-1d582c00c732?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre du courage et de la mer. L'Aigue-marine apaise le mental et réduit le stress. Elle favorise l'expression personnelle, clarifie la perception et aiguise l'intellect. Protectrice des voyageurs.",
        descEn: "Stone of courage and the sea. Aquamarine soothes the mind and reduces stress. It promotes self-expression, clarifies perception and sharpens the intellect. Protector of travelers."
    },
    {
        id: 'pierre-22',
        nameFr: 'Grenat',
        nameEn: 'Garnet',
        price: 14.00,
        image: 'https://images.unsplash.com/photo-1603561334651-789230538883?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre d'énergie et de passion. Le Grenat régénère le corps, stimule le métabolisme et purifie les chakras. Il inspire amour et dévotion, fortifie l'instinct de survie et apporte courage et espoir.",
        descEn: "Stone of energy and passion. Garnet regenerates the body, stimulates metabolism and purifies chakras. It inspires love and devotion, strengthens the survival instinct and brings courage and hope."
    },
    {
        id: 'pierre-23',
        nameFr: 'Pierre de Soleil',
        nameEn: 'Sunstone',
        price: 16.00,
        image: 'https://images.unsplash.com/photo-1596556108169-4258414434e0?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre de lumière et d'optimisme. La Pierre de Soleil dissipe la mélancolie, favorise la bonne humeur et la vitalité. Elle encourage l'indépendance, l'originalité et permet de se libérer des complexes.",
        descEn: "Stone of light and optimism. Sunstone dispels melancholy, promotes good mood and vitality. It encourages independence, originality and helps to break free from complexes."
    },
    {
        id: 'pierre-24',
        nameFr: 'Turquoise',
        nameEn: 'Turquoise',
        price: 19.00,
        image: 'https://images.unsplash.com/photo-1604921966030-a8850702d733?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre de purification et de voyage. La Turquoise est un talisman de protection physique. Elle favorise l'accord spirituel, améliore la communication et apaise l'esprit tout en stimulant le corps.",
        descEn: "Stone of purification and travel. Turquoise is a talisman of physical protection. It promotes spiritual attunement, enhances communication and soothes the mind while stimulating the body."
    },
    {
        id: 'pierre-25',
        nameFr: 'Rhodonite',
        nameEn: 'Rhodonite',
        price: 11.00,
        image: 'https://images.unsplash.com/photo-1605389657613-3331572c672b?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre de la guérison émotionnelle. La Rhodonite équilibre les émotions, nourrit l'amour et encourage la fraternité humaine. Elle aide à guérir les blessures et les cicatrices du passé, transformant les émotions douloureuses.",
        descEn: "Stone of emotional healing. Rhodonite balances emotions, nurtures love and encourages human brotherhood. It helps heal wounds and scars of the past, transforming painful emotions."
    },
    {
        id: 'pierre-26',
        nameFr: 'Calcédoine Bleue',
        nameEn: 'Blue Chalcedony',
        price: 10.00,
        image: 'https://images.unsplash.com/photo-1596700593677-4b7754316314?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre de la douceur et de l'expression. La Calcédoine absorbe l'énergie négative et la dissipe. Elle harmonise le mental, le corps et les émotions, et favorise la bienveillance et la générosité.",
        descEn: "Stone of gentleness and expression. Chalcedony absorbs negative energy and dissipates it. It harmonizes the mind, body and emotions, and promotes benevolence and generosity."
    },
    {
        id: 'pierre-27',
        nameFr: 'Jade',
        nameEn: 'Jade',
        price: 13.50,
        image: 'https://images.unsplash.com/photo-1596700593466-9e96e0018597?auto=format&fit=crop&q=80&w=1000',
        descFr: "Symbole de pureté et de sérénité. Le Jade est associé à la sagesse accumulée dans la tranquillité. Il attire la chance et l'amitié. C'est une pierre protectrice qui écarte le mal et apporte l'harmonie.",
        descEn: "Symbol of purity and serenity. Jade is associated with wisdom gathered in tranquility. It attracts luck and friendship. It is a protective stone that keeps harm away and brings harmony."
    },
    {
        id: 'pierre-28',
        nameFr: 'Pyrite',
        nameEn: 'Pyrite',
        price: 12.50,
        image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000',
        descFr: "L'Or des fous, pierre de la richesse et de l'organisation. La Pyrite est excellente pour stimuler la mémoire et l'intellect. Elle bloque les fuites énergétiques et attire l'abondance matérielle.",
        descEn: "Fool's Gold, stone of wealth and organization. Pyrite is excellent for stimulating memory and intellect. It blocks energy leaks and attracts material abundance."
    },
    {
        id: 'pierre-29',
        nameFr: 'Célestine',
        nameEn: 'Celestite',
        price: 20.00,
        image: 'https://images.unsplash.com/photo-1596950274175-19943398935a?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre des anges et de la paix profonde. La Célestine possède une vibration élevée qui emmène vers la paix spirituelle infinie. Elle favorise la pureté du cœur, attire la chance et guérit l'aura.",
        descEn: "Stone of angels and deep peace. Celestite has a high vibration that leads to infinite spiritual peace. It promotes purity of heart, attracts luck and heals the aura."
    },
    {
        id: 'pierre-30',
        nameFr: 'Howlite',
        nameEn: 'Howlite',
        price: 7.00,
        image: 'https://images.unsplash.com/photo-1591185283437-013df8db374b?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pierre du calme mental. La Howlite est extrêmement apaisante. Elle prépare l'esprit à recevoir la sagesse et les intuitions. Elle aide à éliminer la colère incontrôlée et favorise un sommeil réparateur.",
        descEn: "Stone of mental calm. Howlite is extremely soothing. It prepares the mind to receive wisdom and insights. It helps eliminate uncontrolled anger and promotes restful sleep."
    }
];

// Liste des bougies statiques
const CANDLES_DATA = [
    {
        id: 'bougie-1',
        nameFr: 'Bougie Neuvaine Blanche',
        nameEn: 'White Novena Candle',
        price: 6.50,
        image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=1000',
        descFr: "Couleur de la pureté, de la vérité et de la spiritualité. La bougie blanche est universelle : elle remplace toutes les autres couleurs si nécessaire. Elle est utilisée pour la purification, la paix, la clairvoyance, la guérison et pour contacter les guides spirituels.",
        descEn: "Color of purity, truth, and spirituality. The white candle is universal: it can replace all other colors if necessary. It is used for purification, peace, clairvoyance, healing, and contacting spiritual guides."
    },
    {
        id: 'bougie-2',
        nameFr: 'Bougie Neuvaine Rouge',
        nameEn: 'Red Novena Candle',
        price: 6.50,
        image: 'https://images.unsplash.com/photo-1602523961358-f9f03dd557db?auto=format&fit=crop&q=80&w=1000',
        descFr: "Couleur de la passion, de l'amour, de la force et de l'énergie vitale. Utilisée pour attirer l'amour, renforcer le courage, stimuler la volonté et la fertilité. Elle correspond à l'élément Feu et au chakra racine.",
        descEn: "Color of passion, love, strength, and vital energy. Used to attract love, strengthen courage, stimulate will, and fertility. It corresponds to the Fire element and the root chakra."
    },
    {
        id: 'bougie-3',
        nameFr: 'Bougie Neuvaine Verte',
        nameEn: 'Green Novena Candle',
        price: 6.50,
        image: 'https://images.unsplash.com/photo-1617482596464-072023d54020?auto=format&fit=crop&q=80&w=1000',
        descFr: "Couleur de l'abondance, de l'argent et de la guérison. La bougie verte favorise la prospérité financière, le succès en affaires, la chance et la fertilité. Elle est aussi liée à la nature et à l'équilibre.",
        descEn: "Color of abundance, money, and healing. The green candle promotes financial prosperity, business success, luck, and fertility. It is also linked to nature and balance."
    },
    {
        id: 'bougie-4',
        nameFr: 'Bougie Neuvaine Jaune',
        nameEn: 'Yellow Novena Candle',
        price: 6.50,
        image: 'https://images.unsplash.com/photo-1608647898863-718872b22073?auto=format&fit=crop&q=80&w=1000',
        descFr: "Couleur de l'intellect, de la créativité et de la confiance. Utilisée pour réussir les examens, stimuler la mémoire, attirer la joie et favoriser la communication. Elle représente l'élément Air et l'énergie solaire.",
        descEn: "Color of intellect, creativity, and confidence. Used to pass exams, stimulate memory, attract joy, and promote communication. It represents the Air element and solar energy."
    },
    {
        id: 'bougie-5',
        nameFr: 'Bougie Neuvaine Bleue',
        nameEn: 'Blue Novena Candle',
        price: 6.50,
        image: 'https://images.unsplash.com/photo-1596436647226-538162235286?auto=format&fit=crop&q=80&w=1000',
        descFr: "Couleur de la paix, de la sérénité et de la guérison. La bougie bleue apaise les tensions, favorise le sommeil, la méditation et la communication spirituelle. Elle apporte la protection divine.",
        descEn: "Color of peace, serenity, and healing. The blue candle soothes tensions, promotes sleep, meditation, and spiritual communication. It brings divine protection."
    },
    {
        id: 'bougie-6',
        nameFr: 'Bougie Neuvaine Rose',
        nameEn: 'Pink Novena Candle',
        price: 6.50,
        image: 'https://images.unsplash.com/photo-1584988358451-249594f71933?auto=format&fit=crop&q=80&w=1000',
        descFr: "Couleur de l'amour tendre, de l'amitié et de l'affection. Utilisée pour consolider les liens affectifs, attirer l'amitié, guérir les blessures émotionnelles et favoriser l'amour de soi.",
        descEn: "Color of tender love, friendship, and affection. Used to strengthen emotional bonds, attract friendship, heal emotional wounds, and promote self-love."
    },
    {
        id: 'bougie-7',
        nameFr: 'Bougie Neuvaine Noire',
        nameEn: 'Black Novena Candle',
        price: 6.50,
        image: 'https://images.unsplash.com/photo-1601002220790-a54817a0a672?auto=format&fit=crop&q=80&w=1000',
        descFr: "Couleur de la protection puissante et du bannissement. La bougie noire absorbe les énergies négatives, chasse le mauvais œil et brise les blocages. Elle est utilisée pour se libérer des mauvaises habitudes.",
        descEn: "Color of powerful protection and banishing. The black candle absorbs negative energies, dispels the evil eye, and breaks blockages. It is used to break free from bad habits."
    },
    {
        id: 'bougie-8',
        nameFr: 'Bougie Neuvaine Violette',
        nameEn: 'Purple Novena Candle',
        price: 6.50,
        image: 'https://images.unsplash.com/photo-1568294628532-358044737887?auto=format&fit=crop&q=80&w=1000',
        descFr: "Couleur de la spiritualité, de la sagesse et du pouvoir psychique. Utilisée pour la méditation profonde, l'ouverture du troisième œil, accroître l'intuition et transformer les situations négatives.",
        descEn: "Color of spirituality, wisdom, and psychic power. Used for deep meditation, opening the third eye, increasing intuition, and transforming negative situations."
    },
    {
        id: 'bougie-9',
        nameFr: 'Bougie Neuvaine Orange',
        nameEn: 'Orange Novena Candle',
        price: 6.50,
        image: 'https://images.unsplash.com/photo-1596481778735-866417d4745e?auto=format&fit=crop&q=80&w=1000',
        descFr: "Couleur de l'énergie, de la créativité et de l'attraction. La bougie orange stimule l'enthousiasme, favorise la réussite rapide, attire la chance et débloque les situations stagnantes.",
        descEn: "Color of energy, creativity, and attraction. The orange candle stimulates enthusiasm, promotes quick success, attracts luck, and unlocks stagnant situations."
    },
    {
        id: 'bougie-10',
        nameFr: 'Bougie Neuvaine Grise',
        nameEn: 'Grey Novena Candle',
        price: 6.50,
        image: 'https://images.unsplash.com/photo-1605648916361-9bc12ad6a569?auto=format&fit=crop&q=80&w=1000',
        descFr: "Couleur de la neutralité et de l'équilibre. Utilisée pour neutraliser les influences négatives sans renvoyer de karma, stopper les conflits et apporter la sagesse dans le jugement.",
        descEn: "Color of neutrality and balance. Used to neutralize negative influences without returning karma, stop conflicts, and bring wisdom in judgment."
    },
    {
        id: 'bougie-11',
        nameFr: 'Bougie Neuvaine Marron',
        nameEn: 'Brown Novena Candle',
        price: 6.50,
        image: 'https://images.unsplash.com/photo-1615485925763-867862889095?auto=format&fit=crop&q=80&w=1000',
        descFr: "Couleur de l'ancrage et de la stabilité matérielle. Utilisée pour les affaires judiciaires, retrouver des objets perdus, protéger les animaux et stabiliser une situation financière.",
        descEn: "Color of grounding and material stability. Used for legal matters, finding lost objects, protecting animals, and stabilizing a financial situation."
    },
    {
        id: 'bougie-12',
        nameFr: 'Bougie Neuvaine Or',
        nameEn: 'Gold Novena Candle',
        price: 7.50,
        image: 'https://images.unsplash.com/photo-1565611484214-3a7891280386?auto=format&fit=crop&q=80&w=1000',
        descFr: "Symbole du Soleil et du Divin. Attire la richesse, la gloire, le succès éclatant et la confiance en soi. Excellente pour honorer les divinités solaires et les demandes de grande importance.",
        descEn: "Symbol of the Sun and the Divine. Attracts wealth, glory, dazzling success, and self-confidence. Excellent for honoring solar deities and requests of great importance."
    },
    {
        id: 'bougie-13',
        nameFr: 'Bougie Neuvaine Argent',
        nameEn: 'Silver Novena Candle',
        price: 7.50,
        image: 'https://images.unsplash.com/photo-1605389657476-46c53c44c502?auto=format&fit=crop&q=80&w=1000',
        descFr: "Symbole de la Lune et de l'intuition. Utilisée pour développer les dons psychiques, la communication avec les esprits, la protection nocturne et les rituels féminins.",
        descEn: "Symbol of the Moon and intuition. Used to develop psychic gifts, communication with spirits, nocturnal protection, and feminine rituals."
    },
    {
        id: 'bougie-14',
        nameFr: 'Cierge 7 Jours 7 Couleurs',
        nameEn: '7 Days 7 Colors Candle',
        price: 9.00,
        image: 'https://images.unsplash.com/photo-1570534571987-a36c5b967664?auto=format&fit=crop&q=80&w=1000',
        descFr: "Bougie 'Tout-en-un' pour harmoniser tous les aspects de la vie. Chaque couleur correspond à un domaine (amour, argent, santé...). Idéale pour débloquer une situation générale difficile.",
        descEn: "'All-in-one' candle to harmonize all aspects of life. Each color corresponds to a domain (love, money, health...). Ideal for unblocking a difficult general situation."
    },
    {
        id: 'bougie-15',
        nameFr: 'Bougie Neuvaine Saint Michel',
        nameEn: 'Saint Michael Novena Candle',
        price: 7.00,
        image: 'https://images.unsplash.com/photo-1621533140683-9b8871638210?auto=format&fit=crop&q=80&w=1000',
        descFr: "(Rouge) Le Grand Protecteur. Invoqué pour la protection contre le mal, le désenvoûtement, la force et le courage face aux épreuves. Il terrasse les démons intérieurs et extérieurs.",
        descEn: "(Red) The Great Protector. Invoked for protection against evil, unhexing, strength, and courage in the face of trials. He defeats inner and outer demons."
    },
    {
        id: 'bougie-16',
        nameFr: 'Bougie Neuvaine Saint Jude',
        nameEn: 'Saint Jude Novena Candle',
        price: 7.00,
        image: 'https://images.unsplash.com/photo-1517865288-978fcbf2139b?auto=format&fit=crop&q=80&w=1000',
        descFr: "(Verte) Patron des causes désespérées. On l'invoque lorsque tout semble perdu, pour obtenir une aide financière urgente ou résoudre une situation impossible.",
        descEn: "(Green) Patron saint of desperate causes. Invoked when all seems lost, to obtain urgent financial help or resolve an impossible situation."
    },
    {
        id: 'bougie-17',
        nameFr: 'Bougie Neuvaine Marie qui défait les nœuds',
        nameEn: 'Mary Undoer of Knots Novena Candle',
        price: 7.00,
        image: 'https://images.unsplash.com/photo-1627914848880-6927d2c3df34?auto=format&fit=crop&q=80&w=1000',
        descFr: "(Blanche) Pour dénouer les problèmes complexes de la vie : conflits familiaux, blocages administratifs, angoisses. Elle apporte douceur et résolution.",
        descEn: "(White) To untie the complex knots of life: family conflicts, administrative blockages, anxieties. She brings gentleness and resolution."
    },
    {
        id: 'bougie-18',
        nameFr: 'Bougie Neuvaine Sainte Rita',
        nameEn: 'Saint Rita Novena Candle',
        price: 7.00,
        image: 'https://images.unsplash.com/photo-1601594951630-1b7774775d7e?auto=format&fit=crop&q=80&w=1000',
        descFr: "(Rose/Rouge) Avocate des cas impossibles et désespérés. Invoquée pour la guérison, la paix dans le couple et la protection de la famille.",
        descEn: "(Pink/Red) Advocate of impossible and desperate cases. Invoked for healing, peace in the couple, and family protection."
    },
    {
        id: 'bougie-19',
        nameFr: 'Bougie Neuvaine Saint Benoît',
        nameEn: 'Saint Benedict Novena Candle',
        price: 7.00,
        image: 'https://images.unsplash.com/photo-1606293926075-69a00ce49c43?auto=format&fit=crop&q=80&w=1000',
        descFr: "(Violette/Noire) Contre la sorcellerie, les mauvais sorts et les empoisonnements. Puissant exorciste, il protège contre les dangers physiques et spirituels.",
        descEn: "(Purple/Black) Against witchcraft, curses, and poisoning. Powerful exorcist, he protects against physical and spiritual dangers."
    },
    {
        id: 'bougie-20',
        nameFr: 'Bougie Neuvaine Saint Antoine',
        nameEn: 'Saint Anthony Novena Candle',
        price: 7.00,
        image: 'https://images.unsplash.com/photo-1629814685900-503875321526?auto=format&fit=crop&q=80&w=1000',
        descFr: "(Marron) Pour retrouver les objets perdus et pour les miracles quotidiens. Invoqué également pour trouver l'amour sincère.",
        descEn: "(Brown) To find lost objects and for daily miracles. Also invoked to find sincere love."
    },
    {
        id: 'bougie-21',
        nameFr: 'Bougie Neuvaine Ange Gardien',
        nameEn: 'Guardian Angel Novena Candle',
        price: 7.00,
        image: 'https://images.unsplash.com/photo-1596950274175-19943398935a?auto=format&fit=crop&q=80&w=1000',
        descFr: "(Blanche) Pour la protection quotidienne, la guidance et le réconfort. Pour remercier son ange gardien et lui demander de veiller sur nous.",
        descEn: "(White) For daily protection, guidance, and comfort. To thank one's guardian angel and ask him to watch over us."
    },
    {
        id: 'bougie-22',
        nameFr: 'Bougie Cire d\'Abeille Naturelle',
        nameEn: 'Natural Beeswax Candle',
        price: 12.00,
        image: 'https://images.unsplash.com/photo-1602409327572-88647565c404?auto=format&fit=crop&q=80&w=1000',
        descFr: "Bougie pure et naturelle, dégageant une douce odeur de miel. Idéale pour les rituels de magie naturelle, la purification de l'air et l'apaisement.",
        descEn: "Pure and natural candle, giving off a sweet smell of honey. Ideal for natural magic rituals, air purification, and soothing."
    },
    {
        id: 'bougie-23',
        nameFr: 'Bougie Parfumée Santal',
        nameEn: 'Sandalwood Scented Candle',
        price: 8.50,
        image: 'https://images.unsplash.com/photo-1603518335345-d85c88c7847c?auto=format&fit=crop&q=80&w=1000',
        descFr: "Favorise la spiritualité et la méditation. Le parfum du santal élève les vibrations et purifie l'espace de vie.",
        descEn: "Promotes spirituality and meditation. The scent of sandalwood raises vibrations and purifies the living space."
    },
    {
        id: 'bougie-24',
        nameFr: 'Bougie Parfumée Rose & Amour',
        nameEn: 'Rose & Love Scented Candle',
        price: 8.50,
        image: 'https://images.unsplash.com/photo-1563200782-b78cb472300b?auto=format&fit=crop&q=80&w=1000',
        descFr: "Aux huiles essentielles de rose. Crée une ambiance romantique, apaise les cœurs et attire les énergies affectives positives.",
        descEn: "With rose essential oils. Creates a romantic atmosphere, soothes hearts, and attracts positive emotional energies."
    },
    {
        id: 'bougie-25',
        nameFr: 'Bougie Parfumée Sauge Blanche',
        nameEn: 'White Sage Scented Candle',
        price: 8.50,
        image: 'https://images.unsplash.com/photo-1608226068222-1d582c00c732?auto=format&fit=crop&q=80&w=1000',
        descFr: "Alternative à la fumigation. Purifie l'air et les énergies de la maison, chasse la négativité et apporte la clarté d'esprit.",
        descEn: "Alternative to smudging. Purifies the air and energies of the house, dispels negativity, and brings clarity of mind."
    },
    {
        id: 'bougie-26',
        nameFr: 'Bougie Chakra Racine (Rouge)',
        nameEn: 'Root Chakra Candle (Red)',
        price: 9.50,
        image: 'https://images.unsplash.com/photo-1606813203876-26155605f635?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pour l'ancrage, la sécurité et la survie. Aide à se sentir stable et en sécurité dans son corps et dans le monde matériel.",
        descEn: "For grounding, security, and survival. Helps to feel stable and safe in one's body and in the material world."
    },
    {
        id: 'bougie-27',
        nameFr: 'Bougie Chakra Cœur (Verte/Rose)',
        nameEn: 'Heart Chakra Candle (Green/Pink)',
        price: 9.50,
        image: 'https://images.unsplash.com/photo-1565158100593-3984d7a8d511?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pour l'amour inconditionnel, la compassion et l'harmonie. Ouvre le cœur à donner et recevoir de l'amour.",
        descEn: "For unconditional love, compassion, and harmony. Opens the heart to give and receive love."
    },
    {
        id: 'bougie-28',
        nameFr: 'Bougie Chakra 3ème Œil (Indigo)',
        nameEn: 'Third Eye Chakra Candle (Indigo)',
        price: 9.50,
        image: 'https://images.unsplash.com/photo-1572451479139-6a308211d8be?auto=format&fit=crop&q=80&w=1000',
        descFr: "Pour l'intuition, la clairvoyance et l'imagination. Aide à voir au-delà des illusions et à faire confiance à son guide intérieur.",
        descEn: "For intuition, clairvoyance, and imagination. Helps to see beyond illusions and trust one's inner guide."
    },
    {
        id: 'bougie-29',
        nameFr: 'Bougie Chauffe-plat (Lot de 50)',
        nameEn: 'Tealight Candles (Pack of 50)',
        price: 15.00,
        image: 'https://images.unsplash.com/photo-1616421937579-245348873499?auto=format&fit=crop&q=80&w=1000',
        descFr: "Indispensables pour les brûleurs d'huiles et d'encens. Bougies blanches neutres de longue durée (4h).",
        descEn: "Essential for oil and incense burners. Long-lasting neutral white candles (4h)."
    },
    {
        id: 'bougie-30',
        nameFr: 'Cierge Magique Bicolore Reversible (Rouge/Noir)',
        nameEn: 'Reversible Bicolor Magic Candle (Red/Black)',
        price: 11.00,
        image: 'https://images.unsplash.com/photo-1603518335345-d85c88c7847c?auto=format&fit=crop&q=80&w=1000',
        descFr: "Le noir absorbe le mal, le rouge attire le bien. Utilisée pour retourner une situation négative en positive et renvoyer le mal à l'envoyeur.",
        descEn: "Black absorbs evil, red attracts good. Used to turn a negative situation into a positive one and return evil to sender."
    }
];

const allCategories = Object.keys(CATEGORY_DATA);

// Génération des produits FR
export const ALL_PRODUCTS_FR: Product[] = [
    ...allCategories.flatMap(catId => generateProducts(catId, 20, 'fr')),
    ...BOOKS_DATA.map(book => ({
        id: book.id,
        name: book.name,
        price: book.price,
        category: 'Librairie',
        categoryId: 'librairie',
        description: `**Auteur : ${book.author}**\n\n${book.descFr}`,
        image: book.image
    })),
    ...STONES_DATA.map(stone => ({
        id: stone.id,
        name: stone.nameFr,
        price: stone.price,
        category: 'Pierres',
        categoryId: 'pierres',
        description: stone.descFr,
        image: stone.image
    })),
    ...CANDLES_DATA.map(candle => ({
        id: candle.id,
        name: candle.nameFr,
        price: candle.price,
        category: 'Bougies',
        categoryId: 'bougies-neuvaines',
        description: candle.descFr,
        image: candle.image
    })),
    ...LOTIONS_DATA.map(lotion => ({
        id: lotion.id,
        name: lotion.name,
        price: lotion.price,
        category: 'Parfums, Lotions et Huiles',
        categoryId: 'parfums-huiles',
        description: lotion.descFr,
        image: lotion.image
    }))
];

// Génération des produits EN
export const ALL_PRODUCTS_EN: Product[] = [
    ...allCategories.flatMap(catId => generateProducts(catId, 20, 'en')),
    ...BOOKS_DATA.map(book => ({
        id: book.id,
        name: book.name,
        price: book.price,
        category: 'Bookstore',
        categoryId: 'librairie',
        description: `**Author: ${book.author}**\n\n${book.descEn}`,
        image: book.image
    })),
    ...STONES_DATA.map(stone => ({
        id: stone.id,
        name: stone.nameEn,
        price: stone.price,
        category: 'Stones',
        categoryId: 'pierres',
        description: stone.descEn,
        image: stone.image
    })),
    ...CANDLES_DATA.map(candle => ({
        id: candle.id,
        name: candle.nameEn,
        price: candle.price,
        category: 'Candles',
        categoryId: 'bougies-neuvaines',
        description: candle.descEn,
        image: candle.image
    })),
     ...LOTIONS_DATA.map(lotion => ({
        id: lotion.id,
        name: lotion.name,
        price: lotion.price,
        category: 'Perfumes, Lotions and Oils',
        categoryId: 'parfums-huiles',
        description: lotion.descEn,
        image: lotion.image
    }))
];

// Ajout de quelques produits personnalisés pour le réalisme (Hors Librairie, Pierres, Bougies Neuvaines)
const customProductsFr: Product[] = [
  { id: 'encens-poudre-1', name: 'Encens Sauge Blanche de Californie', price: 8500, category: 'Encens', categoryId: 'encens-poudre', description: 'Utilisé pour les rituels de purification profonde, chasse les énergies négatives et purifie les lieux.', image: 'images/product-3.jpg' },
];

const customProductsEn: Product[] = [
  { id: 'encens-poudre-1', name: 'California White Sage Incense', price: 8500, category: 'Incense', categoryId: 'encens-poudre', description: 'Used for deep purification rituals, dispels negative energies and cleanses spaces.', image: 'images/product-3.jpg' },
];

// Intégrer les produits personnalisés
customProductsFr.forEach(p => { const index = ALL_PRODUCTS_FR.findIndex(item => item.id === p.id); if(index !== -1) ALL_PRODUCTS_FR[index] = p; });
customProductsEn.forEach(p => { const index = ALL_PRODUCTS_EN.findIndex(item => item.id === p.id); if(index !== -1) ALL_PRODUCTS_EN[index] = p; });