/**
 * References Section — CEAT
 * Handles: category selection, Bâtiments Civils project slider,
 *          project detail modal, and type galleries for other categories.
 */
(function () {
  'use strict';

  /* ─────────────────────────────────────────────────────────
     DATA
  ───────────────────────────────────────────────────────── */

  var civilProjects = [
    {
      id: 'bibliotheque',
      title: 'Bibliothèque Régionale de Monastir',
      icon: 'lnr-book',
      images: [
        "img/références/1-Projets Bâtiments Civils/BIBLIOTHEQUE/43.jpg",
        "img/références/1-Projets Bâtiments Civils/BIBLIOTHEQUE/44.jpg",
        "img/références/1-Projets Bâtiments Civils/BIBLIOTHEQUE/1000027266.jpg",
        "img/références/1-Projets Bâtiments Civils/BIBLIOTHEQUE/1000027268.jpg",
        "img/références/1-Projets Bâtiments Civils/BIBLIOTHEQUE/1000027271.jpg",
        "img/références/1-Projets Bâtiments Civils/BIBLIOTHEQUE/15.jpg",
        "img/références/1-Projets Bâtiments Civils/BIBLIOTHEQUE/16.jpg",
        "img/références/1-Projets Bâtiments Civils/BIBLIOTHEQUE/17.jpg",
        "img/références/1-Projets Bâtiments Civils/BIBLIOTHEQUE/2.jpg",
        "img/références/1-Projets Bâtiments Civils/BIBLIOTHEQUE/3.jpg",
        "img/références/1-Projets Bâtiments Civils/BIBLIOTHEQUE/5.jpg",
        "img/références/1-Projets Bâtiments Civils/BIBLIOTHEQUE/8.jpg"
      ],
      description: "Projet de rénovation des installations de chauffage, plomberie sanitaire et réseau d'incendie armé de la bibliothèque régionale de Monastir.",
      maitre: "Ministère de la Culture",
      budget: "1 500 MD",
      surface: "4 400 M²",
      architecte: "Mohamed Salah Bhouri",
      ingenieur: "Afif Baouab",
      etat: "En cours d'exécution"
    },
    {
      id: 'college',
      title: 'Collège Pilote de Monastir',
      icon: 'lnr-graduation-hat',
      images: [
        "img/références/1-Projets Bâtiments Civils/COLLEGE PILOTE/46.jpg"
      ],
      description: "Réaménagement et extension du Collège Pilote de Monastir — installations de chauffage, climatisation et plomberie sanitaire.",
      maitre: "Ministère de l'Éducation",
      budget: "3 500 MD",
      surface: "—",
      architecte: "Sourour Aounallah Mhalla",
      ingenieur: "Afif Baouab",
      etat: "Réceptionné en 2009"
    },
    {
      id: 'attt',
      title: 'Centre de Visite Technique ATTT',
      icon: 'lnr-car',
      images: [
        "img/références/1-Projets Bâtiments Civils/Centre de visite technique ATTT/45.jpg"
      ],
      description: "Construction d'un centre de visite technique à Monastir — climatisation et chauffage de l'administration, air comprimé et incendie armé du hall de visite technique, lignes aspirantes des gaz échappés.",
      maitre: "Ministère du Transport",
      budget: "7 800 MD",
      surface: "11 350 M²",
      architecte: "Abdelkader Sayadi",
      ingenieur: "Afif Baouab",
      etat: "En cours d'étude"
    },
    {
      id: 'cyberparc',
      title: 'Cyber Parc Monastir',
      icon: 'lnr-laptop',
      images: [
        "img/références/1-Projets Bâtiments Civils/Cyber parc Monastir/47.jpg"
      ],
      description: "Construction d'un Cyber Parc à Monastir — installations de chauffage, climatisation et plomberie sanitaire.",
      maitre: "Ministère de l'Intérieur",
      budget: "1 500 MD",
      surface: "—",
      architecte: "Sourour Aounallah Mhalla",
      ingenieur: "Afif Baouab",
      etat: "Réceptionné en 2003"
    },
    {
      id: 'enim',
      title: "École Nationale des Ingénieurs de Monastir",
      icon: 'lnr-construction',
      images: [
        "img/références/1-Projets Bâtiments Civils/Ecole d'ingénieur monastir/48.jpg"
      ],
      description: "Extension de l'École Nationale des Ingénieurs à Monastir — installations de chauffage, climatisation et plomberie sanitaire.",
      maitre: "Ministère de l'Enseignement Supérieur",
      budget: "3 500 MD",
      surface: "—",
      architecte: "Sourour Aounallah Mhalla & Ayed Sriha",
      ingenieur: "Afif Baouab",
      etat: "Réceptionné en 2003"
    },
    {
      id: 'fiscalite',
      title: 'Hôtel des Finances — Kairouan',
      icon: 'lnr-apartment',
      images: [
        "img/références/1-Projets Bâtiments Civils/Fiscalite Kairouan/49.jpg"
      ],
      description: "Construction d'un hôtel des finances à Kairouan — installations de chauffage, climatisation, plomberie sanitaire et réseau d'incendie armé.",
      maitre: "Ministère de l'Intérieur",
      budget: "3 000 MD",
      surface: "800 M²",
      architecte: "Abdelkader Sayadi",
      ingenieur: "Afif Baouab",
      etat: "En cours d'exécution"
    },
    {
      id: 'instm',
      title: 'INSTM — Monastir',
      icon: 'lnr-leaf',
      images: [
        "img/références/1-Projets Bâtiments Civils/INSTM/50.jpg",
        "img/références/1-Projets Bâtiments Civils/INSTM/51.jpg"
      ],
      description: "Construction d'une pépinière d'entreprise et de locaux scientifiques et pédagogiques à l'Institut National des Sciences et Techniques de la Mer à Monastir — installations de chauffage, climatisation, plomberie sanitaire.",
      maitre: "Ministère de l'Enseignement Supérieur",
      budget: "3 000 MD",
      surface: "—",
      architecte: "Sourour Aounallah Mhalla",
      ingenieur: "Afif Baouab",
      etat: "Réceptionné en 2006"
    },
    {
      id: 'piscine-tataouine',
      title: 'Piscine Municipale de Tataouine',
      icon: 'lnr-drop',
      images: [
        "img/références/1-Projets Bâtiments Civils/PISCINE TATAOUINE/WhatsApp Image 2026-05-11 at 09.49.06.jpeg",
        "img/références/1-Projets Bâtiments Civils/PISCINE TATAOUINE/WhatsApp Image 2026-05-11 at 09.49.06 (1).jpeg",
        "img/références/1-Projets Bâtiments Civils/PISCINE TATAOUINE/WhatsApp Image 2026-05-11 at 09.49.06 (2).jpeg",
        "img/références/1-Projets Bâtiments Civils/PISCINE TATAOUINE/WhatsApp Image 2026-05-11 at 09.49.08.jpeg"
      ],
      description: "Construction d'une piscine municipale à Tataouine — installations de chauffage, traitement d'eau et plomberie sanitaire.",
      maitre: "Ministère de la Jeunesse et du Sport",
      budget: "—",
      surface: "—",
      architecte: "—",
      ingenieur: "Afif Baouab",
      etat: "En cours d'exécution"
    },
    {
      id: 'sidi-thabet',
      title: 'Institut Supérieur de Biotechnologie — Sidi Thabet',
      icon: 'lnr-heart-pulse',
      images: [
        "img/références/1-Projets Bâtiments Civils/Sidi Thabet/52.PNG"
      ],
      description: "Construction de l'Institut Supérieur de Biotechnologie à Sidi Thabet — climatisation, chauffage, air comprimé, plomberie sanitaire, incendie armé et traitement d'air des laboratories de microbiologie.",
      maitre: "Ministère de l'Enseignement Supérieur",
      budget: "8 000 MD",
      surface: "—",
      architecte: "Mohamed Lotfi LIMEM & Chokri Mili",
      ingenieur: "Afif Baouab",
      etat: "Réceptionné en 2008"
    },
    {
      id: 'tribunal',
      title: 'Tribunal Cantonal de Bouhajla',
      icon: 'lnr-license',
      images: [
        "img/références/1-Projets Bâtiments Civils/Tribunal bouhajla/53.jpg"
      ],
      description: "Reconstruction du Tribunal Cantonal à Bouhajla (Kairouan) — installations de climatisation, chauffage et plomberie sanitaire.",
      maitre: "Ministère de la Justice",
      budget: "8 000 MD",
      surface: "1 400 M²",
      architecte: "Abdelkader Sayadi",
      ingenieur: "Afif Baouab",
      etat: "En cours d'exécution"
    }
  ];

  var typeGalleries = {
    hospitalier: {
      title: "Projets Hospitaliers",
      images: [
        "img/références/2-Projets Hospitalier/54.jpg",
        "img/références/2-Projets Hospitalier/55.jpg"
      ],
      references: [
        {
          title: "Rénovation des blocs opératoires — Hôpital Sahloul, Sousse",
          description: "Rénovation et remise à niveau des blocs opératoires à l'hôpital Sahloul de Sousse. Le lot fluide consiste à l'étude et le suivi des travaux de traitement d'air des blocs opératoires : chirurgie cardiovasculaire et thoracique, chirurgie générale et digestive, chirurgie urologie maxillo-faciale, urgences, anesthésie réanimation, brûlures graves aseptiques, chirurgie orthopédique.",
          maitre: "Hôpital Sahloul de Sousse",
          maitreOeuvre: "Ing. Conseil Fluides : Afif Baouab & Haythem Ben Ameur",
          estimation: "1 700 MD",
          etat: "En cours d'exécution"
        },
        {
          title: "Rénovation et Maintenance — Centre de Maternité de Bizerte",
          description: "Réaménagement de la maternité de Bizerte. Le lot fluides consiste à l'étude et le suivi des travaux de climatisation centrale, chauffage central, plomberie sanitaire, traitement d'air du bloc gynécologie, bloc urgences, bloc obstétrique et bloc néonatologie.",
          maitre: "Conseil Régional de Bizerte",
          maitreOeuvre: "Ing. Conseil Fluides : Afif Baouab & Haythem Ben Ameur",
          estimation: "1 500 MD",
          etat: "En cours d'exécution"
        },
        {
          title: "Extension Clinique ESSALEM — Sousse",
          description: "Extension de la clinique ESSALEM sise à Sousse. Le lot fluide consiste à l'étude et le suivi des travaux de traitement d'air d'un bloc opératoire ISO5 et ISO7, d'une unité de réanimation, un bloc de maternité, conditionnement d'une unité d'hébergement, plomberie sanitaire, réseau sécurité incendie et fluides médicaux.",
          maitre: "Clinique Essalem",
          maitreOeuvre: "Architecte : Lotfi Ben Salah | Ing. Conseil Fluides : Afif Baouab",
          estimation: "650 MD",
          etat: "Réceptionné en 2012"
        },
        {
          title: "Rénovation Salles C4, D1, D4, D6 & Unité des Greffes — Hôpital Sahloul",
          description: "Le lot fluides consiste à l'étude et le suivi des travaux de traitement d'air d'un bloc opératoire ISO5 et ISO7, traitement d'air d'une unité de réanimation, traitement d'air d'un bloc de maternité, plomberie sanitaire, réseau sécurité incendie et fluides médicaux.",
          maitre: "Hôpital Sahloul de Sousse",
          maitreOeuvre: "Ing. Conseil Fluides : Afif Baouab",
          estimation: "2 000 MD",
          etat: "En cours d'exécution"
        },
        {
          title: "Service Hématologique — Maternité & Néonatologie de Monastir",
          description: "Construction d'un service hématologique au centre de maternité et de néonatologie de Monastir. Le lot fluide consiste à l'étude et le suivi des travaux de plomberie sanitaire, chauffage central, réseau sécurité incendie armé, traitement d'air des blocs isolés ISO5 et ISO7 du bloc hématologie, fluides médicaux et alimentation en eau adoucie.",
          maitre: "Hôpital Universitaire Fattouma Bourguiba",
          maitreOeuvre: "Architecte : Abdelkader Sayadi | Ing. Conseil Fluides : Afif Baouab",
          estimation: "1 700 MD",
          etat: "Réceptionné en 2016"
        },
        {
          title: "Aménagement & Extension — Hôpital de Teboulba",
          description: "Aménagement et extension de l'hôpital de Teboulba. Le lot fluides consiste à l'étude et le suivi des travaux de plomberie sanitaire, climatisation et chauffage central.",
          maitre: "Conseil Régional de Monastir",
          maitreOeuvre: "Ing. Conseil Fluides : Afif Baouab",
          estimation: "850 MD",
          etat: "Réceptionné en 2019"
        },
        {
          title: "Aménagement & Extension — Hôpital de Ouardanine",
          description: "Aménagement et extension de l'hôpital de Ouardanine. Le lot fluide consiste à l'étude et le suivi des travaux de plomberie sanitaire, climatisation et chauffage central.",
          maitre: "Conseil Régional de Monastir",
          maitreOeuvre: "Ing. Conseil Fluides : Afif Baouab",
          estimation: "1 200 MD",
          etat: "Réceptionné en 2019"
        },
        {
          title: "Construction Polyclinique ECHIFA — Ksar Helal",
          description: "Construction d'une polyclinique ECHIFA à Ksar Helal. Le lot fluide consiste à l'étude et le suivi des travaux de traitement d'air des blocs opératoires septique et aseptique ISO5 et ISO7, une unité de réanimation, un bloc de maternité, une unité d'hébergement, plomberie sanitaire, réseau sécurité incendie et fluides médicaux.",
          maitre: "Polyclinique Echiffa",
          maitreOeuvre: "Architectes : Mohamed Lotfi Limem & Aymen Gaaloul | Ing. Conseil Fluides : Afif Baouab",
          estimation: "8 000 MD",
          etat: "En cours d'exécution"
        },
        {
          title: "Salle Blanche — Pharmacie B, Maternité de Monastir",
          description: "Création d'une salle blanche à la pharmacie \"B\" au centre de maternité et de néonatologie de Monastir. Le lot fluides consiste à l'étude et le suivi des travaux de plomberie sanitaire, climatisation, chauffage central, réseau sécurité incendie armé et fluides médicaux.",
          maitre: "Hôpital Universitaire Fattouma Bourguiba",
          maitreOeuvre: "Ing. Conseil Fluides : Afif Baouab & Haythem Ben Ameur",
          estimation: "5 000 MD",
          etat: "En cours d'études"
        }
      ]
    },
    industriels: {
      title: "Projets Industriels",
      images: [
        "img/références/3-Projets Indistruels/56.jpg",
        "img/références/3-Projets Indistruels/57.jpg",
        "img/références/3-Projets Indistruels/58.jpg",
        "img/références/3-Projets Indistruels/59.jpg",
        "img/références/3-Projets Indistruels/60.jpg",
        "img/références/3-Projets Indistruels/61.jpg",
        "img/références/3-Projets Indistruels/62.jpg",
        "img/références/3-Projets Indistruels/63.jpg",
        "img/références/3-Projets Indistruels/64.jpg"
      ],
      references: [
        {
          title: "Construction Usine MCV — Technopole Sahline, Monastir",
          description: "Construction de l'usine MCV sise au technopole de Sahline, Monastir. Le lot fluide consiste à l'étude et le suivi des travaux de climatisation et réseau Air Comprimé.",
          maitre: "MCV",
          maitreOeuvre: "Architecte : Abdelkader Sayadi | Ing. Conseil Fluides : Afif Baouab",
          estimation: "350 MD",
          surface: "6 787 M²",
          etat: "Réceptionné en 2014"
        },
        {
          title: "Construction Usine Plateforme Confection TLS — Technopole Sahline",
          description: "Construction d'une usine de la plateforme confection TLS sise au technopole Sahline, Monastir. Le lot fluide consiste à l'étude et le suivi des travaux de plomberie sanitaire, réseaux air comprimé, sécurité incendie armé, climatisation de la salle de coupe, climatisation de l'administration, vapeur et gaz de ville.",
          maitre: "TLS",
          maitreOeuvre: "Architecte : Abdelkader Sayadi | Ing. Conseil Fluides : Afif Baouab",
          estimation: "1 500 MD",
          surface: "5 795 M²",
          etat: "Réceptionné en 2016"
        },
        {
          title: "Climatisation & Sécurité Incendie — Usine YKK, Z.I Sidi Abdelhamid, Sousse",
          description: "Climatisation de l'atelier de production et mise en sécurité par un réseau d'incendie armé à l'usine YKK, Z.I Sidi Abdelhamid Sousse. Le lot fluides consiste à l'étude et le suivi des travaux de climatisation et réseau Air Comprimé.",
          maitre: "YKK",
          maitreOeuvre: "Ing. Conseil Fluides : Afif Baouab",
          estimation: "500 MD",
          surface: "4 629 M²",
          etat: "Réceptionné en 2016"
        },
        {
          title: "Extension Usine FITELEC TUNISIE — Messaadine, Msaken",
          description: "Extension de l'usine FITELEC TUNISIE à Messaadine Msaken. Le lot fluide consiste à l'étude et le suivi des travaux de climatisation et réseau Air Comprimé.",
          maitre: "FITELEC TUNISIE",
          maitreOeuvre: "Ing. Conseil Fluides : Afif Baouab",
          estimation: "200 MD",
          surface: "2 000 M²",
          etat: "Réceptionné en 2012"
        },
        {
          title: "Aménagement Atelier Carrosserie MEDICARS — Akkouda",
          description: "Aménagement de l'atelier de carrosserie MEDICARS sis à Akkouda. Le lot fluide consiste à l'étude et le suivi des travaux de désenfumage, réseau d'incendie armé et air comprimé.",
          maitre: "AZURE",
          maitreOeuvre: "Ing. Conseil Fluides : Afif Baouab",
          estimation: "550 MD",
          surface: "3 000 M²",
          etat: "Réceptionné en 2014"
        },
        {
          title: "Construction Atelier SMTT — Akkouda",
          description: "Construction de l'atelier SMTT à Akkouda. Le lot fluide consiste à l'étude et le suivi des travaux de plomberie sanitaire, réseaux surpressés, air comprimé et évacuation des eaux graissées.",
          maitre: "AZURE",
          maitreOeuvre: "Ing. Conseil Fluides : Afif Baouab",
          estimation: "190 MD",
          surface: "2 585 M²",
          etat: "Réceptionné en 2016"
        },
        {
          title: "Réaménagement & Extension Unité Industrielle ICAR — Z.I Sidi Abdelhamid, Sousse",
          description: "Réaménagement et extension de l'unité industrielle ICAR, Z.I Sidi Abdelhamid Sousse. Le lot fluides consiste à l'étude et le suivi des travaux des réseaux d'Air Comprimé, extraction et climatisation de l'administration.",
          maitre: "ICAR",
          maitreOeuvre: "Ing. Conseil Fluides : Afif Baouab",
          estimation: "750 MD",
          surface: "5 528 M²",
          etat: "Réceptionné en 2014"
        },
        {
          title: "Extension Usine SANCELLA — Ksibet Mediouni",
          description: "Extension de l'usine SANCELLA sise à Ksibet Mediouni. Le lot fluides consiste à l'étude et le suivi des travaux des réseaux RIA, Sprinklage et Air Comprimé.",
          maitre: "SANCELLA",
          maitreOeuvre: "Ing. Conseil Fluides : Afif Baouab",
          estimation: "850 MD",
          surface: "6 000 M²",
          etat: "Réceptionné en 2016"
        },
        {
          title: "Unité de Production Pharmaceutique — Union Plastic Maghreb, Sahline",
          description: "Construction d'une unité de production pharmaceutique Union Plastic Maghreb sise à Sahline, Monastir. Le lot fluide consiste à l'étude et le suivi des travaux de plomberie sanitaire, des réseaux RIA, Air Comprimé et de refroidissement.",
          maitre: "GROUPE OMERIN",
          maitreOeuvre: "Architecte : Abdelkader Sayadi | Ing. Conseil Fluides : Afif Baouab",
          estimation: "2 850 MD",
          surface: "1 750 M²",
          etat: "Réceptionné en 2017"
        },
        {
          title: "Usine Équipements Frigorifiques — Zone Industrielle Zriba, Zaghouan",
          description: "Construction d'une usine de fabrication des équipements frigorifiques sise à la zone industrielle Zriba, Zaghouan. Le lot fluides consiste à l'étude et le suivi des travaux de plomberie sanitaire, air comprimé, réseau de sécurité incendie armé et climatisation de l'administration.",
          maitre: "FRIGOMEN",
          maitreOeuvre: "Ing. Conseil Fluides : Afif Baouab",
          estimation: "250 MD",
          surface: "5 266 M²",
          etat: "Réceptionné en 2014"
        },
        {
          title: "Ventilation Salle OZONE — Unité WIC SARL, Ras Jebel, Bizerte",
          description: "Ventilation d'une salle OZONE à l'unité industrielle de la société WIC SARL, Ras Jebel, Bizerte. Le lot fluides consiste à l'étude et le suivi des travaux des réseaux Air comprimé, vapeur et ventilation par système de refroidissement adiabatique.",
          maitre: "STI",
          maitreOeuvre: "Ing. Conseil Fluides : Afif Baouab",
          estimation: "250 MD",
          surface: "421 M²",
          etat: "Réceptionné en 2017"
        },
        {
          title: "Extension Unité Industrielle GIVI",
          description: "Extension de l'unité industrielle GIVI. Le lot fluide consiste à l'étude et le suivi des travaux des réseaux Climatisation, Air Comprimé et Vapeur.",
          maitre: "STI",
          maitreOeuvre: "Ing. Conseil Fluides : Afif Baouab",
          estimation: "190 MD",
          surface: "7 712 M²",
          etat: "Réceptionné en 2017"
        }
      ]
    },
    residentiels: {
      title: "Projets Résidentiels & Immobiliers",
      images: [
        "img/références/4-Projets Residentiels/65.jpg",
        "img/références/4-Projets Residentiels/66.jpg",
        "img/références/4-Projets Residentiels/67.jpg",
        "img/références/4-Projets Residentiels/68.jpg",
        "img/références/4-Projets Residentiels/FACADE NUMERO 2 HELYA.jpg",
        "img/références/4-Projets Residentiels/SNIT ruspina droite 01.jpg",
        "img/références/4-Projets Residentiels/69.jpg",
        "img/références/4-Projets Residentiels/70.jpg",
        "img/références/4-Projets Residentiels/71.jpg",
        "img/références/4-Projets Residentiels/72.jpg",
        "img/références/4-Projets Residentiels/73.jpg",
        "img/références/4-Projets Residentiels/74.jpg",
        "img/références/4-Projets Residentiels/75.jpg"
      ],
      references: [
        {
          title: "Immeuble les Jardins — R+4 + Sous-sol, Monastir",
          description: "Immeuble à quatre étages à usage bureautique et commercial. Le lot fluide consiste à l'étude et le suivi des travaux de plomberie sanitaire, climatisation et chauffage des bureaux par un système de multisplit.",
          maitre: "Société de Promotion Immobilière RASSID",
          maitreOeuvre: "Architecte : Abdelkader Sayadi | Ing. Conseil Fluides : Afif Baouab",
          estimation: "300 MD",
          surface: "2 300 M²",
          etat: "Réceptionné en 2020"
        },
        {
          title: "Complexe Résidentiel HELYA Horizon 3 — Avenue Hédi Nouira, Skanes",
          description: "Immeuble à usage résidentiel haut standing. Le lot fluide consiste à l'étude et le suivi des travaux de plomberie sanitaire, climatisation et chauffage.",
          maitre: "Société Immobilière HELYA",
          maitreOeuvre: "Ing. Conseil Fluides : Afif Baouab",
          estimation: "790 MD",
          surface: "7 000 M²",
          etat: "Réceptionné en 2012"
        },
        {
          title: "Immeuble HC3 \"R+10\" — Sousse",
          description: "Immeuble type IGH à usage résidentiel, bureautique et commercial, haut standing. Le lot fluide consiste à l'étude et le suivi des travaux de plomberie sanitaire, climatisation, chauffage et désenfumage.",
          maitre: "Société Immobilière HELYA",
          maitreOeuvre: "Architecte : Sourour Aounallah | Ing. Conseil Fluides : Afif Baouab",
          estimation: "650 MD",
          surface: "6 100 M²",
          etat: "Réceptionné en 2011"
        },
        {
          title: "Résidence Touristique EDEN PALM — Skanes",
          description: "Complexe résidentiel haut standing. Le lot fluide consiste à l'étude et le suivi des travaux de plomberie sanitaire, climatisation et chauffage des appartements et des duplexes, ainsi que des piscines individuelles et collectives.",
          maitre: "Compagnie Immobilière et Commerciale Maghrébine",
          maitreOeuvre: "Architecte : Abdelkader Sayadi | Ing. Conseil Fluides : Afif Baouab",
          estimation: "995 MD",
          surface: "14 000 M²",
          etat: "Réceptionné en 2017"
        },
        {
          title: "Résidence NADINE — Sousse",
          description: "Complexe résidentiel haut standing. Le lot fluide consiste à l'étude et le suivi des travaux de plomberie sanitaire, climatisation et chauffage des appartements, ainsi que des piscines collectives.",
          maitre: "Société Kahloun Immobilière",
          maitreOeuvre: "Ing. Conseil Fluides : Afif Baouab",
          estimation: "850 MD",
          surface: "12 000 M²",
          etat: "Réceptionné en 2014"
        },
        {
          title: "Immeuble RUSPINA MEDICAL \"R+7\" — Monastir",
          description: "Immeuble à six étages à usage bureautique médical. Le lot fluide consiste à l'étude et le suivi des travaux de plomberie sanitaire, climatisation et chauffage des bureaux.",
          maitre: "RUSPINA MEDICAL",
          maitreOeuvre: "Ing. Conseil Fluides : Afif Baouab",
          estimation: "800 MD",
          surface: "9 500 M²",
          etat: "Réceptionné en 2012"
        },
        {
          title: "Résidence ESSANIA — Monastir",
          description: "Opération résidentielle à très haut standing (Sous-sol + R+2 + RDJ). Le lot fluide consiste à l'étude et le suivi des travaux de plomberie sanitaire, climatisation et chauffage des appartements, ainsi que des piscines individuelles.",
          maitre: "Société Essania Immobilière",
          maitreOeuvre: "Ing. Conseil Fluides : Afif Baouab",
          estimation: "1 050 MD",
          surface: "7 000 M²",
          etat: "En cours d'exécution"
        }
      ]
    }
  };

  /* ─────────────────────────────────────────────────────────
     STATE
  ───────────────────────────────────────────────────────── */
  var civilCurrentProject = 0;
  var civilImgIndex = 0;
  var typeImgIndex = 0;
  var typeCurrentRef = 0;
  var currentTypeKey = null;

  /* ─────────────────────────────────────────────────────────
     AUTO-SLIDE TIMERS
  ───────────────────────────────────────────────────────── */
  var civilAutoSlideTimer = null;
  var typeAutoSlideTimer = null;
  var SLIDE_DURATION = 4000; // 4 seconds

  function startCivilAutoSlide() {
    stopCivilAutoSlide();
    var p = civilProjects[civilCurrentProject];
    if (p.images.length <= 1) return;
    civilAutoSlideTimer = setInterval(function () {
      civilImgIndex = (civilImgIndex + 1) % p.images.length;
      renderCivilImage();
    }, SLIDE_DURATION);
  }

  function stopCivilAutoSlide() {
    if (civilAutoSlideTimer) clearInterval(civilAutoSlideTimer);
    civilAutoSlideTimer = null;
  }

  function startTypeAutoSlide() {
    stopTypeAutoSlide();
    if (!currentTypeKey) return;
    var data = typeGalleries[currentTypeKey];
    if (data.images.length <= 1) return;
    typeAutoSlideTimer = setInterval(function () {
      typeImgIndex = (typeImgIndex + 1) % data.images.length;
      renderTypeImage();
    }, SLIDE_DURATION);
  }

  function stopTypeAutoSlide() {
    if (typeAutoSlideTimer) clearInterval(typeAutoSlideTimer);
    typeAutoSlideTimer = null;
  }

  /* ─────────────────────────────────────────────────────────
     CIVIL MODAL LOGIC
  ───────────────────────────────────────────────────────── */
  var civilModal = document.getElementById('ref-civil-modal');
  var civilClose = document.getElementById('ref-civil-close');

  function openCivilModal() {
    civilCurrentProject = 0;
    civilImgIndex = 0;
    renderCivilProject();
    renderCivilThumbs();
    if (civilModal) {
      civilModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      document.body.classList.add('modal-open');
    }
    startCivilAutoSlide();
  }

  function closeCivilModal() {
    if (civilModal) {
      civilModal.classList.remove('active');
      document.body.style.overflow = '';
      document.body.classList.remove('modal-open');
    }
    stopCivilAutoSlide();
  }

  function renderCivilProject() {
    var p = civilProjects[civilCurrentProject];
    // Update project indicator dots
    document.querySelectorAll('.ref-proj-dot').forEach(function (d, i) {
      d.classList.toggle('active', i === civilCurrentProject);
    });
    // Update counter
    var counter = document.getElementById('ref-civil-counter');
    if (counter) counter.textContent = (civilCurrentProject + 1) + ' / ' + civilProjects.length;
    // Update title
    var title = document.getElementById('ref-civil-project-title');
    if (title) title.textContent = p.title;
    // Update description
    var desc = document.getElementById('ref-civil-description');
    if (desc) desc.textContent = p.description;
    // Update meta
    setMeta('ref-meta-maitre', p.maitre);
    setMeta('ref-meta-budget', p.budget);
    setMeta('ref-meta-surface', p.surface || '—');
    setMeta('ref-meta-architecte', p.architecte);
    setMeta('ref-meta-ingenieur', p.ingenieur);
    setMeta('ref-meta-etat', p.etat);
    // Reset image
    civilImgIndex = 0;
    renderCivilImage();
    // Restart auto-slide for the new project
    startCivilAutoSlide();
  }

  function setMeta(id, val) {
    var el = document.getElementById(id);
    if (el) el.textContent = val || '—';
  }

  function renderCivilImage() {
    var p = civilProjects[civilCurrentProject];
    var img = document.getElementById('ref-civil-img');
    var imgCounter = document.getElementById('ref-civil-img-counter');
    if (!img) return;
    img.style.opacity = '0';
    setTimeout(function () {
      img.src = p.images[civilImgIndex];
      img.alt = p.title;
      img.onload = function () { img.style.opacity = '1'; };
      img.onerror = function () { img.style.opacity = '1'; };
      if (img.complete) img.style.opacity = '1';
    }, 100);
    if (imgCounter) {
      if (p.images.length > 1) {
        imgCounter.textContent = (civilImgIndex + 1) + ' / ' + p.images.length;
        imgCounter.style.display = 'block';
      } else {
        imgCounter.style.display = 'none';
      }
    }
    // Update image dots
    renderCivilImgDots();
  }

  function renderCivilImgDots() {
    var p = civilProjects[civilCurrentProject];
    var container = document.getElementById('ref-civil-img-dots');
    if (!container) return;
    container.innerHTML = '';
    if (p.images.length <= 1) return;
    p.images.forEach(function (_, i) {
      var d = document.createElement('span');
      d.className = 'ref-img-dot' + (i === civilImgIndex ? ' active' : '');
      d.addEventListener('click', function () {
        civilImgIndex = i;
        renderCivilImage();
        startCivilAutoSlide(); // Reset timer on manual click
      });
      container.appendChild(d);
    });
  }

  function renderCivilThumbs() {
    var container = document.getElementById('ref-civil-thumbs');
    if (!container) return;
    container.innerHTML = '';
    civilProjects.forEach(function (p, i) {
      var btn = document.createElement('button');
      btn.className = 'ref-thumb-btn' + (i === civilCurrentProject ? ' active' : '');
      btn.setAttribute('data-index', i);
      btn.title = p.title;
      // Use first image as thumb if available
      if (p.images && p.images[0]) {
        var img = document.createElement('img');
        img.src = p.images[0];
        img.alt = p.title;
        btn.appendChild(img);
      }
      var label = document.createElement('span');
      label.textContent = p.title;
      btn.appendChild(label);
      btn.addEventListener('click', function () {
        civilCurrentProject = i;
        civilImgIndex = 0;
        container.querySelectorAll('.ref-thumb-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        renderCivilProject();
      });
      container.appendChild(btn);
    });
  }

  /* ─────────────────────────────────────────────────────────
     TYPE MODAL LOGIC (Hospitalier / Industriels / Résidentiels)
  ───────────────────────────────────────────────────────── */
  var typeModal = document.getElementById('ref-type-modal');
  var typeClose = document.getElementById('ref-type-close');

  function openTypeModal(key) {
    currentTypeKey = key;
    typeImgIndex = 0;
    typeCurrentRef = 0;
    var data = typeGalleries[key];
    // Set title
    var title = document.getElementById('ref-type-title');
    if (title) title.textContent = data.title;
    // Render image
    renderTypeImage();
    // Render references list
    renderRefList();
    if (typeModal) {
      typeModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      document.body.classList.add('modal-open');
    }
    startTypeAutoSlide();
  }

  function closeTypeModal() {
    if (typeModal) {
      typeModal.classList.remove('active');
      document.body.style.overflow = '';
      document.body.classList.remove('modal-open');
    }
    currentTypeKey = null;
    stopTypeAutoSlide();
  }

  function renderTypeImage() {
    if (!currentTypeKey) return;
    var data = typeGalleries[currentTypeKey];
    var imgs = data.images;
    var imgEl = document.getElementById('ref-type-img');
    var imgCtr = document.getElementById('ref-type-img-counter');
    if (!imgEl) return;
    imgEl.style.opacity = '0';
    setTimeout(function () {
      imgEl.src = imgs[typeImgIndex];
      imgEl.onload = function () { imgEl.style.opacity = '1'; };
      imgEl.onerror = function () { imgEl.style.opacity = '1'; };
      if (imgEl.complete) imgEl.style.opacity = '1';
    }, 100);
    if (imgCtr) imgCtr.textContent = (typeImgIndex + 1) + ' / ' + imgs.length;
    // Update dots
    var dotsEl = document.getElementById('ref-type-img-dots');
    if (dotsEl) {
      dotsEl.innerHTML = '';
      imgs.forEach(function (_, i) {
        var d = document.createElement('span');
        d.className = 'ref-img-dot' + (i === typeImgIndex ? ' active' : '');
        d.addEventListener('click', function () {
          typeImgIndex = i;
          renderTypeImage();
          startTypeAutoSlide(); // Reset timer
        });
        dotsEl.appendChild(d);
      });
    }
  }

  function renderRefList() {
    if (!currentTypeKey) return;
    var data = typeGalleries[currentTypeKey];
    var container = document.getElementById('ref-type-list');
    if (!container) return;
    container.innerHTML = '';
    data.references.forEach(function (ref, i) {
      var item = document.createElement('div');
      item.className = 'ref-list-item' + (i === 0 ? ' active' : '');
      item.setAttribute('data-index', i);

      /* ── Header (always visible) ── */
      var header = document.createElement('div');
      header.className = 'ref-list-header';

      var num = document.createElement('span');
      num.className = 'ref-list-num';
      num.textContent = String(i + 1).padStart(2, '0');

      var projectTitle = document.createElement('span');
      projectTitle.className = 'ref-list-title';
      projectTitle.textContent = ref.title;

      var chevron = document.createElement('span');
      chevron.className = 'ref-list-chevron';
      chevron.innerHTML = '&#8250;';

      header.appendChild(num);
      header.appendChild(projectTitle);
      header.appendChild(chevron);

      /* ── Body (expanded details) ── */
      var body = document.createElement('div');
      body.className = 'ref-list-body';

      /* Description block */
      var descBlock = '<div class="ref-list-desc-block">' +
        '<span class="ref-list-section-label"><i class="lnr lnr-file-empty"></i> Description du projet</span>' +
        '<p class="ref-list-detail">' + ref.description + '</p>' +
        '</div>';

      /* Metadata grid */
      var metaBlock = '<div class="ref-list-meta-grid">';

      metaBlock += '<div class="ref-list-meta-item">' +
        '<span class="ref-list-meta-label"><i class="lnr lnr-user"></i> Maître d\'ouvrage</span>' +
        '<span class="ref-list-meta-value">' + ref.maitre + '</span>' +
        '</div>';

      metaBlock += '<div class="ref-list-meta-item">' +
        '<span class="ref-list-meta-label"><i class="lnr lnr-pencil"></i> Maître d\'œuvre</span>' +
        '<span class="ref-list-meta-value">' + (ref.maitreOeuvre || '—') + '</span>' +
        '</div>';

      metaBlock += '<div class="ref-list-meta-item">' +
        '<span class="ref-list-meta-label"><i class="lnr lnr-tag"></i> Estimation</span>' +
        '<span class="ref-list-meta-value">' + (ref.estimation || ref.budget || '—') + '</span>' +
        '</div>';

      if (ref.surface) {
        metaBlock += '<div class="ref-list-meta-item">' +
          '<span class="ref-list-meta-label"><i class="lnr lnr-layers"></i> Surface</span>' +
          '<span class="ref-list-meta-value">' + ref.surface + '</span>' +
          '</div>';
      }

      metaBlock += '<div class="ref-list-meta-item ref-list-meta-etat">' +
        '<span class="ref-list-meta-label"><i class="lnr lnr-checkmark-circle"></i> État du projet</span>' +
        '<span class="ref-etat-pill">' + ref.etat + '</span>' +
        '</div>';

      metaBlock += '</div>'; /* end meta-grid */

      body.innerHTML = descBlock + metaBlock;

      item.appendChild(header);
      item.appendChild(body);

      header.addEventListener('click', function () {
        var wasActive = item.classList.contains('active');
        container.querySelectorAll('.ref-list-item').forEach(function (it) { it.classList.remove('active'); });
        if (!wasActive) item.classList.add('active');
      });

      container.appendChild(item);
    });
  }

  /* ─────────────────────────────────────────────────────────
     EVENT WIRING
  ───────────────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {

    // Category cards
    var cards = document.querySelectorAll('.ref-cat-card');
    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        var type = card.getAttribute('data-type');
        if (type === 'civils') openCivilModal();
        else openTypeModal(type);
      });
    });

    // Civil modal close
    if (civilClose) civilClose.addEventListener('click', closeCivilModal);
    if (civilModal) civilModal.addEventListener('click', function (e) {
      if (e.target === civilModal) closeCivilModal();
    });

    // Civil prev/next project
    var prevProj = document.getElementById('ref-civil-prev-proj');
    var nextProj = document.getElementById('ref-civil-next-proj');
    if (prevProj) prevProj.addEventListener('click', function () {
      civilCurrentProject = (civilCurrentProject - 1 + civilProjects.length) % civilProjects.length;
      civilImgIndex = 0;
      // Sync thumb active state
      var container = document.getElementById('ref-civil-thumbs');
      if (container) {
        container.querySelectorAll('.ref-thumb-btn').forEach(function (b, i) {
          b.classList.toggle('active', i === civilCurrentProject);
        });
      }
      renderCivilProject();
    });
    if (nextProj) nextProj.addEventListener('click', function () {
      civilCurrentProject = (civilCurrentProject + 1) % civilProjects.length;
      civilImgIndex = 0;
      var container = document.getElementById('ref-civil-thumbs');
      if (container) {
        container.querySelectorAll('.ref-thumb-btn').forEach(function (b, i) {
          b.classList.toggle('active', i === civilCurrentProject);
        });
      }
      renderCivilProject();
    });

    // Civil image prev/next
    var prevImg = document.getElementById('ref-civil-prev-img');
    var nextImg = document.getElementById('ref-civil-next-img');
    if (prevImg) prevImg.addEventListener('click', function () {
      var p = civilProjects[civilCurrentProject];
      civilImgIndex = (civilImgIndex - 1 + p.images.length) % p.images.length;
      renderCivilImage();
      startCivilAutoSlide();
    });
    if (nextImg) nextImg.addEventListener('click', function () {
      var p = civilProjects[civilCurrentProject];
      civilImgIndex = (civilImgIndex + 1) % p.images.length;
      renderCivilImage();
      startCivilAutoSlide();
    });

    // Type modal close
    if (typeClose) typeClose.addEventListener('click', closeTypeModal);
    if (typeModal) typeModal.addEventListener('click', function (e) {
      if (e.target === typeModal) closeTypeModal();
    });

    // Type image prev/next
    var typePrevImg = document.getElementById('ref-type-prev-img');
    var typeNextImg = document.getElementById('ref-type-next-img');
    if (typePrevImg) typePrevImg.addEventListener('click', function () {
      if (!currentTypeKey) return;
      var imgs = typeGalleries[currentTypeKey].images;
      typeImgIndex = (typeImgIndex - 1 + imgs.length) % imgs.length;
      renderTypeImage();
      startTypeAutoSlide();
    });
    if (typeNextImg) typeNextImg.addEventListener('click', function () {
      if (!currentTypeKey) return;
      var imgs = typeGalleries[currentTypeKey].images;
      typeImgIndex = (typeImgIndex + 1) % imgs.length;
      renderTypeImage();
      startTypeAutoSlide();
    });

  });

})();
