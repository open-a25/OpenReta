{
const DATA = {"ex":{"legpress":{"n":"Presse à cuisses","eq":"Presse à cuisses à charge guidée (assis)","mu":"Cuisses, fessiers","co":true,"lo":true,"bw":false,"r":0.8,"tip":"Pieds écartés à largeur d'épaules, bas du dos contre le dossier, ne verrouille pas complètement les genoux.","steps":["Dos et tête contre le dossier, pieds à largeur de hanches au milieu de la plateforme, pointes légèrement vers l'extérieur.","Retire la sécurité et descends lentement la plateforme jusqu'à ce que tes genoux forment environ un angle droit.","Pousse avec toute la plante du pied, ne verrouille pas complètement les genoux en haut."],"mis":["Les fessiers décollent du dossier en bas","Les genoux rentrent vers l'intérieur","Genoux complètement verrouillés en haut"]},"hack":{"n":"Hack squat","eq":"Machine hack squat","mu":"Avant des cuisses, fessiers","co":true,"lo":true,"bw":false,"r":0.4,"tip":"Dos bien plaqué contre le dossier, descends aussi bas que possible avec une bonne technique, genoux dans l'axe des pieds.","steps":["Épaules sous les coussins, dos à plat contre le dossier, pieds à largeur d'épaules sur la plateforme.","Fléchis lentement les genoux, aussi bas que possible avec une bonne technique, genoux orientés vers les pointes de pied.","Pousse de façon régulière à travers les talons."],"mis":["Les talons décollent","Le dos décolle du dossier","Descente trop rapide"]},"smithsquat":{"n":"Squat à la Smith machine","eq":"Smith machine (cadre guidé)","mu":"Cuisses, fessiers","co":true,"lo":true,"bw":false,"r":0.35,"tip":"Pieds légèrement devant la barre, poitrine sortie, au moins jusqu'à la parallèle. Indique le poids sans la barre.","steps":["Place la barre sur le haut du dos, pieds un peu devant la barre et à largeur d'épaules.","Hanches vers l'arrière et vers le bas, buste droit, jusqu'à ce que les cuisses soient au moins à l'horizontale.","Remonte avec force, reste stable un instant en haut."],"mis":["Dos rond en bas","Les genoux basculent vers l'intérieur","La barre repose sur la nuque au lieu du muscle"]},"legext":{"n":"Leg extension","eq":"Machine leg extension","mu":"Avant des cuisses","co":false,"lo":true,"bw":false,"r":0.3,"tip":"Aligne l'axe de rotation avec les genoux, tiens 1 seconde en haut.","steps":["Règle le dossier pour que les genoux soient au niveau de l'axe, coussin juste au-dessus de la cheville.","Tends les jambes de façon contrôlée et contracte 1 seconde en haut.","Redescends lentement sans reposer la charge."],"mis":["Élan avec les hanches","La charge retombe","Mauvais axe, douleur au genou"]},"legcurl":{"n":"Leg curl assis","eq":"Machine leg curl (assis)","mu":"Arrière des cuisses","co":false,"lo":true,"bw":false,"r":0.25,"tip":"Coussin bien serré sur les cuisses, reviens lentement en extension.","steps":["Genoux au niveau de l'axe, règle le coussin fermement sur les cuisses.","Tire les talons vers le bas et vers l'arrière avec force.","Reviens lentement jusqu'à ce que les jambes soient presque tendues."],"mis":["Le haut du corps se balance","Mouvement trop court","La charge revient brusquement"]},"lyingcurl":{"n":"Leg curl allongé","eq":"Machine leg curl (allongé)","mu":"Arrière des cuisses","co":false,"lo":true,"bw":false,"r":0.2,"tip":"Les hanches restent sur le coussin, pas d'élan.","steps":["Ventre sur le coussin, genoux juste après le banc, coussin au-dessus du talon.","Tire les talons vers les fessiers, les hanches restent en bas.","Redescends de façon contrôlée."],"mis":["Les hanches se soulèvent","Élan","Demi-mouvements"]},"glute":{"n":"Hip thrust / machine à fessiers","eq":"Machine à fessiers ou Smith machine","mu":"Fessiers","co":true,"lo":true,"bw":false,"r":0.5,"tip":"Tiens brièvement en haut et contracte les fessiers, menton légèrement rentré.","steps":["Haut du dos sur un banc ou un coussin, pieds à largeur de hanches, coussin ou barre sur les hanches.","Monte les hanches jusqu'à ce que le buste et les cuisses forment une ligne. Contracte les fessiers 1 seconde en haut.","Redescends lentement, menton légèrement rentré."],"mis":["Dos cambré en haut","Pousser avec le bas du dos au lieu des fessiers","Pieds trop loin"]},"adductor":{"n":"Adducteurs","eq":"Machine à adducteurs","mu":"Intérieur des cuisses","co":false,"lo":true,"bw":false,"r":0.3,"tip":"Ferme de façon contrôlée et ouvre lentement.","steps":["Assieds-toi droit, jambes contre les coussins, choisis une ouverture de départ avec un étirement agréable.","Ferme les jambes de façon contrôlée.","Rouvre lentement."],"mis":["Ouverture de départ trop grande","Mouvement saccadé"]},"abductor":{"n":"Abducteurs","eq":"Machine à abducteurs","mu":"Côté des fessiers","co":false,"lo":true,"bw":false,"r":0.3,"tip":"Buste légèrement penché en avant, tiens brièvement à l'extérieur.","steps":["Assis droit ou légèrement penché en avant, genoux contre les coussins.","Pousse les jambes vers l'extérieur et tiens brièvement.","Reviens lentement."],"mis":["Élan","La charge claque en revenant"]},"calf":{"n":"Mollets debout","eq":"Machine à mollets","mu":"Mollets","co":false,"lo":true,"bw":false,"r":0.5,"tip":"Amplitude complète, bref étirement en bas, contraction en haut.","steps":["Avant du pied sur le bord, talons dans le vide, genoux presque tendus.","Monte le plus haut possible sur la pointe des pieds, tiens brièvement en haut.","Redescends lentement jusqu'à ce que les mollets soient étirés."],"mis":["Mouvement trop court","Rebondir au lieu de contrôler"]},"chestpress":{"n":"Développé couché à la machine","eq":"Machine de développé couché","mu":"Pectoraux, triceps","co":true,"lo":false,"bw":false,"r":0.35,"tip":"Règle le siège pour que les poignées soient à mi-hauteur de la poitrine, épaules basses.","steps":["Règle le siège pour que les poignées soient à mi-hauteur de la poitrine. Omoplates serrées et vers le bas.","Pousse les poignées vers l'avant jusqu'à ce que les bras soient presque tendus.","Reviens lentement jusqu'à sentir un léger étirement dans la poitrine."],"mis":["Les épaules partent vers l'avant ou vers le haut","Coudes complètement verrouillés","Poignées trop hautes"]},"inclinepress":{"n":"Développé incliné à la machine","eq":"Machine inclinée ou Smith machine","mu":"Haut des pectoraux, épaules","co":true,"lo":false,"bw":false,"r":0.3,"tip":"Omoplates serrées, coudes légèrement fléchis.","steps":["Assis ou allongé légèrement incliné, omoplates serrées, pieds bien au sol.","Pousse la charge en oblique vers le haut.","Redescends de façon contrôlée jusqu'au haut de la poitrine."],"mis":["Dos cambré","Coudes très écartés à 90 degrés","Demi-mouvements"]},"fly":{"n":"Butterfly","eq":"Machine butterfly","mu":"Pectoraux","co":false,"lo":false,"bw":false,"r":0.2,"tip":"Bras légèrement fléchis, mouvement depuis la poitrine, ouvre lentement.","steps":["Règle le siège pour que les poignées soient à hauteur d'épaules, bras légèrement fléchis.","Ramène les bras en arc de cercle devant la poitrine.","Ouvre lentement jusqu'à ce que la poitrine soit étirée."],"mis":["Bras trop fléchis (ça devient un développé)","Ouvrir trop loin vers l'arrière"]},"shoulderpress":{"n":"Développé épaules","eq":"Machine développé épaules","mu":"Épaules, triceps","co":true,"lo":false,"bw":false,"r":0.2,"tip":"Dos contre le dossier, ne cambre pas.","steps":["Règle le siège pour que les poignées partent à peu près à hauteur d'épaules, dos contre le dossier.","Pousse vers le haut sans verrouiller complètement les coudes.","Redescends lentement jusqu'à hauteur d'épaules."],"mis":["Dos cambré","Tête projetée vers l'avant"]},"lateral":{"n":"Élévations latérales","eq":"Machine à élévations latérales","mu":"Épaules latérales","co":false,"lo":false,"bw":false,"r":0.08,"tip":"Jusqu'à hauteur d'épaules, sans élan, garde les épaules basses.","steps":["Bras sur le côté contre les coussins ou poignées tenues souplement, épaules basses.","Monte les bras sur le côté jusqu'à hauteur d'épaules, coudes légèrement fléchis.","Redescends lentement."],"mis":["Les épaules montent vers les oreilles","Élan","Charge trop lourde"]},"revfly":{"n":"Butterfly inversé","eq":"Machine butterfly (inversée)","mu":"Arrière des épaules, haut du dos","co":false,"lo":false,"bw":false,"r":0.12,"tip":"Poitrine contre le coussin, ramène les bras presque tendus vers l'arrière.","steps":["Assis face au coussin, poignées à hauteur d'épaules, bras presque tendus.","Ramène les bras vers l'arrière jusqu'à ce qu'ils soient dans le prolongement des épaules.","Reviens lentement."],"mis":["Serrer les omoplates au lieu de faire travailler l'arrière des épaules","Trop lourd, mouvement trop court"]},"facepull":{"n":"Face pulls","eq":"Poulie avec corde","mu":"Arrière des épaules","co":false,"lo":false,"bw":false,"r":0.12,"tip":"Tire la corde vers le front, coudes hauts.","steps":["Corde à la poulie à hauteur de tête, saisis-la à deux mains, recule d'un pas.","Tire la corde vers le front, coudes hauts et bien écartés.","Relâche vers l'avant de façon contrôlée."],"mis":["Se pencher en arrière","Coudes trop bas"]},"latpull":{"n":"Tirage vertical large","eq":"Machine de tirage vertical","mu":"Dorsaux, biceps","co":true,"lo":false,"bw":false,"r":0.4,"tip":"Tire vers le haut de la poitrine, poitrine sortie, ne te penche pas trop en arrière.","steps":["Cuisses sous les coussins, saisis la barre un peu plus large que les épaules.","Poitrine sortie, tire la barre vers le haut de la poitrine, coudes vers le bas et l'arrière.","Laisse remonter lentement jusqu'à ce que les bras soient tendus."],"mis":["Se pencher loin en arrière","Tirer la barre derrière la nuque","Tirer seulement avec les bras"]},"closelat":{"n":"Tirage vertical serré","eq":"Tirage vertical avec poignée en V","mu":"Dorsaux, biceps","co":true,"lo":false,"bw":false,"r":0.4,"tip":"Tire vers le bas, coudes près du corps.","steps":["Accroche la poignée en V, cuisses sous les coussins.","Tire la poignée vers la poitrine, coudes près du corps.","Reviens de façon contrôlée, bref étirement en haut."],"mis":["Élan avec le haut du corps","Les épaules montent"]},"seatedrow":{"n":"Rowing assis à la machine","eq":"Machine de rowing avec appui poitrine","mu":"Haut du dos, biceps","co":true,"lo":false,"bw":false,"r":0.4,"tip":"Poitrine sur le coussin, serre les omoplates.","steps":["Poitrine contre le coussin, règle le siège pour que les poignées soient à hauteur de poitrine.","Tire les poignées vers l'arrière et serre les omoplates.","Laisse revenir lentement vers l'avant, bras tendus."],"mis":["La poitrine décolle du coussin","Tirer seulement avec les bras"]},"cablerow":{"n":"Rowing à la poulie","eq":"Tirage horizontal assis","mu":"Dos, biceps","co":true,"lo":false,"bw":false,"r":0.4,"tip":"Haut du corps immobile, tire la poignée vers le ventre.","steps":["Pieds sur la plateforme, genoux légèrement fléchis, buste droit.","Tire la poignée vers le ventre, omoplates serrées.","Tends lentement les bras, le haut du corps reste immobile."],"mis":["Se balancer d'avant en arrière avec le buste","Dos rond"]},"hyperext":{"n":"Extension lombaire","eq":"Banc à lombaires","mu":"Bas du dos, fessiers","co":false,"lo":false,"bw":true,"r":0.0,"tip":"Lentement jusqu'à l'horizontale, ne cambre pas en hyperextension.","steps":["Hanches au bord du coussin, talons sous le rouleau, bras devant la poitrine.","Penche lentement le buste vers le bas.","Remonte jusqu'à être aligné avec les jambes, pas plus loin."],"mis":["Hyperextension en cambrant","Élan"]},"bicepsmachine":{"n":"Machine à biceps","eq":"Machine curl biceps","mu":"Biceps","co":false,"lo":false,"bw":false,"r":0.15,"tip":"Coudes au niveau de l'axe, redescends lentement.","steps":["Bras sur le coussin, coudes au niveau de l'axe.","Fléchis les poignées vers les épaules.","Reviens lentement jusqu'à une extension presque complète."],"mis":["Les coudes décollent du coussin","Élan"]},"cablecurl":{"n":"Curl biceps à la poulie","eq":"Poulie avec barre droite","mu":"Biceps","co":false,"lo":false,"bw":false,"r":0.15,"tip":"Les coudes restent le long du corps.","steps":["Debout face à la poulie, barre en bas, prise en supination.","Fléchis la barre vers les épaules, les coudes restent le long du corps.","Tends lentement."],"mis":["Le haut du corps se balance","Les coudes avancent"]},"pushdown":{"n":"Extension triceps à la poulie","eq":"Poulie avec corde ou barre","mu":"Triceps","co":false,"lo":false,"bw":false,"r":0.18,"tip":"Bras collés au corps, tends complètement en bas.","steps":["Debout face à la poulie, bras collés au corps.","Pousse la corde ou la barre vers le bas jusqu'à ce que les bras soient tendus.","Reviens lentement jusqu'à environ hauteur de poitrine."],"mis":["Les coudes partent vers l'avant","Le haut du corps pousse aussi"]},"overheadtri":{"n":"Extension triceps au-dessus de la tête à la poulie","eq":"Poulie avec corde","mu":"Triceps","co":false,"lo":false,"bw":false,"r":0.12,"tip":"Coudes vers l'avant, étirement complet.","steps":["Dos à la poulie, corde derrière la tête, légère position fente.","Tends les bras vers l'avant et le haut, les coudes restent serrés.","Reviens lentement dans l'étirement."],"mis":["Les coudes s'écartent beaucoup","Dos cambré"]},"abmachine":{"n":"Machine à abdos","eq":"Machine à abdos (crunch)","mu":"Abdos","co":false,"lo":false,"bw":false,"r":0.25,"tip":"Enroule le haut du corps, ne tire pas avec les bras.","steps":["Bloque les pieds, tiens les poignées souplement.","Enroule le haut du corps, ce sont les abdos qui tirent, pas les bras.","Redresse-toi lentement."],"mis":["Tirer avec les bras","Élan"]},"dbbench":{"n":"Développé couché aux haltères","eq":"Haltères et banc plat","mu":"Pectoraux, triceps","co":true,"lo":false,"bw":false,"r":0.14,"tip":"Indique le poids par main. Descends les haltères de façon contrôlée jusqu'à côté de la poitrine.","steps":["Allongé sur le banc plat, haltères au-dessus de la poitrine, omoplates serrées.","Descends lentement les haltères sur les côtés de la poitrine, coudes à environ 45 degrés du corps.","Pousse vers le haut, les haltères se rapprochent légèrement."],"mis":["Les haltères s'entrechoquent en haut","Les fessiers décollent du banc"]},"cablefly":{"n":"Écarté à la poulie vis-à-vis","eq":"Poulie double","mu":"Pectoraux","co":false,"lo":false,"bw":false,"r":0.08,"tip":"Indique le poids par côté. Ramène les mains devant la poitrine.","steps":["Debout au centre entre les poulies, un pas en avant, buste légèrement penché en avant.","Ramène les poignées en arc de cercle devant le corps, bras légèrement fléchis.","Reviens de façon contrôlée dans l'étirement."],"mis":["Élan avec le haut du corps","Les épaules montent"]},"dbpress":{"n":"Développé épaules aux haltères","eq":"Haltères et banc avec dossier","mu":"Épaules, triceps","co":true,"lo":false,"bw":false,"r":0.1,"tip":"Indique le poids par main. Dos contre le dossier.","steps":["Assis droit sur le banc avec dossier, haltères à hauteur d'épaules, paumes vers l'avant.","Pousse les haltères vers le haut.","Redescends de façon contrôlée jusqu'à hauteur d'épaules."],"mis":["Le dos décolle du dossier","Balancer les haltères"]},"cablelateral":{"n":"Élévation latérale à la poulie","eq":"Poulie à un bras","mu":"Épaules latérales","co":false,"lo":false,"bw":false,"r":0.04,"tip":"Poids par bras. Le câble passe derrière le corps.","steps":["Debout de côté par rapport à la poulie, poignée dans la main éloignée, le câble passe devant ou derrière le corps.","Monte le bras sur le côté jusqu'à hauteur d'épaule.","Reviens lentement, garde la tension."],"mis":["Le haut du corps penche sur le côté","Élan"]},"dbrow":{"n":"Rowing haltère à un bras","eq":"Haltère et banc plat","mu":"Dos, biceps","co":true,"lo":false,"bw":false,"r":0.2,"tip":"Genou et main sur le banc, tire l'haltère vers la hanche.","steps":["Genou et main sur le banc, dos droit, l'haltère pend sous l'épaule.","Tire l'haltère vers la hanche, coude près du corps.","Redescends lentement."],"mis":["Le haut du corps pivote","Haltère vers la poitrine au lieu de la hanche"]},"dbcurl":{"n":"Curls aux haltères","eq":"Haltères","mu":"Biceps","co":false,"lo":false,"bw":false,"r":0.08,"tip":"Poids par main. Les coudes restent le long du corps.","steps":["Debout bien droit, haltères le long du corps, paumes vers l'avant.","Fléchis les haltères vers les épaules.","Redescends de façon contrôlée."],"mis":["Élan avec le dos","Demi-mouvements"]},"lunges":{"n":"Fentes avec haltères","eq":"Haltères","mu":"Jambes, fessiers","co":true,"lo":true,"bw":false,"r":0.12,"tip":"Poids par main. Le genou arrière descend presque jusqu'au sol.","steps":["Debout bien droit, un haltère dans chaque main.","Grand pas en avant, descends le genou arrière presque jusqu'au sol.","Repousse avec le talon avant, change de côté."],"mis":["Le genou avant rentre vers l'intérieur","Le buste tombe vers l'avant","Pas trop petit"]},"rdl":{"n":"Soulevé de terre roumain (haltères)","eq":"Haltères","mu":"Arrière des cuisses, fessiers","co":true,"lo":true,"bw":false,"r":0.2,"tip":"Poids par main. Hanches vers l'arrière, dos droit.","steps":["Pieds à largeur de hanches, haltères devant les cuisses, genoux légèrement fléchis.","Pousse les hanches vers l'arrière, guide les haltères près des jambes jusqu'à environ sous les genoux.","Pousse les hanches vers l'avant et redresse-toi."],"mis":["Dos rond","Haltères loin du corps","Fléchir les genoux au lieu des hanches"]},"cablecrunch":{"n":"Crunch à la poulie","eq":"Poulie avec corde","mu":"Abdos","co":false,"lo":false,"bw":false,"r":0.3,"tip":"À genoux, enroule le haut du corps vers le bas.","steps":["À genoux devant la poulie, tiens la corde à côté de la tête.","Enroule le haut du corps vers le bas, coudes vers les genoux.","Reviens de façon contrôlée, les hanches restent immobiles."],"mis":["Fléchir depuis les hanches au lieu des abdos"]},"legraise":{"n":"Relevés de jambes suspendu","eq":"Barre de traction ou station de dips","mu":"Abdos","co":false,"lo":false,"bw":true,"r":0.0,"tip":"Sans élan, enroule légèrement le bassin.","steps":["Suspends-toi à la barre ou prends appui dans la station de dips.","Monte les jambes, enroule légèrement le bassin.","Redescends lentement sans te balancer."],"mis":["Élan","Dos cambré"]},"dipmachine":{"n":"Machine à triceps (dips)","eq":"Machine à dips à charge guidée","mu":"Triceps, bas des pectoraux","co":true,"lo":false,"bw":false,"r":0.35,"tip":"Buste droit, coudes près du corps.","steps":["Règle le siège pour que les poignées soient à hauteur des côtes basses.","Pousse les poignées vers le bas jusqu'à ce que les bras soient presque tendus.","Reviens lentement jusqu'à ce que les coudes forment environ un angle droit."],"mis":["Les épaules montent","Le buste bascule vers l'avant"]},"backext":{"n":"Machine à lombaires","eq":"Machine à lombaires à charge guidée","mu":"Bas du dos, fessiers","co":false,"lo":false,"bw":false,"r":0.35,"tip":"Mouvement depuis les hanches, le dos reste droit.","steps":["Rouleau à hauteur des omoplates, pieds bien posés sur l'appui.","Pousse le buste vers l'arrière de façon contrôlée jusqu'à dépasser légèrement la verticale.","Reviens lentement vers l'avant."],"mis":["Se jeter en arrière brusquement","Hyperextension en cambrant"]},"bbsquat":{"n":"Squat à la barre","eq":"Barre et rack à squat","mu":"Cuisses, fessiers","co":true,"lo":true,"bw":false,"r":0.45,"tip":"Règle les barres de sécurité juste sous ta position la plus basse. Note le poids barre comprise (une barre fait souvent 20 kg).","steps":["Place la barre sur le haut du dos dans le rack, décroche-la et recule de deux petits pas.","Inspire profondément, gaine le ventre, hanches en arrière et vers le bas jusqu'à ce que les cuisses soient au moins à l'horizontale.","Remonte avec force, genoux dans l'axe des orteils."],"mis":["Les talons décollent","Les genoux basculent vers l'intérieur","Dos qui s'arrondit en bas"]},"bbbench":{"n":"Développé couché à la barre","eq":"Barre et banc plat avec support","mu":"Pectoraux, triceps, épaules avant","co":true,"lo":false,"bw":false,"r":0.38,"tip":"Séries lourdes avec un partenaire ou des barres de sécurité. Note le poids barre comprise (une barre fait souvent 20 kg).","steps":["Allonge-toi sur le banc, les yeux sous la barre, omoplates serrées et basses.","Prends la barre un peu plus large que les épaules, décroche-la et descends-la contrôlée vers le bas des pectoraux.","Touche brièvement, sans rebond, et pousse vers le haut."],"mis":["La barre rebondit sur la poitrine","Les fessiers décollent du banc","Coudes complètement écartés sur les côtés"]},"deadlift":{"n":"Soulevé de terre à la barre","eq":"Barre et disques","mu":"Fessiers, ischio-jambiers, dos","co":true,"lo":true,"bw":false,"r":0.55,"tip":"Le dos reste droit tout le temps, la barre reste près du corps. Note le poids barre comprise (une barre fait souvent 20 kg).","steps":["Milieu du pied sous la barre, prise largeur d'épaules, tibias contre la barre.","Poitrine sortie, dos droit, crée de la tension, puis pousse le sol avec les jambes.","En haut, tends complètement les hanches sans te pencher en arrière, puis repose la barre de façon contrôlée."],"mis":["Dos rond","La barre s'éloigne du corps","À-coup au lieu de tension au départ"]},"bbrow":{"n":"Rowing barre buste penché","eq":"Barre","mu":"Dos, biceps, épaules arrière","co":true,"lo":false,"bw":false,"r":0.32,"tip":"Buste penché à environ 45 degrés, dos droit. Note le poids barre comprise (une barre fait souvent 20 kg).","steps":["Prends la barre largeur d'épaules, fléchis légèrement les genoux, penche le buste en avant.","Tire la barre vers le nombril, omoplates serrées.","Redescends lentement sans redresser le buste."],"mis":["Élan avec le dos","Le buste se redresse de plus en plus","Dos rond"]},"ohp":{"n":"Développé militaire debout à la barre","eq":"Barre, idéalement dans un rack","mu":"Épaules, triceps","co":true,"lo":false,"bw":false,"r":0.22,"tip":"Fessiers et ventre gainés, ne te cambre pas. Note le poids barre comprise (une barre fait souvent 20 kg).","steps":["Barre devant à hauteur des épaules, prise un peu plus large que les épaules.","Tête légèrement en arrière, pousse la barre droit vers le haut jusqu'à bras tendus.","Redescends contrôlé à hauteur des épaules."],"mis":["Dos cambré","Élan avec les jambes","La barre passe loin devant la tête"]},"pullup":{"n":"Tractions","eq":"Barre de traction","mu":"Dos, biceps","co":true,"lo":false,"bw":true,"r":0,"tip":"Trop dur ? Avec un élastique ou la machine de traction assistée. Trop facile ? Ajoute du poids avec une ceinture.","steps":["Prends la barre un peu plus large que les épaules, en suspension complète.","Abaisse les omoplates, puis tire jusqu'à ce que le menton passe la barre.","Redescends lentement jusqu'en bas."],"mis":["Demi-répétitions","Élan avec les jambes","Les épaules montent vers les oreilles"]},"dips":{"n":"Dips aux barres parallèles","eq":"Barres parallèles","mu":"Triceps, pectoraux, épaules avant","co":true,"lo":false,"bw":true,"r":0,"tip":"Trop dur ? Commence par la machine à dips. Trop facile ? Ajoute du poids avec une ceinture.","steps":["Appuie-toi sur les barres, bras tendus, épaules basses.","Descends lentement jusqu'à ce que les bras soient à peu près à l'horizontale.","Remonte en poussant."],"mis":["Trop bas avec douleur à l'épaule","Les épaules montent","Demi-répétitions"]},"bbcurl":{"n":"Curl biceps à la barre","eq":"Barre droite ou barre EZ","mu":"Biceps","co":false,"lo":false,"bw":false,"r":0.13,"tip":"Les coudes restent collés au corps. Note le poids barre comprise.","steps":["Tiens la barre en supination, largeur d'épaules, bras tendus.","Monte sans élan.","Redescends lentement, tends complètement en bas."],"mis":["Élan avec le dos","Les coudes avancent","Seulement la moitié du mouvement"]},"dblateral":{"n":"Élévations latérales aux haltères","eq":"Haltères","mu":"Épaules latérales","co":false,"lo":false,"bw":false,"r":0.04,"tip":"Charge légère, proprement jusqu'à hauteur d'épaules, sans élan.","steps":["Debout bien droit, haltères le long du corps, coudes légèrement fléchis.","Monte les bras sur les côtés jusqu'à hauteur d'épaules.","Redescends lentement."],"mis":["Élan avec le haut du corps","Les épaules montent vers les oreilles","Bras plus hauts que les épaules"]},"dbfly":{"n":"Écarté aux haltères","eq":"Haltères et banc plat","mu":"Pectoraux","co":false,"lo":false,"bw":false,"r":0.06,"tip":"Coudes légèrement fléchis, en bas seulement jusqu'à un étirement agréable.","steps":["Allonge-toi sur le banc plat, haltères au-dessus de la poitrine, paumes face à face.","Descends les bras sur les côtés en un large arc.","Ramène-les au-dessus de la poitrine par le même arc."],"mis":["Bras complètement tendus","Descendu trop bas","Charge trop lourde"]},"dbtri":{"n":"Extension triceps au-dessus de la tête avec haltère","eq":"Haltère tenu à deux mains","mu":"Triceps","co":false,"lo":false,"bw":false,"r":0.1,"tip":"Les coudes pointent vers l'avant et le haut et restent près de la tête.","steps":["Assis ou debout, tiens un haltère à deux mains au-dessus de la tête.","Descends lentement l'haltère derrière la tête.","Tends à nouveau les bras."],"mis":["Les coudes s'écartent beaucoup","Dos cambré","Descendu trop vite"]},"dbcalf":{"n":"Mollets debout aux haltères","eq":"Haltères et une marche","mu":"Mollets","co":false,"lo":true,"bw":false,"r":0.15,"tip":"L'avant du pied sur une marche, étire brièvement en bas, tiens brièvement en haut.","steps":["Place l'avant des pieds sur une marche, haltères le long du corps.","Monte le plus haut possible sur la pointe des pieds.","Redescends lentement jusqu'à étirer les mollets."],"mis":["Rebond au lieu d'un mouvement contrôlé","Seulement la moitié du mouvement","Les genoux se fléchissent aussi"]},"dbrevfly":{"n":"Oiseau buste penché aux haltères","eq":"Haltères","mu":"Arrière des épaules, haut du dos","co":false,"lo":false,"bw":false,"r":0.03,"tip":"Buste penché, dos droit, avec une charge légère.","steps":["Fléchis légèrement les genoux, penche bien le buste, haltères pendants.","Monte les bras sur les côtés, omoplates serrées.","Redescends lentement."],"mis":["Élan avec le dos","Le buste se redresse","Charge trop lourde"]},"goblet":{"n":"Goblet squat","eq":"Haltère devant la poitrine","mu":"Cuisses, fessiers","co":true,"lo":true,"bw":false,"r":0.18,"tip":"Haltère contre la poitrine, buste droit.","steps":["Tiens l'haltère vertical devant la poitrine, pieds un peu plus larges que les épaules.","Descends profondément, coudes entre les genoux.","Remonte avec force."],"mis":["Les talons décollent","Les genoux basculent vers l'intérieur","Le buste tombe vers l'avant"]},"bbhip":{"n":"Hip thrust à la barre","eq":"Barre et banc","mu":"Fessiers, ischio-jambiers","co":true,"lo":true,"bw":false,"r":0.5,"tip":"Mousse autour de la barre, menton vers la poitrine, serre fort les fessiers en haut. Note le poids barre comprise.","steps":["Appuie le haut du dos sur le banc, barre sur les hanches, pieds largeur de hanches.","Pousse les hanches vers le haut jusqu'à aligner buste et cuisses.","Tiens brièvement en haut, puis redescends de façon contrôlée."],"mis":["Dos cambré en haut","Pousser avec les orteils au lieu des talons","Amplitude trop faible"]},"bbskull":{"n":"Barre au front à la barre EZ","eq":"Barre EZ et banc plat","mu":"Triceps","co":false,"lo":false,"bw":false,"r":0.1,"tip":"Les bras restent fixes, seuls les avant-bras bougent. Note le poids barre comprise.","steps":["Allonge-toi sur le banc plat, barre au-dessus de la poitrine bras tendus.","Fléchis seulement les avant-bras et descends la barre vers le front.","Tends à nouveau les bras."],"mis":["Les coudes s'écartent","Les bras bougent aussi","Descendu trop vite"]},"crunch":{"n":"Crunchs au sol","eq":"Tapis","mu":"Abdos","co":false,"lo":false,"bw":true,"r":0,"tip":"Lentement, sans te reposer complètement en bas. Trop facile ? Un disque sur la poitrine.","steps":["Allonge-toi sur le dos, genoux fléchis, mains aux tempes.","Enroule le buste jusqu'à décoller les omoplates.","Redescends lentement en déroulant."],"mis":["Tirer sur la tête","Prendre de l'élan","Se reposer complètement en bas"]},"bbincline":{"n":"Développé incliné à la barre","eq":"Banc incliné avec support (ex. Hammer Strength)","mu":"Haut des pectoraux, épaules avant, triceps","co":true,"lo":false,"bw":false,"r":0.32,"tip":"Règle le siège pour que la barre soit au-dessus du haut des pectoraux. Séries lourdes avec un partenaire. Note le poids barre comprise (une barre fait souvent 20 kg).","steps":["Règle le siège, allonge-toi, les yeux à peu près sous la barre, pieds bien au sol.","Prends la barre un peu plus large que les épaules, décroche-la et descends-la contrôlée vers le haut des pectoraux.","Touche brièvement, sans rebond, et pousse vers le haut."],"mis":["Les fessiers décollent du siège","La barre rebondit sur la poitrine","Coudes complètement écartés sur les côtés"]}},"figs":{"legpress":{"kind":"side","start":{"anchor":"hip","P":[0.32,0.66],"T":-50,"UA":160,"FA":110,"TH":35,"SH":150,"footdir":-30},"end":{"anchor":"hip","P":[0.32,0.66],"T":-50,"UA":160,"FA":110,"TH":60,"SH":60,"footdir":-30},"props":[["line",[0.32,0.68],[0.12,0.45],0.03],["rect",0.2,0.67,0.2,0.04],["plate","ankle",-30]]},"hack":{"kind":"side","start":{"anchor":"ankle","P":[0.45,0.88],"T":0,"UA":235,"FA":25,"TH":180,"SH":180,"footdir":90},"end":{"anchor":"ankle","P":[0.45,0.88],"T":40,"UA":265,"FA":55,"TH":95,"SH":205,"footdir":90},"props":[["weight","hand",0.035]]},"smithsquat":{"kind":"side","start":{"anchor":"ankle","P":[0.45,0.88],"T":0,"UA":235,"FA":25,"TH":180,"SH":180,"footdir":90},"end":{"anchor":"ankle","P":[0.45,0.88],"T":40,"UA":265,"FA":55,"TH":95,"SH":205,"footdir":90},"props":[["weight","hand",0.035]]},"legext":{"kind":"side","start":{"anchor":"hip","P":[0.4,0.62],"T":-8,"UA":175,"FA":110,"TH":90,"SH":180},"end":{"anchor":"hip","P":[0.4,0.62],"T":-8,"UA":175,"FA":110,"TH":90,"SH":95},"props":[["rect",0.33,0.64,0.24,0.04],["line",[0.37,0.64],[0.33,0.36],0.03],["pad","ankle"]]},"legcurl":{"kind":"side","start":{"anchor":"hip","P":[0.4,0.62],"T":-8,"UA":175,"FA":110,"TH":90,"SH":100},"end":{"anchor":"hip","P":[0.4,0.62],"T":-8,"UA":175,"FA":110,"TH":90,"SH":205},"props":[["rect",0.33,0.64,0.24,0.04],["line",[0.37,0.64],[0.33,0.36],0.03],["pad","ankle"]]},"lyingcurl":{"kind":"side","start":{"anchor":"hip","P":[0.5,0.6],"T":-90,"UA":180,"FA":180,"TH":90,"SH":92,"footdir":180},"end":{"anchor":"hip","P":[0.5,0.6],"T":-90,"UA":180,"FA":180,"TH":90,"SH":-15,"footdir":75},"props":[["rect",0.15,0.625,0.55,0.04],["pad","ankle"]]},"glute":{"kind":"side","start":{"anchor":"ankle","P":[0.7,0.88],"T":-58,"UA":120,"FA":80,"TH":50,"SH":160,"footdir":90},"end":{"anchor":"ankle","P":[0.7,0.88],"T":-88,"UA":160,"FA":110,"TH":88,"SH":180,"footdir":90},"props":[["rect",0.12,0.6,0.16,0.06],["weight","hand",0.03]]},"adductor":{"kind":"front","start":{"hipY":0.62,"arm":25,"depth":1.0,"elbow":0,"leg":65,"shin":0,"thighScale":0.6},"end":{"hipY":0.62,"arm":25,"depth":1.0,"elbow":0,"leg":12,"shin":0,"thighScale":0.6},"props":[["rect",0.36,0.24,0.28,0.4],["rect",0.32,0.62,0.36,0.04]]},"abductor":{"kind":"front","start":{"hipY":0.62,"arm":25,"depth":1.0,"elbow":0,"leg":12,"shin":0,"thighScale":0.6},"end":{"hipY":0.62,"arm":25,"depth":1.0,"elbow":0,"leg":65,"shin":0,"thighScale":0.6},"props":[["rect",0.36,0.24,0.28,0.4],["rect",0.32,0.62,0.36,0.04]]},"calf":{"kind":"side","start":{"anchor":"ankle","P":[0.5,0.88],"T":0,"UA":200,"FA":10,"TH":180,"SH":180,"footdir":90},"end":{"anchor":"ankle","P":[0.5196,0.8379],"T":0,"UA":200,"FA":10,"TH":180,"SH":180,"footdir":140},"props":[["weight","hand",0.025]]},"chestpress":{"kind":"side","start":{"anchor":"hip","P":[0.35,0.62],"T":-5,"UA":245,"FA":95,"TH":90,"SH":180},"end":{"anchor":"hip","P":[0.35,0.62],"T":-5,"UA":95,"FA":92,"TH":90,"SH":180},"props":[["rect",0.27,0.64,0.2,0.04],["line",[0.31,0.64],[0.29,0.3],0.035],["weight","hand",0.022]]},"inclinepress":{"kind":"side","start":{"anchor":"hip","P":[0.38,0.64],"T":-35,"UA":215,"FA":55,"TH":85,"SH":175},"end":{"anchor":"hip","P":[0.38,0.64],"T":-35,"UA":55,"FA":55,"TH":85,"SH":175},"props":[["line",[0.38,0.67],[0.2,0.43],0.035],["rect",0.3,0.66,0.18,0.04],["weight","hand",0.025]]},"fly":{"kind":"front","start":{"hipY":0.62,"arm":95,"depth":1.0,"elbow":-15,"leg":22,"shin":0,"thighScale":0.45},"end":{"hipY":0.62,"arm":95,"depth":0.12,"elbow":-15,"leg":22,"shin":0,"thighScale":0.45},"props":[["rect",0.36,0.24,0.28,0.4],["rect",0.32,0.62,0.36,0.04]],"flags":["weight"]},"shoulderpress":{"kind":"side","start":{"anchor":"hip","P":[0.42,0.62],"T":0,"UA":200,"FA":5,"TH":90,"SH":180},"end":{"anchor":"hip","P":[0.42,0.62],"T":0,"UA":5,"FA":0,"TH":90,"SH":180},"props":[["rect",0.34,0.64,0.2,0.04],["line",[0.38,0.64],[0.38,0.3],0.035],["weight","hand",0.028]]},"lateral":{"kind":"front","start":{"hipY":0.52,"arm":12,"depth":1.0,"elbow":5,"leg":8,"shin":0,"thighScale":1},"end":{"hipY":0.52,"arm":88,"depth":1.0,"elbow":5,"leg":8,"shin":0,"thighScale":1},"flags":["weight"]},"revfly":{"kind":"front","start":{"hipY":0.62,"arm":95,"depth":0.12,"elbow":-5,"leg":22,"shin":0,"thighScale":0.45},"end":{"hipY":0.62,"arm":95,"depth":1.0,"elbow":-5,"leg":22,"shin":0,"thighScale":0.45},"props":[["rect",0.36,0.24,0.28,0.4],["rect",0.32,0.62,0.36,0.04]],"flags":["weight"]},"facepull":{"kind":"side","start":{"anchor":"ankle","P":[0.4,0.88],"T":-5,"UA":82,"FA":82,"TH":180,"SH":180,"footdir":90},"end":{"anchor":"ankle","P":[0.4,0.88],"T":-5,"UA":300,"FA":40,"TH":180,"SH":180,"footdir":90},"props":[["cable",[0.95,0.3],"hand"],["weight","hand",0.02]]},"latpull":{"kind":"side","start":{"anchor":"hip","P":[0.45,0.66],"T":-8,"UA":8,"FA":5,"TH":90,"SH":180},"end":{"anchor":"hip","P":[0.45,0.66],"T":-14,"UA":205,"FA":15,"TH":90,"SH":180},"props":[["rect",0.36,0.68,0.2,0.04],["cable",[0.5,0.04],"hand"],["weight","hand",0.02]]},"closelat":{"kind":"side","start":{"anchor":"hip","P":[0.45,0.66],"T":-8,"UA":8,"FA":5,"TH":90,"SH":180},"end":{"anchor":"hip","P":[0.45,0.66],"T":-14,"UA":205,"FA":15,"TH":90,"SH":180},"props":[["rect",0.36,0.68,0.2,0.04],["cable",[0.5,0.04],"hand"],["weight","hand",0.02]]},"seatedrow":{"kind":"side","start":{"anchor":"hip","P":[0.38,0.64],"T":5,"UA":95,"FA":90,"TH":90,"SH":180},"end":{"anchor":"hip","P":[0.38,0.64],"T":5,"UA":215,"FA":92,"TH":90,"SH":180},"props":[["rect",0.3,0.66,0.2,0.04],["rect",0.6,0.4,0.03,0.12],["weight","hand",0.022]]},"cablerow":{"kind":"side","start":{"anchor":"hip","P":[0.3,0.8],"T":15,"UA":100,"FA":95,"TH":75,"SH":115,"footdir":5},"end":{"anchor":"hip","P":[0.3,0.8],"T":-5,"UA":215,"FA":92,"TH":75,"SH":115,"footdir":5},"props":[["rect",0.18,0.82,0.25,0.04],["cable",[0.9,0.74],"hand"],["weight","hand",0.02]]},"hyperext":{"kind":"side","start":{"anchor":"ankle","P":[0.22,0.86],"T":150,"UA":290,"FA":230,"TH":235,"SH":235,"footdir":145},"end":{"anchor":"ankle","P":[0.22,0.86],"T":55,"UA":195,"FA":135,"TH":235,"SH":235,"footdir":145},"props":[["line",[0.25,0.92],[0.47,0.74],0.045],["pad","ankle"]]},"bicepsmachine":{"kind":"side","start":{"anchor":"hip","P":[0.35,0.64],"T":5,"UA":135,"FA":120,"TH":90,"SH":180},"end":{"anchor":"hip","P":[0.35,0.64],"T":5,"UA":135,"FA":10,"TH":90,"SH":180},"props":[["rect",0.27,0.66,0.2,0.04],["line",[0.43,0.44],[0.55,0.56],0.035],["weight","hand",0.022]]},"cablecurl":{"kind":"side","start":{"anchor":"ankle","P":[0.45,0.88],"T":0,"UA":180,"FA":170,"TH":180,"SH":180,"footdir":90},"end":{"anchor":"ankle","P":[0.45,0.88],"T":0,"UA":183,"FA":25,"TH":180,"SH":180,"footdir":90},"props":[["cable",[0.68,0.9],"hand"],["weight","hand",0.02]]},"pushdown":{"kind":"side","start":{"anchor":"ankle","P":[0.45,0.88],"T":8,"UA":180,"FA":70,"TH":180,"SH":180,"footdir":90},"end":{"anchor":"ankle","P":[0.45,0.88],"T":8,"UA":180,"FA":178,"TH":180,"SH":180,"footdir":90},"props":[["cable",[0.62,0.05],"hand"],["weight","hand",0.02]]},"overheadtri":{"kind":"side","start":{"anchor":"ankle","P":[0.45,0.88],"T":25,"UA":10,"FA":210,"TH":175,"SH":180,"TH2":195,"SH2":190,"footdir":90},"end":{"anchor":"ankle","P":[0.45,0.88],"T":25,"UA":20,"FA":30,"TH":175,"SH":180,"TH2":195,"SH2":190,"footdir":90},"props":[["cable",[0.15,0.25],"hand"],["weight","hand",0.02]]},"abmachine":{"kind":"side","start":{"anchor":"ankle","P":[0.32,0.88],"T":10,"UA":200,"FA":15,"TH":180,"SH":270,"footdir":180},"end":{"anchor":"ankle","P":[0.32,0.88],"T":115,"UA":290,"FA":115,"TH":185,"SH":270,"footdir":180},"props":[["cable",[0.6,0.05],"hand"],["weight","hand",0.02]]},"dbbench":{"kind":"side","start":{"anchor":"hip","P":[0.55,0.66],"T":-90,"UA":180,"FA":5,"TH":95,"SH":180},"end":{"anchor":"hip","P":[0.55,0.66],"T":-90,"UA":0,"FA":0,"TH":95,"SH":180},"props":[["rect",0.22,0.685,0.36,0.04],["line",[0.3,0.72],[0.3,0.92],0.02],["line",[0.52,0.72],[0.52,0.92],0.02],["weight","hand",0.03]]},"cablefly":{"kind":"front","start":{"hipY":0.52,"arm":110,"depth":1.0,"elbow":-15,"leg":8,"shin":0,"thighScale":1},"end":{"hipY":0.52,"arm":62,"depth":0.15,"elbow":-10,"leg":8,"shin":0,"thighScale":1},"props":[["cable",[0.97,0.08]]],"flags":["weight"]},"dbpress":{"kind":"side","start":{"anchor":"hip","P":[0.42,0.62],"T":0,"UA":200,"FA":5,"TH":90,"SH":180},"end":{"anchor":"hip","P":[0.42,0.62],"T":0,"UA":5,"FA":0,"TH":90,"SH":180},"props":[["rect",0.34,0.64,0.2,0.04],["line",[0.38,0.64],[0.38,0.3],0.035],["weight","hand",0.028]]},"cablelateral":{"kind":"front","start":{"hipY":0.52,"arm":12,"depth":1.0,"elbow":5,"leg":8,"shin":0,"thighScale":1},"end":{"hipY":0.52,"arm":88,"depth":1.0,"elbow":5,"leg":8,"shin":0,"thighScale":1},"flags":["weight"]},"dbrow":{"kind":"side","start":{"anchor":"ankle","P":[0.35,0.88],"T":80,"UA":180,"FA":180,"UA2":178,"FA2":180,"TH":165,"SH":180,"TH2":175,"SH2":180},"end":{"anchor":"ankle","P":[0.35,0.88],"T":80,"UA":235,"FA":170,"UA2":178,"FA2":180,"TH":165,"SH":180,"TH2":175,"SH2":180},"props":[["rect",0.5,0.68,0.35,0.04],["weight","hand",0.03]]},"dbcurl":{"kind":"side","start":{"anchor":"ankle","P":[0.5,0.88],"T":0,"UA":180,"FA":180,"TH":180,"SH":180,"footdir":90},"end":{"anchor":"ankle","P":[0.5,0.88],"T":0,"UA":183,"FA":25,"TH":180,"SH":180,"footdir":90},"props":[["weight","hand",0.03]]},"lunges":{"kind":"side","start":{"anchor":"ankle","P":[0.6,0.88],"T":0,"UA":180,"FA":180,"TH":180,"SH":180,"TH2":185,"SH2":185,"footdir":90},"end":{"anchor":"ankle","P":[0.6,0.88],"T":0,"UA":180,"FA":180,"TH":100,"SH":185,"TH2":200,"SH2":265,"footdir":90,"footdir2":180},"props":[["weight","hand",0.03]]},"rdl":{"kind":"side","start":{"anchor":"ankle","P":[0.5,0.88],"T":0,"UA":180,"FA":180,"TH":180,"SH":180,"footdir":90},"end":{"anchor":"ankle","P":[0.5,0.88],"T":78,"UA":178,"FA":180,"TH":160,"SH":188,"footdir":90},"props":[["weight","hand",0.03]]},"cablecrunch":{"kind":"side","start":{"anchor":"ankle","P":[0.32,0.88],"T":10,"UA":200,"FA":15,"TH":180,"SH":270,"footdir":180},"end":{"anchor":"ankle","P":[0.32,0.88],"T":115,"UA":290,"FA":115,"TH":185,"SH":270,"footdir":180},"props":[["cable",[0.6,0.05],"hand"],["weight","hand",0.02]]},"legraise":{"kind":"side","start":{"anchor":"hand","P":[0.5,0.04],"T":0,"UA":0,"FA":0,"TH":172,"SH":185,"footdir":135},"end":{"anchor":"hand","P":[0.5,0.04],"T":-10,"UA":-10,"FA":-10,"TH":85,"SH":85,"footdir":0},"props":[["line",[0.3,0.04],[0.7,0.04],0.02]],"noGround":true},"dipmachine":{"kind":"side","start":{"anchor":"ankle","P":[0.45,0.88],"T":8,"UA":180,"FA":70,"TH":180,"SH":180,"footdir":90},"end":{"anchor":"ankle","P":[0.45,0.88],"T":8,"UA":180,"FA":178,"TH":180,"SH":180,"footdir":90},"props":[["cable",[0.62,0.05],"hand"],["weight","hand",0.02]]},"backext":{"kind":"side","start":{"anchor":"ankle","P":[0.22,0.86],"T":150,"UA":290,"FA":230,"TH":235,"SH":235,"footdir":145},"end":{"anchor":"ankle","P":[0.22,0.86],"T":55,"UA":195,"FA":135,"TH":235,"SH":235,"footdir":145},"props":[["line",[0.25,0.92],[0.47,0.74],0.045],["pad","ankle"]]},"bbsquat":{"kind":"side","start":{"anchor":"ankle","P":[0.45,0.88],"T":0,"UA":235,"FA":25,"TH":180,"SH":180,"footdir":90},"end":{"anchor":"ankle","P":[0.45,0.88],"T":40,"UA":265,"FA":55,"TH":95,"SH":205,"footdir":90},"props":[["weight","hand",0.035]]},"bbbench":{"kind":"side","start":{"anchor":"hip","P":[0.55,0.66],"T":-90,"UA":180,"FA":5,"TH":95,"SH":180},"end":{"anchor":"hip","P":[0.55,0.66],"T":-90,"UA":0,"FA":0,"TH":95,"SH":180},"props":[["rect",0.22,0.685,0.36,0.04],["line",[0.3,0.72],[0.3,0.92],0.02],["line",[0.52,0.72],[0.52,0.92],0.02],["weight","hand",0.03]]},"deadlift":{"kind":"side","start":{"anchor":"ankle","P":[0.5,0.88],"T":0,"UA":180,"FA":180,"TH":180,"SH":180,"footdir":90},"end":{"anchor":"ankle","P":[0.5,0.88],"T":60,"UA":178,"FA":180,"TH":120,"SH":230,"footdir":90},"props":[["weight","hand",0.03]]},"bbrow":{"kind":"side","start":{"anchor":"ankle","P":[0.5,0.88],"T":70,"UA":180,"FA":180,"TH":165,"SH":192,"footdir":90},"end":{"anchor":"ankle","P":[0.5,0.88],"T":70,"UA":235,"FA":170,"TH":165,"SH":192,"footdir":90},"props":[["weight","hand",0.035]]},"ohp":{"kind":"side","start":{"anchor":"ankle","P":[0.5,0.88],"T":0,"UA":200,"FA":5,"TH":180,"SH":180,"footdir":90},"end":{"anchor":"ankle","P":[0.5,0.88],"T":0,"UA":5,"FA":0,"TH":180,"SH":180,"footdir":90},"props":[["weight","hand",0.033]]},"pullup":{"kind":"side","start":{"anchor":"hip","P":[0.5,0.6],"T":-8,"UA":8,"FA":5,"TH":172,"SH":186},"end":{"anchor":"hip","P":[0.5,0.6],"T":-14,"UA":205,"FA":15,"TH":172,"SH":186},"props":[["line",[0.25,0.03],[0.75,0.03],0.02]]},"dips":{"kind":"side","start":{"anchor":"ankle","P":[0.45,0.88],"T":8,"UA":180,"FA":70,"TH":180,"SH":180,"footdir":90},"end":{"anchor":"ankle","P":[0.45,0.88],"T":8,"UA":180,"FA":178,"TH":180,"SH":180,"footdir":90},"props":[["line",[0.3,0.5],[0.62,0.5],0.02]]},"bbcurl":{"kind":"side","start":{"anchor":"ankle","P":[0.5,0.88],"T":0,"UA":180,"FA":180,"TH":180,"SH":180,"footdir":90},"end":{"anchor":"ankle","P":[0.5,0.88],"T":0,"UA":183,"FA":25,"TH":180,"SH":180,"footdir":90},"props":[["weight","hand",0.03]]},"dblateral":{"kind":"front","start":{"hipY":0.52,"arm":12,"depth":1.0,"elbow":5,"leg":8,"shin":0,"thighScale":1},"end":{"hipY":0.52,"arm":88,"depth":1.0,"elbow":5,"leg":8,"shin":0,"thighScale":1},"flags":["weight"]},"dbfly":{"kind":"side","start":{"anchor":"hip","P":[0.55,0.66],"T":-90,"UA":180,"FA":5,"TH":95,"SH":180},"end":{"anchor":"hip","P":[0.55,0.66],"T":-90,"UA":0,"FA":0,"TH":95,"SH":180},"props":[["rect",0.22,0.685,0.36,0.04],["line",[0.3,0.72],[0.3,0.92],0.02],["line",[0.52,0.72],[0.52,0.92],0.02],["weight","hand",0.03]]},"dbtri":{"kind":"side","start":{"anchor":"ankle","P":[0.5,0.88],"T":0,"UA":-5,"FA":150,"TH":180,"SH":180,"footdir":90},"end":{"anchor":"ankle","P":[0.5,0.88],"T":0,"UA":-5,"FA":0,"TH":180,"SH":180,"footdir":90},"props":[["weight","hand",0.03]]},"dbcalf":{"kind":"side","start":{"anchor":"ankle","P":[0.5,0.88],"T":0,"UA":180,"FA":180,"TH":180,"SH":180,"footdir":90},"end":{"anchor":"ankle","P":[0.5196,0.8379],"T":0,"UA":180,"FA":180,"TH":180,"SH":180,"footdir":140},"props":[["weight","hand",0.025]]},"dbrevfly":{"kind":"side","start":{"anchor":"ankle","P":[0.5,0.88],"T":70,"UA":180,"FA":180,"TH":165,"SH":192,"footdir":90},"end":{"anchor":"ankle","P":[0.5,0.88],"T":70,"UA":260,"FA":260,"TH":165,"SH":192,"footdir":90},"props":[["weight","hand",0.035]]},"goblet":{"kind":"side","start":{"anchor":"ankle","P":[0.45,0.88],"T":0,"UA":235,"FA":25,"TH":180,"SH":180,"footdir":90},"end":{"anchor":"ankle","P":[0.45,0.88],"T":40,"UA":265,"FA":55,"TH":95,"SH":205,"footdir":90},"props":[["weight","hand",0.035]]},"bbhip":{"kind":"side","start":{"anchor":"ankle","P":[0.7,0.88],"T":-58,"UA":120,"FA":80,"TH":50,"SH":160,"footdir":90},"end":{"anchor":"ankle","P":[0.7,0.88],"T":-88,"UA":160,"FA":110,"TH":88,"SH":180,"footdir":90},"props":[["rect",0.12,0.6,0.16,0.06],["weight","hand",0.03]]},"bbskull":{"kind":"side","start":{"anchor":"hip","P":[0.55,0.66],"T":-90,"UA":180,"FA":5,"TH":95,"SH":180},"end":{"anchor":"hip","P":[0.55,0.66],"T":-90,"UA":0,"FA":0,"TH":95,"SH":180},"props":[["rect",0.22,0.685,0.36,0.04],["line",[0.3,0.72],[0.3,0.92],0.02],["line",[0.52,0.72],[0.52,0.92],0.02],["weight","hand",0.03]]},"crunch":{"kind":"side","start":{"anchor":"ankle","P":[0.32,0.88],"T":10,"UA":200,"FA":15,"TH":180,"SH":270,"footdir":180},"end":{"anchor":"ankle","P":[0.32,0.88],"T":115,"UA":290,"FA":115,"TH":185,"SH":270,"footdir":180},"props":[]},"bbincline":{"kind":"side","start":{"anchor":"hip","P":[0.38,0.64],"T":-35,"UA":215,"FA":55,"TH":85,"SH":175},"end":{"anchor":"hip","P":[0.38,0.64],"T":-35,"UA":55,"FA":55,"TH":85,"SH":175},"props":[["line",[0.38,0.67],[0.2,0.43],0.035],["rect",0.3,0.66,0.18,0.04],["weight","hand",0.025]]}}};
const DAY = 864e5;
/* Sprache: wird beim Bauen je Sprachpaket eingesetzt */
const LANG = 'fr' === '__' + 'LANG__' ? 'de' : 'fr';
/* Schneller: toLocale*-Aufrufe bauen sonst jedes Mal einen neuen Formatierer. Hier werden sie wiederverwendet. */
(() => {
  const C = new Map(), get = (T, l, o) => { const k = T.name + '|' + l + '|' + (o ? JSON.stringify(o) : ''); let f = C.get(k); if (!f) { f = new T(l, o); C.set(k, f); } return f; };
  const has = (o, ks) => o && ks.some(k => o[k] !== undefined);
  const DK = ['weekday', 'era', 'year', 'month', 'day', 'dateStyle'], TK = ['hour', 'minute', 'second', 'dayPeriod', 'timeStyle', 'fractionalSecondDigits'];
  const nN = Number.prototype.toLocaleString, dD = Date.prototype.toLocaleDateString, dT = Date.prototype.toLocaleTimeString;
  Number.prototype.toLocaleString = function (l, o) { try { return get(Intl.NumberFormat, l, o).format(this); } catch (e) { return nN.call(this, l, o); } };
  Date.prototype.toLocaleDateString = function (l, o) { if (isNaN(this)) return dD.call(this, l, o); try { return get(Intl.DateTimeFormat, l, has(o, DK) || has(o, TK) ? o : Object.assign({year: 'numeric', month: 'numeric', day: 'numeric'}, o)).format(this); } catch (e) { return dD.call(this, l, o); } };
  Date.prototype.toLocaleTimeString = function (l, o) { if (isNaN(this)) return dT.call(this, l, o); try { return get(Intl.DateTimeFormat, l, has(o, TK) ? o : Object.assign({hour: 'numeric', minute: 'numeric', second: 'numeric'}, o)).format(this); } catch (e) { return dT.call(this, l, o); } };
})();
const LOC = {de: 'de-DE', en: 'en-GB', fr: 'fr-FR', es: 'es-ES', ru: 'ru-RU', ar: 'ar-u-nu-latn', zh: 'zh-CN', ary: 'fr-FR'}[LANG] || 'de-DE';
const DEC = (1.5).toLocaleString(LOC).replace(/\d/g, '');
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const fmt = (n, d = 1) => Number(n || 0).toLocaleString(LOC, {maximumFractionDigits: d, minimumFractionDigits: 0});
/* ---------- Einheiten: metrisch oder imperial. Gespeichert wird immer metrisch, umgerechnet nur bei Anzeige und Eingabe. ---------- */
const UNITS_KEY = 'openreta.units';
const IMP = () => { try { const u = typeof D !== 'undefined' && D?.settings?.units; return (u || localStorage.getItem(UNITS_KEY)) === 'imp'; } catch (e) { return false; } };
const UCONV = {kg: ['lb', 2.20462262], cm: ['in', 0.393700787], km: ['mi', 0.621371192], m: ['ft', 3.2808399], 'km/h': ['mph', 0.621371192]};
const toU = (v, u) => IMP() && UCONV[u] && v != null && v !== '' ? v * UCONV[u][1] : v;
const fromU = (v, u) => IMP() && UCONV[u] && v != null && v !== '' ? v / UCONV[u][1] : v;
const uName = u => IMP() && UCONV[u] ? UCONV[u][0] : u;
const fmtU = (v, u, d = 1) => `${fmt(toU(v, u), d)} ${uName(u)}`;
/* Zahl im Format der Sprache lesen ("1.234,5" bzw. "1,234.5") */
const parseLoc = t => { const g = DEC === ',' ? '.' : ','; return parseFloat(String(t).split(g).join('').replace(DEC, '.').replace(/[\u202f\u00a0 ]/g, '')); };
const NUMRX = '(\\d{1,3}(?:[.,\\u202f\\u00a0]\\d{3})+(?:[.,]\\d+)?|\\d+(?:[.,]\\d+)?)';
const decOf = t => { const i = Math.max(t.lastIndexOf(DEC)); return i >= 0 && !(DEC === ',' ? /\.\d{3}$/ : /,\d{3}$/).test(t) ? t.length - i - 1 : 0; };
const convNum = (t, u) => { const v = parseLoc(t); if (isNaN(v)) return t; const out = v * UCONV[u][1]; return fmt(out, u === 'm' ? 0 : Math.max(decOf(t), u === 'cm' || u === 'kg' ? (out < 20 ? 1 : 0) : 1)); };
const paceConv = (m, s) => { let sec = Math.round((+m * 60 + +s) / UCONV.km[1]); return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; };
const fToF = c => Math.round(parseLoc(c) * 9 / 5 + 32);
/* Text umrechnen: Bereiche ("60 bis 80 kg"), Tempo ("5:30 min/km"), Zahl + Einheit, Temperaturen */
function convText(t) {
  if (!t || !/kg|cm|km|°C|\d m\b/.test(t)) return t;
  t = t.replace(new RegExp(NUMRX + '(\\s*(?:bis|to|à|a|-|–)\\s*)' + NUMRX + '\\s?°C', 'g'), (_, a, mid, b) => `${fToF(a)}${mid}${fToF(b)} °F`);
  t = t.replace(new RegExp(NUMRX + '\\s?°C', 'g'), (_, a) => `${fToF(a)} °F`);
  t = t.replace(/(\d{1,2}):(\d{2})(\s*)(min\/km|\/km)/g, (_, m, s, sp, u) => `${paceConv(m, s)}${sp}${u.replace('km', 'mi')}`);
  t = t.replace(new RegExp(NUMRX + '(\\s*(?:bis|to|à|a|-|–)\\s*)' + NUMRX + '(\\s?)(kg|cm|km)\\b', 'g'), (_, a, mid, b, sp, u) => `${convNum(a, u)}${mid}${convNum(b, u)}${sp}${UCONV[u][0]}`);
  t = t.replace(new RegExp(NUMRX + '(\\s?)(km\\/h|kg|cm|km|m)(?![\\w/²³])', 'g'), (_, a, sp, u) => `${convNum(a, u)}${sp}${UCONV[u][0]}`);
  t = t.replace(/\b(\d+) (Kilometer|kilometres?|kilometers?)\b/g, (_, a) => `${fmt(+a * UCONV.km[1], 1)} mi`);
  return t;
}
/* Alles, was auf dem Bildschirm landet, im Imperial-Modus umrechnen (auch spätere Änderungen) */
const UNIT_SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'OPTION']);
function convNode(n) {
  if (n.nodeType === 3) { const p = n.parentElement; if (!p || UNIT_SKIP.has(p.tagName) || p.closest('[data-nounit]')) return; const t = n.nodeValue, c = convText(t); if (c !== t) n.nodeValue = c; return; }
  if (n.nodeType !== 1 || UNIT_SKIP.has(n.tagName)) return;
  const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT); const list = []; while (w.nextNode()) list.push(w.currentNode);
  list.forEach(convNode);
}
let unitObs = null;
function unitWatch() {
  if (unitObs) { unitObs.disconnect(); unitObs = null; }
  if (!IMP() || typeof MutationObserver === 'undefined') return;
  convNode(document.body);
  unitObs = new MutationObserver(ms => { unitObs.disconnect(); for (const m of ms) { if (m.type === 'characterData') convNode(m.target); else m.addedNodes.forEach(convNode); } unitObs.observe(document.body, {subtree: true, childList: true, characterData: true}); });
  unitObs.observe(document.body, {subtree: true, childList: true, characterData: true});
}
const fdate = ts => new Date(ts).toLocaleDateString(LOC, {weekday: 'short', day: 'numeric', month: 'short'});
const ftime = ts => new Date(ts).toLocaleTimeString(LOC, {hour: '2-digit', minute: '2-digit'});
/* Icons gleich als fertiges SVG einsetzen statt sie nach jedem Neuzeichnen per Skript auszutauschen. Das spart einen zweiten Durchlauf durch die Seite. */
const ICO = new Map();
const icSvg = n => {
  if (ICO.has(n)) return ICO.get(n);
  let out = null;
  try {
    const node = window.lucide && lucide.icons[n.replace(/(^|-)([a-z0-9])/g, (m, a, ch) => ch.toUpperCase())];
    if (node) {
      const at = o => Object.entries(o).map(([k, v]) => `${k}="${v}"`).join(' ');
      const kids = (node[2] || []).map(([t, o]) => `<${t} ${at(o)}/>`).join('');
      out = [`<svg ${at(node[1])} class="lucide lucide-${n}"`, `>${kids}</svg>`];
    }
  } catch (e) {}
  ICO.set(n, out); return out;
};
const ic = (n, c) => { const s = icSvg(n); return s ? `${s[0]}${c ? ` style="color:${c}"` : ''}${s[1]}` : `<i data-lucide="${n}"${c ? ` style="color:${c}"` : ''}></i>`; };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
/* Spritzstellen werden als feste Kennung gespeichert (bl, br …), nicht als angezeigter Text.
   So bleibt die Zuordnung auch nach einem Sprachwechsel eindeutig. SITES sind nur die Anzeigenamen. */
const SITE_IDS = ['bl', 'br', 'tl', 'tr', 'al', 'ar'];
const SITES = ["Ventre gauche", "Ventre droite", "Cuisse gauche", "Cuisse droite", "Bras gauche", "Bras droit"];
const SITE_ALIAS = [['bauchlinks', 'bellyleft', 'abdomenleft'], ['bauchrechts', 'bellyright', 'abdomenright'], ['oberschenkellinks', 'thighleft', 'leftthigh'], ['oberschenkelrechts', 'thighright', 'rightthigh'], ['armlinks', 'armleft', 'leftarm', 'oberarmlinks'], ['armrechts', 'armright', 'rightarm', 'oberarmrechts']];
const siteKey = v => String(v || '').toLowerCase().replace(/[^a-zäöüß]/g, '');
const siteId = v => {
  if (!v) return '';
  if (SITE_IDS.includes(v)) return v;
  const k = siteKey(v), i = SITE_ALIAS.findIndex((a, j) => a.includes(k) || siteKey(SITES[j]) === k);
  return i >= 0 ? SITE_IDS[i] : String(v);
};
const siteLabel = v => { const i = SITE_IDS.indexOf(v); return i >= 0 ? SITES[i] : String(v || ''); };
const num = v => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isNaN(n) ? null : n; };
const dayStart = ts => { const d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); };
const dayKey = ts => { const d = new Date(ts); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const weekStart = ts => { const d = new Date(dayStart(ts)); const wd = (d.getDay() + 6) % 7; d.setDate(d.getDate() - wd); return d.getTime(); };
const pad2 = n => String(n).padStart(2, '0');
const toLocalInput = ts => { const d = new Date(ts); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}`; };
const toDateInput = ts => toLocalInput(ts).slice(0, 10);
const sum = (arr, k) => arr.reduce((s, x) => s + (Number(x[k]) || 0), 0);

/* ---------- Android-Anbindung ---------- */
const IS_APP = typeof window.AndroidApp !== 'undefined';
const IOS = IS_APP && window.AndroidApp.platform === 'ios';
const HCN = IOS ? 'Apple Health' : 'Health Connect';
/* Web-App in Claude: window.claude bietet Online-Speicher, Claude für Foto und Chat, Fotos und Downloads */
const WEB = !IS_APP && !!(window.claude && typeof window.claude.use === 'function');
const Cloud = {db: null, base: null, ready: false, state: WEB ? 'loading' : 'local', synced: {}, chain: Promise.resolve(), timer: null, sample: null, assets: null, downloads: null, limits: null, warned: false};
const Native = {
  schedule(id, at, title, text) { try { if (IS_APP) AndroidApp.schedule(id, at, title, text); } catch (e) {} },
  cancel(id) { try { if (IS_APP) AndroidApp.cancel(id); } catch (e) {} },
  vibrate(ms) { try { IS_APP ? AndroidApp.vibrate(ms) : navigator.vibrate && navigator.vibrate(ms); } catch (e) {} },
  askNotify() { try { if (IS_APP) AndroidApp.requestNotifications(); } catch (e) {} },
  url(u) { try { IS_APP ? AndroidApp.openUrl(u) : window.open(u, '_blank'); } catch (e) {} },
  save(name, mime, text) {
    if (Cloud.downloads) return Cloud.downloads.save({filename: name, data: text}).then(() => true, e => { if (e && e.code !== 'declined') toast("L'enregistrement n'a pas fonctionné ici : " + (e.message || e.code)); return false; });
    return new Promise(resolve => {
      if (IS_APP) { window.__onSaved = ok => resolve(!!ok); AndroidApp.saveFile(name, mime, text); return; }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([text], {type: mime}));
      a.download = name; document.body.appendChild(a); a.click(); a.remove();
      resolve(true);
    });
  },
  open() {
    return new Promise(resolve => {
      if (IS_APP) { window.__onFile = t => resolve(t); AndroidApp.openFile(); return; }
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json';
      inp.onchange = () => { const f = inp.files[0]; if (!f) return resolve(null); const r = new FileReader(); r.onload = () => resolve(String(r.result)); r.readAsText(f); };
      inp.click();
    });
  }
};

/* Netzwerk: in der App über Android (keine CORS-Grenzen), im Browser über fetch */
let httpSeq = 0; const httpWait = {};
window.__http = (id, status, text) => { const r = httpWait[id]; if (r) { delete httpWait[id]; r({status, text}); } };
async function xfetch(url, {method = 'GET', headers = {}, body = ''} = {}) {
  if (IS_APP && AndroidApp.http) {
    const id = ++httpSeq;
    const r = await new Promise(resolve => { httpWait[id] = resolve; AndroidApp.http(id, method, url, JSON.stringify(headers), body || ''); });
    if (r.status === 0) throw new Error('Failed to fetch');
    return {ok: r.status >= 200 && r.status < 300, status: r.status, json: async () => JSON.parse(r.text)};
  }
  return fetch(url, {method, headers, body: body || undefined});
}

/* ---------- Daten ---------- */
const KEY = 'reta.v1';
const defaults = () => ({
  v: 1,
  profile: null,
  settings: {half: 6, interval: 7, remind: true, remindHour: 9, apiKey: '', model: 'claude-haiku-5-5', runsPerWeek: 2, runMinutes: 30, health: false, addSport: true},
  goals: {kcal: 2000, p: 140, c: 0, f: 0},
  inj: [], vials: [], outs: [], weights: [], foods: [], favs: [], workouts: [], photos: [], checks: [], skips: [], people: [],
  train: {mode: 1, pick: ['ruecken', 'bizeps'], cdur: 60, dur: 60, days: 3, level: 0, equip: 0, dayIndex: 0, swaps: {}, warmup: 1, rir: 1, deloadEvery: 8, deloadDone: 0, deloadUntil: 0, deloadWeek: 0, known: {}, step: {}, note: {}, noEq: []},
  calc: {vial: 10, water: 2, dose: 2, mode: 'syr', pen: 0},
  hc: {last: 0, seen: [], pushed: false},
  steps: {},
  session: null
});
function normalize(x) {
  /* Früheres Standardmodell war langsam: auf das schnelle Modell umstellen */
  if (x && x.settings && x.settings.model === 'claude-sonnet-5-5') x.settings.model = 'claude-haiku-5-5';
  const d = defaults();
  if (!x || typeof x !== 'object') return d;
  for (const k of Object.keys(d)) {
    if (x[k] === undefined) continue;
    d[k] = (d[k] && typeof d[k] === 'object' && !Array.isArray(d[k]) && x[k] && typeof x[k] === 'object') ? {...d[k], ...x[k]} : x[k];
  }
  for (const k of ['inj', 'vials', 'outs', 'weights', 'foods', 'favs', 'workouts', 'photos', 'checks', 'skips', 'people']) if (!Array.isArray(d[k])) d[k] = [];
  if (d.settings.person && d.settings.person !== 'me' && !d.people.some(x => x.id === d.settings.person)) d.settings.person = 'me';
  for (const i of d.inj) { if (i.site) i.site = siteId(i.site); if (!i.id) i.id = uid(); }
  for (const k of ['inj', 'outs', 'weights', 'foods', 'workouts', 'checks', 'skips']) d[k].sort((a, b) => a.d - b.d);
  return d;
}
/* ---------- Mehrere Personen auf einem Gerät ----------
   D zeigt immer nur die Daten der aktiven Person. Die Einträge der anderen liegen in HIDDEN und haben ein Feld p.
   Gespeichert wird alles zusammen (fullData). Vials, Favoriten, Rechner und App-Einstellungen sind gemeinsam. */
const PLISTS = ['inj', 'weights', 'foods', 'workouts', 'photos', 'checks', 'skips'];
const PMAIN = ['profile', 'goals', 'train'];
const PSET = ['interval', 'runsPerWeek', 'runMinutes', 'goalKmW', 'goalKmM', 'goalKmY', 'stepBase'];
const PCOLS = ['#6166f5', '#16a896', '#f8832f', '#ec4c6a', '#9d5cf0', '#3d9cf0'];
let HIDDEN = {};
const pid = () => D.settings.person || 'me';
const multiP = () => (D.people || []).length > 1;
const personOf = id => (D.people || []).find(x => x.id === id);
const pName = (id = pid()) => personOf(id)?.name || "Personne 1";
const pColor = (id = pid()) => personOf(id)?.color || PCOLS[0];
/* Wem ein Eintrag gehört, steht im Feld "who". (Bis 1.15 stand es in "p", das kollidierte bei Mahlzeiten mit dem Eiweiß.) */
const whoOf = it => it.who || 'me';
function fixPersonTags() {
  const ids = new Set((D.people || []).map(x => x.id)); let n = 0;
  for (const k of PLISTS) for (const it of D[k] || []) {
    if (typeof it.p === 'string' && /^p[a-z0-9]{6,}$/i.test(it.p)) { if (ids.has(it.p) && !it.who) it.who = it.p; if (k === 'foods') it.p = 0; else delete it.p; n++; }
  }
  if (n) setTimeout(() => save(), 0);
}
function splitPersons() {
  HIDDEN = {};
  fixPersonTags();
  const cur = pid();
  for (const k of PLISTS) { const all = D[k] || []; HIDDEN[k] = all.filter(it => whoOf(it) !== cur); D[k] = all.filter(it => whoOf(it) === cur); }
}
function fullData() {
  const cur = pid(), out = {...D};
  for (const k of PLISTS) out[k] = [...(D[k] || []).map(it => { if (cur !== 'me') it.who = cur; return it; }), ...(HIDDEN[k] || [])].sort((a, b) => a.d - b.d);
  return out;
}
const allInj = () => [...(D.inj || []), ...(HIDDEN.inj || [])];
/* Daten einer anderen Person kurz ansehen (nur lesen), z.B. für Erinnerungen */
function withPerson(id, fn) {
  if (id === pid()) return fn();
  const keepD = D, keepH = HIDDEN, x = personOf(id)?.main || {};
  const v = {...D, settings: {...D.settings, ...(x.set || {}), person: id}, profile: x.profile || null, goals: x.goals || defaults().goals, train: x.train || defaults().train};
  for (const k of PLISTS) v[k] = [...(D[k] || []), ...(HIDDEN[k] || [])].filter(it => whoOf(it) === id);
  try { D = v; HIDDEN = {}; return fn(); } finally { D = keepD; HIDDEN = keepH; }
}
function setPerson(id) {
  const cur = pid(); if (id === cur) return;
  if (D.session) { toast("Termine d'abord la séance en cours."); return; }
  const full = fullData(), people = full.people.map(x => ({...x}));
  const me = people.find(x => x.id === cur), nx = people.find(x => x.id === id); if (!nx) return;
  if (me) me.main = {profile: D.profile, goals: D.goals, train: D.train, set: Object.fromEntries(PSET.filter(k => D.settings[k] !== undefined).map(k => [k, D.settings[k]]))};
  const m = nx.main || {}, d0 = defaults();
  for (const k of PSET) delete full.settings[k];
  full.settings = {...full.settings, ...(m.set || {}), person: id};
  full.profile = m.profile || null; full.goals = m.goals || d0.goals; full.train = m.train || d0.train; full.session = null;
  nx.main = null; full.people = people;
  D = full; splitPersons();
  reminderKey = ''; planCache = {}; customCache = {};
}
let D;
try { D = normalize(JSON.parse(localStorage.getItem(KEY))); } catch (e) { D = defaults(); }
splitPersons();
let storageWarned = false;
function save() {
  try { U.dver = (U.dver || 0) + 1; } catch (e) {}
  let json;
  try { json = JSON.stringify(fullData()); } catch (e) { console.error('save', e); if (!storageWarned) { storageWarned = true; toast("L'enregistrement n'a pas marché. Sauvegarde tes données et signale-nous l'erreur."); } return; }
  try { localStorage.setItem(KEY, json); } catch (e) { if (!storageWarned && !WEB) { storageWarned = true; toast("Mémoire pleine. Sauvegarde tes données et supprime d'anciennes photos."); } }
  syncReminder(); syncExpReminder(); syncPhotoReminder();
  if (Cloud.ready) { clearTimeout(Cloud.timer); Cloud.timer = setTimeout(cloudFlush, 700); }
}

/* ---------- Online-Speicher (nur Web-App) ---------- */
const LISTS = ['inj', 'vials', 'outs', 'weights', 'foods', 'favs', 'workouts', 'photos', 'checks', 'skips'];
const MAINKEYS = ['v', 'profile', 'settings', 'goals', 'train', 'calc', 'hc', 'session', 'people'];
function cloudDocs() {
  const F = fullData(), docs = {main: JSON.stringify(Object.fromEntries(MAINKEYS.map(k => [k, F[k] ?? null])))};
  for (const k of LISTS) for (const it of F[k] || []) { if (!it.id) it.id = uid(); docs[`${k}/${it.id}`] = JSON.stringify(it); }
  return docs;
}
const cloudRef = key => key === 'main' ? Cloud.db.doc(Cloud.base) : Cloud.db.doc(Cloud.base).collection(key.split('/')[0]).doc(key.split('/')[1]);
function cloudFlush() {
  if (!Cloud.ready) return;
  const docs = cloudDocs(), jobs = [];
  for (const [k, v] of Object.entries(docs)) if (Cloud.synced[k] !== v) jobs.push([k, v]);
  for (const k of Object.keys(Cloud.synced)) if (!(k in docs)) jobs.push([k, null]);
  for (const [k, v] of jobs) {
    Cloud.chain = Cloud.chain.then(async () => {
      try {
        if (v === null) await cloudRef(k).delete(); else await cloudRef(k).set(JSON.parse(v));
        if (v === null) delete Cloud.synced[k]; else Cloud.synced[k] = v;
      } catch (e) {
        if (!Cloud.warned) { Cloud.warned = true; toast(e && e.code === 'quota_exceeded' ? "Le stockage en ligne est plein. Supprimer d'anciennes entrées aide." : "L'enregistrement en ligne n'a pas fonctionné. Nouvel essai à la prochaine modification."); setTimeout(() => { Cloud.warned = false; }, 20000); }
      }
    });
  }
}
async function cloudInit() {
  if (!WEB) return;
  claude.use('sample').then(s => { Cloud.sample = s; if (s) s.limits().then(l => { Cloud.limits = l; }).catch(() => {}); }).catch(() => {});
  claude.use('assets').then(a => { Cloud.assets = a; }).catch(() => {});
  claude.use('downloads').then(d => { Cloud.downloads = d; }).catch(() => {});
  let db = null, user = null, id = null;
  try { [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); id = user ? await user.id() : null; } catch (e) {}
  if (!db || !id) { Cloud.state = 'local'; render(); if (!D.profile) startOnboarding(); return; }
  Cloud.db = db; Cloud.base = `data/users/${id}/main`;
  const slow = setTimeout(() => { if (!Cloud.ready) { Cloud.state = 'slow'; render(); } }, 10000);
  try {
    const main = await db.doc(Cloud.base).get();
    const lists = {}; let cached = main.metadata.fromCache;
    for (const k of LISTS) { const s = await db.doc(Cloud.base).collection(k).get(); cached = cached || s.metadata.fromCache; lists[k] = s.docs.map(d => ({...d.data()})); }
    const hasCloud = main.exists || LISTS.some(k => lists[k].length);
    if (hasCloud) {
      D = normalize({...(main.exists ? main.data() : {}), ...lists}); splitPersons(); regCustomCmps();
      planCache = {}; customCache = {};
      Cloud.synced = cloudDocs();
    } else if (cached) {
      Cloud.state = 'slow'; render(); clearTimeout(slow);
      setTimeout(cloudInit, 4000); return;
    } else {
      Cloud.synced = {};
    }
    clearTimeout(slow);
    Cloud.ready = true; Cloud.state = 'cloud';
    try { localStorage.setItem(KEY, JSON.stringify(fullData())); } catch (e) {}
    render();
    if (!hasCloud && D.profile) cloudFlush();
    if (!D.profile) startOnboarding();
  } catch (e) {
    clearTimeout(slow); Cloud.state = 'local'; render(); toast("Stockage en ligne injoignable. Les modifications restent sur cet appareil pour l'instant.");
    if (!D.profile) startOnboarding();
  }
}
const U = {tab: 'home', sub: 'kraft', bodyMetric: 'kg', foodDay: 0, stream: null, scanTimer: null};
const commit = () => { save(); render(); };
function toast(t) {
  if (IMP()) t = convText(t);
  const old = $('.toast'); if (old) old.remove();
  const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d);
  setTimeout(() => d.remove(), 2600);
}

/* ---------- Health Connect (Android 14 und neuer) ---------- */
let hcSeq = 0; const hcWait = {};
window.__healthDone = (id, ok, msg) => { const r = hcWait[id]; if (r) { delete hcWait[id]; r({ok, msg}); } };
const HC = {
  supported: () => IS_APP && typeof AndroidApp.healthStatus === 'function',
  status() { try { return JSON.parse(AndroidApp.healthStatus()); } catch (e) { return {available: false, granted: []}; } },
  call(fn, ...args) { const id = ++hcSeq; return new Promise(res => { hcWait[id] = res; try { AndroidApp[fn](id, ...args); } catch (e) { delete hcWait[id]; res({ok: false, msg: e.message}); } }); },
  on: () => !!D.settings.health && HC.supported() && pid() === 'me'
};
const MEAL_HC = {'Frühstück': 1, 'Mittagessen': 2, 'Abendessen': 3, 'Snack': 4};
const hcWeight = w => ({type: 'weight', id: w.id, t: w.d, kg: w.kg, bf: w.bf ?? null});
const hcFood = f => f.src === 'hc' ? null : ({type: 'food', id: f.id, t: f.d, kcal: f.kcal || 0, p: f.p || 0, c: f.c || 0, f: f.f || 0, name: f.n, meal: MEAL_HC[f.meal] || 0});
const hcWorkout = w => w.src === 'hc' ? null : w.kind === 'lauf' ? {type: 'run', id: w.id, t: w.d, end: w.d + (w.min || 1) * 60000, km: w.km || 0, kcal: burned(w), title: w.tread ? "Tapis de course" : "Course", sport: w.tread ? 'treadmill' : ''} : {type: 'workout', id: w.id, t: w.d, end: w.d + (w.min || 1) * 60000, kcal: burned(w), title: w.title || "Musculation", sport: w.kind === 'akt' ? 'other' : ''};
function hcPush(entries) {
  entries = entries.filter(Boolean);
  if (!HC.on() || !entries.length) return Promise.resolve({ok: true, msg: '0'});
  return HC.call('healthWrite', JSON.stringify(entries)).then(r => { if (!r.ok) console.warn(HCN, r.msg); return r; });
}
function hcDel(type, id) { if (HC.on()) HC.call('healthDelete', type, id); }
async function hcSyncAll() {
  const r = await hcPush([...D.weights.filter(w => w.src !== 'hc').map(hcWeight), ...D.foods.filter(f => f.d > Date.now() - 90 * DAY).map(hcFood), ...D.workouts.map(hcWorkout)]);
  if (r.ok) { D.hc.pushed = true; save(); }
  return r;
}
const HK_ACT = {running: "Course à pied", walking: "Marche", hiking: "Randonnée", cycling: "Vélo", swimming: "Natation", strength: "Musculation", hiit: 'HIIT', cardio: "Cardio", elliptical: "Vélo elliptique", rowing: "Aviron", stairs: "Monter les escaliers", yoga: "Yoga", pilates: "Pilates", dance: "Danse", soccer: "Football", basketball: "Basket", racket: "Tennis", boxing: "Boxe", core: "Gainage", stretch: "Étirements", other: "Training"};
const HK_MET = {running: 9, walking: 3.5, hiking: 6, cycling: 7, swimming: 7, strength: 5, hiit: 8, cardio: 7, elliptical: 6, rowing: 7, stairs: 8, yoga: 3, pilates: 3.5, dance: 5, soccer: 7, basketball: 6.5, racket: 7, boxing: 8, core: 4, stretch: 2.5, other: 5};
async function hcPull(manual) {
  if (!HC.on()) return;
  const st = HC.status();
  if (!st.granted?.includes('READ_WEIGHT') && !st.granted?.includes('READ_STEPS')) { if (manual) toast(`La lecture est en ${HCN} n'est pas autorisé.`); return; }
  const since = D.hc.last ? D.hc.last - 3 * DAY : Date.now() - 365 * DAY;
  const r = await HC.call('healthRead', since);
  if (!r.ok) { if (manual) toast(`${HCN}: ` + r.msg); return; }
  let data; try { data = JSON.parse(r.msg); } catch (e) { return; }
  const seen = new Set(D.hc.seen); let added = 0, upd = 0;
  for (const w of data.weights || []) {
    if (w.pkg === data.self || seen.has(w.id)) continue;
    seen.add(w.id);
    if (D.weights.some(x => Math.abs(x.d - w.t) < 10 * 60e3 && Math.abs(x.kg - w.kg) < .06)) continue;
    D.weights.push({id: 'hc' + uid(), d: w.t, kg: Math.round(w.kg * 10) / 10, src: 'hc'}); added++;
  }
  D.weights.sort((a, b) => a.d - b.d);
  for (const f of data.fat || []) {
    const key = 'bf' + f.id;
    if (f.pkg === data.self || seen.has(key)) continue;
    seen.add(key);
    const near = D.weights.filter(x => Math.abs(x.d - f.t) < 30 * 60e3).sort((a, b) => Math.abs(a.d - f.t) - Math.abs(b.d - f.t))[0];
    if (near && near.bf == null) { near.bf = Math.round(f.bf * 10) / 10; upd++; }
  }
  if (Array.isArray(data.steps)) {
    if (!D.steps || typeof D.steps !== 'object') D.steps = {};
    for (const x of data.steps) if (x && x.t) D.steps[dayKey(x.t)] = Math.round(+x.n || 0);
    const keep = Date.now() - 181 * DAY;
    /* Schlüssel wie 2026-12-3 lassen sich nicht als Text vergleichen, deshalb übers Datum */
    for (const k of Object.keys(D.steps)) { const [y, m, dd] = k.split('-').map(Number); if (new Date(y, m - 1, dd).getTime() < keep) delete D.steps[k]; }
  }
  /* Bauchumfang zur Messung desselben Tages, Körpergröße nur, wenn im Profil noch keine steht */
  for (const x of data.waist || []) {
    const key = 'wa' + x.id;
    if (x.pkg === data.self || seen.has(key)) continue;
    seen.add(key);
    const near = D.weights.filter(w => dayKey(w.d) === dayKey(x.t)).sort((a, b) => Math.abs(a.d - x.t) - Math.abs(b.d - x.t))[0];
    if (near && near.waist == null) { near.waist = Math.round(x.cm * 10) / 10; upd++; }
  }
  const hgt = (data.height || [])[0];
  if (hgt && hgt.cm > 100 && hgt.cm < 250 && D.profile && !D.profile.height) D.profile.height = Math.round(hgt.cm);
  /* Trainings aus anderen Apps (Apple Watch, Fitness, Strava ...) als Aktivität oder Lauf übernehmen */
  let wk = 0;
  for (const x of data.workouts || []) {
    const key = 'wk' + x.id;
    if (x.pkg === data.self || seen.has(key) || !(x.min > 0)) continue;
    seen.add(key);
    if (D.workouts.some(w => Math.abs(w.d - x.t) < 10 * 60e3)) continue;
    const name = HK_ACT[x.act] || HK_ACT.other, min = Math.round(x.min), kcal = x.kcal > 0 ? Math.round(x.kcal) : undefined;
    if (x.act === 'running' && x.km > 0) D.workouts.push({id: 'hc' + uid(), kind: 'lauf', d: x.t, min, km: Math.round(x.km * 100) / 100, kcal, tread: !!x.indoor, src: 'hc', from: x.src || ''});
    else D.workouts.push({id: 'hc' + uid(), kind: 'akt', d: x.t, title: name, min, kcal, met: HK_MET[x.act] || 5, km: x.km > 0 ? Math.round(x.km * 100) / 100 : undefined, src: 'hc', from: x.src || ''});
    wk++;
  }
  if (wk) sortBy('workouts');
  /* Mahlzeiten aus anderen Apps (z. B. Yazio, MyFitnessPal) übernehmen */
  let fd = 0;
  for (const x of data.foods || []) {
    const key = 'fd' + x.id;
    if (x.pkg === data.self || seen.has(key) || !(x.kcal > 0)) continue;
    seen.add(key);
    if (D.foods.some(f => Math.abs(f.d - x.t) < 2 * 60e3 && Math.abs((f.kcal || 0) - x.kcal) < 3)) continue;
    const r1 = v => Math.round((v || 0) * 10) / 10;
    D.foods.push({id: 'hc' + uid(), d: x.t, meal: mealNow(x.t), n: x.name || (x.src ? `${x.src}` : "Repas"), kcal: Math.round(x.kcal), p: r1(x.p), c: r1(x.c), f: r1(x.f), src: 'hc'});
    fd++;
  }
  if (fd) sortBy('foods');
  D.hc.seen = [...seen].slice(-4000); D.hc.last = Date.now();
  commit();
  if (added || upd || wk || fd) toast(`Désactivé ${HCN}: ${[added ? `${added} ${added === 1 ? "mesure" : "mesures"}` : '', upd ? `${upd} ${upd === 1 ? "valeur ajoutée" : "valeurs ajoutées"}` : '', wk ? `${wk} ${wk === 1 ? "Training" : "séances"}` : '', fd ? `${fd} ${fd === 1 ? "Repas" : "repas"}` : ''].filter(Boolean).join(', ')}`);
  else if (manual) toast(`${HCN} : rien de nouveau`);
}
window.__healthStatus = st => {
  const n = (st.granted || []).length;
  if (!st.available) { toast(IOS ? "Health n'est pas disponible sur cet appareil." : "Health Connect n'est pas intégré à ce téléphone (à partir d'Android 14)."); return; }
  toast(n ? `${HCN} verbunden${IOS ? '' : ` (${n} sur 9 autorisations)`}` : "Aucune autorisation accordée");
  if (n) { D.settings.health = true; save(); hcSyncAll(); hcPull(false); }
  if ($('#hcBox')) $('#hcBox').innerHTML = hcBoxHtml();
};
function hcBoxHtml() {
  if (!HC.supported()) return "<p class=\"small mute\">La connexion à Health n'existe que dans l'appli sur le téléphone.</p>";
  const st = HC.status(), n = (st.granted || []).length;
  if (!st.available) return IOS ? "<p class=\"small mute\">Health n'est pas disponible sur cet appareil.</p>" : `<p class="small mute">Health Connect n'est pas intégré à ce téléphone. Ça fonctionne à partir d'Android 14 (tu as l'API Android ${st.sdk || '?'}).</p>`;
  return `<div class="row between" style="margin-bottom:10px"><b>${D.settings.health && n ? "Connecté" : "Non connecté"}</b>${IOS ? '' : chip(`${n} sur 9 autorisations`, n >= 9 ? 'check' : 'info', n >= 9 ? 'var(--teal)' : 'var(--ora)')}</div>
    ${IOS && n ? "<p class=\"small mute\" style=\"margin-top:0\">Freigaben änderst du in der Health-App unter Teilen > Applis > OpenReta.</p>" : ''}<p class="small mute" style="margin-top:0">Écrit le poids, la masse grasse, les repas, les séances de musculation, les courses et les calories brûlées dans ${HCN}. ${IOS ? "Lit le poids, la masse grasse et le tour de taille, par ex. depuis l'app de ta balance, tes pas et les entraînements d'autres apps comme l'Apple Watch." : "Lit le poids et la masse grasse, par ex. depuis l'app de ta balance, et tes pas."}</p>${D.settings.health && n && !st.granted.includes('READ_STEPS') ? `<p class="small" style="margin-top:0;color:var(--ora);font-weight:800">Les pas ne sont pas encore autorisés. Touche «${IOS ? "Ouvrir Health" : "Autorisations"} » et autorise les pas.</p>` : ''}
    <div class="two" style="margin-bottom:10px"><button class="btn ghost" style="--c:var(--teal)" id="hcConnect">${ic('heart-pulse')}${n ? (IOS ? "Ouvrir Health" : "Autorisations") : "Connecter"}</button><button class="btn ghost" style="--c:var(--teal)" id="hcSync" ${D.settings.health && n ? '' : 'disabled'}>${ic('refresh-cw')}Synchroniser</button></div>
    ${D.settings.health && n ? `<button class="chip preset" style="--c:var(--mute);margin-bottom:10px" id="hcOff">Désactiver la connexion dans l'appli</button>` : ''}`;
}

/* ---------- BMI ---------- */
const bmiOf = kg => D.profile?.height && kg ? kg / (D.profile.height / 100) ** 2 : null;
const bmiCat = b => b == null ? null : b < 18.5 ? ["Insuffisance pondérale", 'var(--fat)'] : b < 25 ? ["Poids normal", 'var(--teal)'] : b < 30 ? ["Surpoids", 'var(--carb)'] : b < 35 ? ["Obésité de classe 1", 'var(--ora)'] : b < 40 ? ["Obésité de classe 2", 'var(--pro)'] : ["Obésité de classe 3", 'var(--pro)'];
function bmiBar(b) {
  if (b == null) return '';
  const lo = 15, hi = 42, pos = Math.min(Math.max((b - lo) / (hi - lo), 0), 1) * 100, segs = [[15, 18.5, 'var(--fat)'], [18.5, 25, 'var(--teal)'], [25, 30, 'var(--carb)'], [30, 35, 'var(--ora)'], [35, 42, 'var(--pro)']];
  return `<div style="position:relative;margin:8px 0 2px"><div style="display:flex;height:8px;border-radius:99px;overflow:hidden">${segs.map(s => `<span style="width:${(s[1] - s[0]) / (hi - lo) * 100}%;background:${s[2]};opacity:.75"></span>`).join('')}</div><span style="position:absolute;top:-4px;left:calc(${pos}% - 8px);width:16px;height:16px;border-radius:50%;background:var(--card);border:3px solid var(--ink)"></span></div>`;
}

/* ---------- Verbrannte Kalorien durch Sport ---------- */
const weightAt = ts => { let w = null; for (const x of D.weights) if (x.d <= ts + DAY) w = x; return (w || D.weights[0])?.kg || 75; };
/* Schätzung ohne Grundumsatz (der steckt schon im Tagesziel): Krafttraining etwa 5 MET, Laufen etwa 1 kcal pro kg und km.
   Ein eingetragener Wert (z. B. von der Uhr) hat Vorrang. */
function burned(w) {
  if (w.kcal != null && w.kcal !== '' && !isNaN(+w.kcal)) return Math.round(+w.kcal);
  const kg = weightAt(w.d), h = Math.min(w.min || 0, 180) / 60;
  if (w.kind === 'lauf') {
    if (w.ek != null) return Math.round(w.ek);
    if (!w.km) return Math.round(6 * kg * h);
    const m = w.km * 1000, mpm = w.min ? m / w.min : 150;
    return Math.round(runKcal(m, (w.gain || 0) + (w.incline || 0) / 100 * m, mpm, kg));
  }
  if (w.kind === 'akt') return Math.round(Math.max((w.met || 5) - 1, 0) * kg * h);
  return Math.round((w.deload ? 3 : 4) * kg * h);
}
/* Schritte aus Health: gezählt wird nur, was über den normalen Alltag hinausgeht (der steckt schon im Tagesziel)
   und nicht schon als Lauf oder Spaziergang eingetragen ist. Gehen kostet netto etwa 0,5 kcal pro kg und km. */
const isWalk = w => w.kind === 'akt' && /spazier|wander|walk|hik|marche|randon|camin|senderi|ходьб|поход|步行|徒步|المشي/i.test(w.title || '');
const stepsOf = ts => pid() !== 'me' ? null : D.steps?.[dayKey(ts)] ?? null;
const stepBase = () => D.settings.stepBase ?? 5000;
const strideM = () => (D.profile?.height || 175) * (D.profile?.sex === 'w' ? .413 : .415) / 100;
function stepInfo(ts) {
  const n = stepsOf(ts);
  if (n == null) return null;
  const s = dayStart(ts), ws = D.workouts.filter(w => w.d >= s && w.d < s + DAY);
  const loggedKm = ws.reduce((a, w) => a + (w.kind === 'lauf' ? (w.km || (w.min || 0) * .15) : isWalk(w) ? (w.min || 0) * .08 : 0), 0);
  const st = strideM(), extraKm = Math.max(0, (n - stepBase()) * st / 1000 - loggedKm);
  return {n, extra: Math.round(extraKm * 1000 / st), km: n * st / 1000, kcal: Math.round(.5 * weightAt(ts) * extraKm)};
}
const stepKcal = ts => D.settings.stepsKcal === false ? 0 : stepInfo(ts)?.kcal || 0;
const burnedOn = d => D.workouts.filter(w => w.d >= d && w.d < d + DAY).reduce((a, w) => a + burned(w), 0) + stepKcal(d);
const burnedDay = (off = 0) => burnedOn(dayStart(Date.now()) + off * DAY);
const burnedWeek = () => { let a = 0; for (let d = weekStart(Date.now()); d <= Date.now(); d += DAY) a += burnedOn(dayStart(d + 12 * 3600e3)); return a; };
const kcalGoal = (off = 0) => macroGoals().kcal + (D.settings.addSport ? burnedDay(off) : 0);

/* ---------- Profil und Ziele ---------- */
const age = () => { const y = D.profile?.birthYear; const now = new Date().getFullYear(); return y > 1900 && y < now ? now - y : null; };
const lastW = () => D.weights[D.weights.length - 1] || null;
const firstW = () => D.weights[0] || null;
const lastBfEntry = () => [...D.weights].reverse().find(x => x.bf);
function macroGoals() {
  const g = D.goals, kcal = g.kcal || 2000, p = g.p || 0;
  const f = g.f > 0 ? g.f : Math.round(kcal * .3 / 9);
  const c = g.c > 0 ? g.c : Math.max(Math.round((kcal - p * 4 - f * 9) / 4), 0);
  return {kcal, p, c, f};
}
function suggestGoals(kg, cm, a, sex) {
  if (!kg) return {kcal: 2000, p: 140};
  const bmr = 10 * kg + 6.25 * (cm || 175) - 5 * (a || 35) + (sex === 'w' ? -161 : 5);
  const kcal = Math.max(Math.round((bmr * 1.45 - 500) / 50) * 50, sex === 'w' ? 1300 : 1500);
  return {kcal, p: Math.min(Math.round(kg * 1.8 / 5) * 5, 220)};
}

/* ---------- Injektionen und Vial ---------- */
const KA = 2;
/* Wirkstoffe: Farbe, Kurzname, typische Halbwertszeit in Tagen */
/* Wirkstoffe und Peptide. half = Halbwertszeit in Tagen, nur wo Studien sie verlässlich belegen.
   Ohne half (oder kürzer als 1 Tag) gibt es keine Spiegel-Kurve, nur Tagebuch, Vial und Einheiten.
   Quellen: Cagrilintide 159 bis 195 h (Enebo et al., Lancet 2021), CJC-1295 mit DAC 5,8 bis 8,1 Tage (Teichman et al., JCEM 2006). */
const CMPS = {
  reta: {n: 'Retatrutide', s: 'Reta', c: '#7c5cf0', g: ['#8f93ff', '#9d5cf0'], half: 6, cat: 'glp', inc: 1},
  tirz: {n: "Tirzépatide", s: 'Tirz', c: '#0d9f8f', g: ['#5eead4', '#14b8a6'], half: 5, cat: 'glp', inc: 1, a: 'mounjaro zepbound'},
  sema: {n: "Sémaglutide", s: 'Sema', c: '#0b8fd6', g: ['#7dd3fc', '#0ea5e9'], half: 7, cat: 'glp', inc: 1, a: 'ozempic wegovy'},
  cagri: {n: 'Cagrilintide', s: 'Cagri', c: '#d63f7a', half: 7.5, cat: 'glp', a: 'amylin cagrisema'},
  mazdu: {n: 'Mazdutide', s: 'Mazdu', c: '#3b6fd8', cat: 'glp', inc: 1},
  survo: {n: 'Survodutide', s: 'Survo', c: '#0f8a6c', cat: 'glp', inc: 1},
  tesa: {n: 'Tesamorelin', s: 'Tesa', c: '#e0752c', short: 1, cat: 'gh', a: 'egrifta'},
  cjcdac: {n: "CJC-1295 avec DAC", s: 'CJC DAC', c: '#c9547e', half: 7, cat: 'gh'},
  cjc: {n: "CJC-1295 sans DAC", s: 'CJC', c: '#b0458f', short: 1, cat: 'gh', a: 'mod grf 1-29'},
  ipa: {n: 'Ipamorelin', s: 'Ipa', c: '#8a52d6', short: 1, cat: 'gh'},
  serm: {n: 'Sermorelin', s: 'Serm', c: '#6a6fd8', short: 1, cat: 'gh'},
  bpc: {n: 'BPC-157', s: 'BPC', c: '#2e9e5b', cat: 'heal'},
  tb: {n: 'TB-500', s: 'TB-500', c: '#3c8f8f', cat: 'heal', a: 'thymosin beta'},
  wolv: {n: 'Wolverine (BPC + TB)', s: 'Wolverine', c: '#c79a1c', cat: 'heal', a: 'bpc tb500 blend'},
  ghk: {n: 'GHK-Cu', s: 'GHK-Cu', c: '#2a7fb8', cat: 'heal', a: 'copper kupfer'},
  aod: {n: 'AOD-9604', s: 'AOD', c: '#d1563a', cat: 'other'},
  motsc: {n: 'MOTS-c', s: 'MOTS-c', c: '#9b6a2f', cat: 'other'},
  pt141: {n: 'PT-141', s: 'PT-141', c: '#c43d5c', short: 1, cat: 'other', a: 'bremelanotide'},
  kiss: {n: 'Kisspeptin', s: 'Kiss', c: '#d65fa8', short: 1, cat: 'other'},
  epi: {n: 'Epitalon', s: 'Epitalon', c: '#5f7fa0', cat: 'other'},
  nad: {n: 'NAD+', s: 'NAD+', c: '#4e8f3a', cat: 'other'}
};
const CMP_CATS = [['glp', "Perte de poids (GLP-1 et autres)"], ['gh', "Axe de l'hormone de croissance"], ['heal', "Récupération"], ['other', "Autres"], ['own', "Les tiens"]];
const lighten = (hex, f = .45) => { const n = parseInt(hex.slice(1), 16), m = x => Math.round(x + (255 - x) * f); return '#' + [n >> 16, n >> 8 & 255, n & 255].map(m).map(x => x.toString(16).padStart(2, '0')).join(''); };
for (const v of Object.values(CMPS)) if (!v.g) v.g = [lighten(v.c), v.c];
const CMP_KEYS = Object.keys(CMPS);
const BUILTIN = CMP_KEYS.length;
/* Eigene Peptide aus den Einstellungen dazunehmen */
function regCustomCmps() {
  for (const k of CMP_KEYS.splice(BUILTIN)) delete CMPS[k];
  for (const x of D.settings.cmps || []) { CMPS[x.k] = {n: x.n, s: x.n.length > 12 ? x.n.slice(0, 11) + '…' : x.n, c: x.c, g: [lighten(x.c), x.c], half: +x.half || 0, cat: 'own', own: 1}; CMP_KEYS.push(x.k); }
}
regCustomCmps();
const cmpOf = x => x && CMPS[x.cmp] ? x.cmp : 'reta';
const cmpHalf = k => k === 'reta' ? (D.settings.half || 6) : (+D.settings['half_' + k] || CMPS[k]?.half || 0);
const hasCurve = k => cmpHalf(k) >= 1;
const usedCmps = () => { const u = new Set([...D.inj.map(cmpOf), ...D.vials.filter(v => v.active).map(cmpOf)]); return CMP_KEYS.filter(k => u.has(k)); };
const curveCmps = () => usedCmps().filter(hasCurve);
const incCount = () => new Set(activeVials().map(cmpOf).filter(k => CMPS[k].inc)).size;
const multiCmp = () => usedCmps().length > 1;
const cmpCol = k => k === 'reta' && !multiCmp() ? '#6166f5' : CMPS[k].c;
const amount = (Dm, t, k) => {
  if (t < 0 || !hasCurve(k)) return 0;
  const ke = Math.LN2 / cmpHalf(k);
  return Dm * KA / (KA - ke) * (Math.exp(-ke * t) - Math.exp(-KA * t));
};
const level = (ts, k) => D.inj.reduce((s, i) => s + (i.d <= ts && (!k || cmpOf(i) === k) ? amount(i.mg, (ts - i.d) / DAY, cmpOf(i)) : 0), 0);
const lastInj = () => D.inj[D.inj.length - 1] || null;
/* Ganze Sätze mit Platzhalter {n}, damit die Übersetzung die Wortstellung selbst wählen kann */
const fmtN = (t, n) => t.replace('{n}', n);
/* Bewusst ausgelassene Dosen und Pausen: verschieben die nächste Fälligkeit, ohne als Injektion zu zählen */
const SKIP_REASONS = [['interval', "Plan par intervalles"], ['side', "Effets secondaires"], ['travel', "Vacances ou voyage"], ['break', "Pause volontaire"], ['other', "Autre"]];
const skipReason = k => SKIP_REASONS.find(r => r[0] === k)?.[1] || '';
const activePause = (t = Date.now()) => D.skips.find(s => s.kind === 'pause' && s.d <= t && (!s.until || s.until > t)) || null;
const atHour = ts => { const d = new Date(ts); d.setHours(D.settings.remindHour ?? 9, 0, 0, 0); return d.getTime(); };
const nextDue = () => {
  const l = lastInj(), iv = (D.settings.interval || 7) * DAY, now = Date.now(), p = activePause(now);
  if (p) return p.until || null;
  if (!l) return null;
  let due = l.d + iv;
  for (const s of D.skips) {
    if (s.d <= l.d) continue;
    if (s.kind === 'skip') due = Math.max(due, s.d + iv);
    else if (s.until && s.until <= now) due = Math.max(due, s.until);
  }
  return atHour(due);
};
const countdown = ts => {
  if (ts == null) return "Pause";
  const n = Math.round((dayStart(ts) - dayStart(Date.now())) / DAY);
  return n < -1 ? fmtN("{n} jours de retard", -n) : n === -1 ? "en retard depuis hier" : n === 0 ? "aujourd'hui" : n === 1 ? "demain" : fmtN("dans {n} jours", n);
};
const daysAgo = n => n === 0 ? "aujourd'hui" : n === 1 ? "hier" : fmtN("il y a {n} jours", n);
const pauseText = p => p.until ? fmtN("Pause jusqu'au {n}", fdate(p.until)) : "Pause sans date de fin";
const dueBig = () => activePause() ? "Pause" : countdown(nextDue());
const dueSub = () => { const p = activePause(); if (p) return pauseText(p); const d = nextDue(); return d ? fdate(d) : ''; };
const activeVials = () => { const a = D.vials.filter(v => v.active); return CMP_KEYS.flatMap(k => a.filter(v => cmpOf(v) === k)); };
const activeVial = () => { const a = activeVials(); return a.find(v => v.id === U.vialSel) || a[0] || null; };
const vialFor = k => activeVials().find(v => cmpOf(v) === k) || null;
/* Wie viel mg eine Injektion aus einem Vial nimmt (bei aufgeteilten Injektionen aus parts) */
const injFrom = (i, v) => i.parts ? i.parts.filter(p => p.vial === v.id).reduce((s, p) => s + p.mg, 0) : i.vial === v.id ? i.mg : 0;
const UNIT = LANG === 'de' ? 'E' : 'U';
const injUnits = i => i.parts ? i.parts.map(p => fmt(p.units)).join(' + ') : i.units ? fmt(i.units) : '';
const vialOwn = v => allInj().reduce((s, i) => s + injFrom(i, v), 0);
const vialOuts = v => (D.outs || []).filter(o => o.vial === v.id);
const vialUsed = v => vialOwn(v) + vialOuts(v).reduce((s, o) => s + o.mg, 0) + (v.adj || 0);
const OUT_KINDS = {share: ["Pour quelqu'un d'autre", 'users', 'var(--teal)'], waste: ["Jeté", 'trash-2', 'var(--ora)'], other: ["Autre", 'circle-minus', 'var(--mute)']};
/* Haltbarkeit: Tage bis zum Datum, das beim Anmischen festgelegt wurde */
const expDays = v => v && v.exp ? Math.round((dayStart(v.exp) - dayStart(Date.now())) / DAY) : null;
const expText = n => n === null ? '' : n < 0 ? (n === -1 ? "expiré depuis hier" : fmtN("expiré depuis {n} jours", -n)) : n === 0 ? "expire aujourd'hui" : n === 1 ? "expire demain" : fmtN("encore {n} jours", n);
/* Verbrauch pro Woche aus dem Vial (du und andere), über die letzten 4 Wochen */
function vialWeekly(v) {
  const since = Math.max(Date.now() - 28 * DAY, v.mixed || 0), days = Math.max((Date.now() - since) / DAY, 7);
  const own = D.inj.filter(i => i.d >= since).reduce((s, i) => s + injFrom(i, v), 0);
  const others = vialOuts(v).filter(o => o.kind === 'share' && o.d >= since).reduce((s, o) => s + o.mg, 0) + (HIDDEN.inj || []).filter(i => i.d >= since).reduce((s, i) => s + injFrom(i, v), 0);
  return {own: own / days * 7, others: others / days * 7, total: (own + others) / days * 7};
}
const vialLeft = v => Math.max(v.total - vialUsed(v), 0);
const conc = v => v.total / v.water;
/* Nächste Stelle im Wechsel, ausgehend von der zuletzt gespritzten Stelle (Injektionen ohne Stelle zählen nicht) */
const nextSite = () => { const l = [...D.inj].reverse().find(i => i.d <= Date.now() + DAY && SITE_IDS.includes(i.site)); const i = l ? SITE_IDS.indexOf(l.site) : -1; return SITE_IDS[(i + 1) % SITE_IDS.length]; };
let reminderKey = '';
function syncReminder() {
  const ids = multiP() ? D.people.map(x => x.id) : [pid()];
  const plan = ids.map((id, n) => withPerson(id, () => ({id, nid: id === 'me' ? 1 : 40 + n, due: nextDue(), l: lastInj(), pause: !!activePause()})));
  const on = !!D.settings.remind;
  const key = on ? plan.map(x => `${x.id}:${x.due}`).join(',') : 'off';
  if (key === reminderKey) return;
  reminderKey = key;
  for (let n = 0; n < 8; n++) Native.cancel(40 + n);
  if (!on) { Native.cancel(1); return; }
  for (const x of plan) {
    if (!x.due) { Native.cancel(x.nid); continue; }
    const who = multiP() ? `${pName(x.id)}: ` : '';
    if (x.pause || !x.l) Native.schedule(x.nid, x.due, who + "Fin de la pause", "Ta pause notée se termine aujourd'hui. Note ta prochaine injection si tu reprends, ou prolonge la pause.");
    else Native.schedule(x.nid, x.due, who + "Injection prévue", `Ta prochaine injection est prévue aujourd'hui. Dernière ${fmt(x.l.mg, 2)} mg, ${siteLabel(x.l.site) || "zone libre"}.`);
  }
}
/* Erinnerung an das Haltbarkeitsdatum des aktiven Vials: 2 Tage vorher und am Tag selbst */
let expKey = '';
/* Monatsfoto: Erinnerung am 1. des nächsten Monats */
let photoKey = '';
function syncPhotoReminder() {
  const on = D.settings.remind && D.settings.photoRemind !== false && D.profile;
  const n = new Date(); const at = new Date(n.getFullYear(), n.getMonth() + 1, 1, D.settings.remindHour ?? 9, 30).getTime();
  const key = on ? `${at}` : 'off';
  if (key === photoKey) return; photoKey = key;
  Native.cancel(5); if (on) Native.schedule(5, at, "Photo du mois", "Nouveau mois : c'est le moment de faire tes photos de progression. Même lumière et même pose, comme ça tu peux bien comparer.");
}
function syncExpReminder() {
  const v = D.vials.find(x => x.active), on = D.settings.remind && v && v.exp;
  const key = on ? `${v.id}-${v.exp}-${D.settings.remindHour}` : 'off';
  if (key === expKey) return;
  expKey = key;
  Native.cancel(3); Native.cancel(4);
  if (!on) return;
  const at = (ts, back) => { const d = new Date(dayStart(ts) - back * DAY); d.setHours(D.settings.remindHour ?? 9, 0, 0, 0); return d.getTime(); };
  const label = `${fmt(v.total)} mg flacon du ${new Date(v.mixed).toLocaleDateString(LOC, {day: 'numeric', month: 'short'})}`;
  if (at(v.exp, 2) > Date.now()) Native.schedule(3, at(v.exp, 2), "Le flacon expire bientôt", `${label} : à utiliser avant le ${fdate(v.exp)}. Reste ${fmt(vialLeft(v), 2)} mg.`);
  if (at(v.exp, 0) > Date.now()) Native.schedule(4, at(v.exp, 0), "Le flacon expire aujourd'hui", `${label} : c'est la date d'expiration aujourd'hui. Prévois un nouveau flacon.`);
}

/* ---------- Aktivität, Serie, Abzeichen ---------- */
function activeDays() {
  const s = new Set();
  for (const k of ['inj', 'weights', 'foods', 'workouts', 'checks']) for (const x of D[k] || []) s.add(dayKey(x.d));
  return s;
}
function streak() {
  const s = activeDays(); let n = 0; let t = Date.now();
  if (!s.has(dayKey(t))) t -= DAY;
  while (s.has(dayKey(t))) { n++; t -= DAY; }
  return n;
}
function bestStreak() {
  const days = [...activeDays()].map(k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d).getTime(); }).sort((a, b) => a - b);
  let best = 0, cur = 0, prev = null;
  for (const d of days) { cur = prev !== null && Math.round((d - prev) / DAY) === 1 ? cur + 1 : 1; best = Math.max(best, cur); prev = d; }
  return best;
}
function proteinDays() {
  const by = {};
  for (const f of D.foods) by[dayKey(f.d)] = (by[dayKey(f.d)] || 0) + (f.p || 0);
  const goal = macroGoals().p;
  return Object.values(by).filter(v => goal > 0 && v >= goal).length;
}
function badges() {
  const strength = D.workouts.filter(w => w.kind === 'kraft').length, runs = D.workouts.filter(w => w.kind === 'lauf').length;
  const loss = firstW() && lastW() ? firstW().kg - lastW().kg : 0;
  const best = bestStreak(), pdays = proteinDays();
  const any = D.inj.length + D.weights.length + D.foods.length + D.workouts.length;
  return [
    ['flag', "C'est parti", 'var(--teal)', "Première entrée faite.", Math.min(any, 1), 1],
    ['flame', "7 jours", 'var(--ora)', "Quelque chose noté 7 jours d'affilée.", best, 7],
    ['dumbbell', "Première séance", 'var(--vio)', "Première séance de musculation terminée.", strength, 1],
    ['arrow-down-circle', "Moins 5 kg", 'var(--ind)', "5 kg de moins qu'à la première mesure.", Math.max(loss, 0), 5],
    ['zap', "Pro des protéines", 'var(--pro)', "Objectif de protéines atteint 7 jours.", pdays, 7],
    ['syringe', "Tenir bon", 'var(--ind)', "4 injections notées.", D.inj.length, 4],
    ['trophy', "10 séances", '#e2a400', "10 séances de musculation terminées.", strength, 10],
    ['footprints', "10 courses", 'var(--teal)', "10 courses notées.", runs, 10],
    ['award', "Moins 10 kg", 'var(--vio)', "10 kg de moins qu'à la première mesure.", Math.max(loss, 0), 10],
    ['utensils', "100 repas", 'var(--ora)', "100 repas notés.", D.foods.length, 100],
    ['flame-kindling', "30 jours", '#e0453a', "Quelque chose noté 30 jours d'affilée.", best, 30],
    ['medal', "50 séances", '#e2a400', "50 séances de musculation terminées.", strength, 50]
  ].map(b => ({icon: b[0], name: b[1], col: b[2], desc: b[3], have: b[4], need: b[5], done: b[4] >= b[5]}));
}

/* ---------- Training: Startgewichte und Steigerung ---------- */
const perHand = e => /Kurzhantel|pro Hand|pro Arm|pro Seite/.test(e.eq + e.tip);
const incFor = id => { const e = DATA.ex[id]; if (e.bw) return 0; const own = D.train.step?.[id]; if (own > 0) return own; return IMP() ? fromU(e.co && e.lo && !perHand(e) ? 10 : 5, 'kg') : perHand(e) ? 2 : (e.co && e.lo ? 5 : 2.5); };
/* Gewichtsschritte: metrisch 1 kg (Kurzhanteln) bzw. 2,5 kg, imperial 5 lb */
const wStep = e => IMP() ? fromU(5, 'kg') : perHand(e) ? 1 : 2.5;
/* Muskelmasse der Waage: Werte über ~55 % des Gewichts sind meist „Muskelmasse“ (fast fettfreie Masse), darunter Skelettmuskel */
const lastMuEntry = () => [...D.weights].reverse().find(x => x.mu > 0) || null;
const leanFromMu = (mu, kg) => mu / kg > .55 ? mu * 1.05 : mu / .53;
const effWeight = () => {
  const w = lastW(); if (!w) return null;
  const ref = D.profile?.sex === 'w' ? .75 : .85, mu = lastMuEntry(), bf = lastBfEntry()?.bf;
  if (mu) return Math.min(leanFromMu(mu.mu, mu.kg) / ref, w.kg);
  return bf ? Math.min(w.kg * (1 - bf / 100) / ref, w.kg) : Math.min(w.kg, 100);
};
const strengthFactor = () => {
  let f = D.profile?.sex === 'w' ? .6 : 1;
  if (D.train.level) f *= 1.35;
  const a = age(); if (a) { if (a >= 60) f *= .75; else if (a >= 45) f *= .85; }
  return f;
};
const stepOf = id => D.train.step?.[id] > 0 ? D.train.step[id] : wStep(DATA.ex[id]);
const isBar = id => typeof BAR !== 'undefined' && BAR.includes(id);
const barKg = id => id === 'bbcurl' || id === 'bbskull' ? 10 : 20;
const startWeight = id => {
  const e = DATA.ex[id], ew = effWeight(); if (!e || e.bw || !ew) return null;
  const step = stepOf(id);
  return Math.max(Math.round(ew * e.r * strengthFactor() / step) * step, step, isBar(id) ? barKg(id) : 0);
};
/* Eigene Angabe „schaffe ich“ (Gewicht × Wdh.) in ein Arbeitsgewicht für eine Ziel-Wiederholungszahl umrechnen (Epley) */
const rm1 = (w, r) => r <= 1 ? w : w * (1 + r / 30);
const fromKnown = (id, reps) => {
  const k = D.train.known?.[id]; if (!k || !(k.w > 0) || !(k.r > 0)) return null;
  const step = stepOf(id), w = rm1(k.w, k.r) / (1 + reps / 30);
  return Math.max(Math.floor(w / step + 1e-6) * step, step);
};
/* Scheibenrechner für Langhantel-Übungen: was pro Seite auf die Stange kommt */
const plates = (id, w) => {
  if (!isBar(id) || !(w > 0)) return '';
  const imp = IMP(), W = imp ? toU(w, 'kg') : w, bar = imp ? (barKg(id) === 10 ? 25 : 45) : barKg(id);
  let side = (W - bar) / 2; if (side < .01) return fmtN("Barre seule ({n})", `${fmt(bar)} ${imp ? 'lb' : 'kg'}`);
  const out = []; for (const p of imp ? [45, 35, 25, 10, 5, 2.5] : [25, 20, 15, 10, 5, 2.5, 1.25]) while (side >= p - .01) { out.push(p); side -= p; }
  return out.length ? fmtN("Par côté : {n}", out.map(p => fmt(p, 2)).join(' + ')) + ` (${fmtN("barre {n}", `${fmt(bar)} ${imp ? 'lb' : 'kg'}`)})` : '';
};
/* Block mit steigender Anstrengung: anfangs mehr Reserve, kurz vor der leichteren Woche am härtesten */
const blockRir = () => {
  const st = deloadState(); if (!st.every || st.on) return null;
  const m = Math.max(st.every - 1, 1), n = Math.min((st.weeks || 0) + 1, m);
  return {n, m, rir: n <= m / 3 ? 3 : n <= 2 * m / 3 ? 2 : 1};
};
/* Im Training: Satz klar zu leicht (deutlich über dem Bereich oder viel Reserve) → folgende Sätze schwerer */
function bumpUp(ei, si) {
  const ex = D.session.ex[ei], st = ex.sets[si], e = DATA.ex[ex.id]; if (!e || e.bw || !(st.w > 0) || D.session.deload) return;
  const pl = plannedFor(ex.id, ex.sets.length), easy = st.r >= pl.r[1] + 2 || (st.rir !== '' && st.rir != null && st.rir >= 5 && st.r >= pl.r[0]);
  if (!easy) return;
  const step = stepOf(ex.id), est = rm1(st.w, st.rir > 0 ? st.r + st.rir : st.r) / (1 + (pl.r[0] + 2) / 30);
  const nw = Math.max(Math.floor(est / step + 1e-6) * step, st.w + incFor(ex.id) || st.w + step);
  let n = 0; for (const x of ex.sets.slice(si + 1)) if (!x.done && x.w <= st.w) { x.w = nw; x.r = pl.r[0]; n++; }
  if (n) { ex.bumped = nw; toast(fmtN("Bravo ! Séries suivantes avec {n}", `${fmt(toU(nw, 'kg'), 1)} ${IMP() ? 'lb' : 'kg'}`)); }
}
/* Pausenlänge mit Faktor aus den Feineinstellungen (z. B. doppelt mit Trainingspartner) */
const restSec = id => Math.round(plannedFor(id).rest * (D.train.restMul || 1));
const restLabel = sec => { const s = Math.round(sec * (D.train.restMul || 1)); return s % 60 ? `${Math.floor(s / 60)}:${pad2(s % 60)} min` : `${s / 60} min`; };
const lastDate = id => { for (let i = D.workouts.length - 1; i >= 0; i--) { const w = D.workouts[i]; if (w.kind === 'kraft' && (w.sets || []).some(x => x.ex === id)) return w.d; } return 0; };
const plannedFor = (id, sets = 3) => { const e = DATA.ex[id]; if (e.bw) return e.co ? {sets, r: D.train.level ? [6, 12] : [4, 10], rest: 120} : {sets, r: [12, 20], rest: 60}; return e.co ? {sets, r: D.train.level ? [6, 10] : [8, 12], rest: 120} : {sets, r: [10, 15], rest: 75}; };
function lastSets(id) {
  for (let i = D.workouts.length - 1; i >= 0; i--) {
    const w = D.workouts[i]; if (w.kind !== 'kraft') continue;
    const s = (w.sets || []).filter(x => x.ex === id); if (s.length) return s;
  }
  return [];
}
function suggest(id, sets = 3) {
  const e = DATA.ex[id], pl = plannedFor(id, sets), inc = incFor(id), kn = D.train.known?.[id];
  /* Neue eigene Angabe schlägt alte Trainingsdaten */
  const last = kn && kn.d > lastDate(id) ? [] : lastSets(id);
  if (!last.length && kn && kn.w > 0 && !e.bw) {
    const w = fromKnown(id, pl.r[0] + 1);
    return {w, text: fmtN("D'après ta saisie ({n}) :", `${fmt(kn.w)} kg × ${kn.r}`) + ` ${fmt(w)} kg${perHand(e) ? " par main" : ''} ` + fmtN("pour {n} rép.", `${pl.r[0]} à ${pl.r[1]}`) + " Si tu en fais plus, ça monte à la série suivante."};
  }
  if (!last.length) {
    if (e.bw) return {w: 0, text: `Première fois : ${pl.r[0]} à ${pl.r[1]} répétitions propres au poids du corps.`};
    const w = startWeight(id);
    return w ? {w, text: `Suggestion de départ ${fmt(w)} kg${perHand(e) ? " par main" : ''}. Les machines varient : si tu fais plus de ${pl.r[1] + 3} répétitions, prends plus lourd. Si tu n'arrives pas à ${pl.r[0]}, prends plus léger.`}
      : {w: 0, text: `Indique ton poids pour obtenir une suggestion de départ. D'ici là, un poids qui permet ${pl.r[1]} répétitions propres.`};
  }
  const top = Math.max(...last.map(x => x.w)), work = last.filter(x => x.w >= top - .01), reps = work.map(x => x.r).join(', ');
  const rirs = work.map(x => x.rir).filter(x => x != null && x !== ''), rir = rirs.length ? rirs.reduce((a, b) => a + +b, 0) / rirs.length : null;
  const rirTxt = rir != null ? `, en moyenne ${fmt(rir)} répétitions en réserve` : '';
  if (e.bw && top === 0) return {w: 0, text: `La dernière fois ${reps} rép.${rirTxt}. Aujourd'hui, essaie 1 de plus à chaque série.`};
  if (work.some(x => x.r >= pl.r[1] + 4) || (rir != null && rir >= 4 && work.every(x => x.r >= pl.r[0]))) { const best = Math.max(...work.map(x => x.r + (rir != null ? Math.min(rir, 6) : 0))), step = stepOf(id), n = Math.max(top + 2 * inc, Math.floor(rm1(top, best) / (1 + (pl.r[0] + 1) / 30) / step + 1e-6) * step); return {w: n, text: `La dernière fois nettement trop léger (${reps} rép.${rirTxt}). Aujourd'hui ${fmt(n)} kg.`}; }
  if (work.length >= pl.sets && work.every(x => x.r >= pl.r[1])) { const n = top + inc; return {w: n, text: `Toutes les séries à ${pl.r[1]} rép. réussies${rirTxt}. Aujourd'hui ${fmt(n)} kg et de nouveau à ${pl.r[0]} rép.`}; }
  /* Nicht automatisch runtergehen: beim Gewicht bleiben und sich in den Bereich hocharbeiten */
  if (work.every(x => x.r < pl.r[0]) && top > inc) return {w: top, text: `La dernière fois ${fmt(top)} kg avec ${reps} rép. Tiens bon et monte jusqu'à ${pl.r[0]} rép., ensuite le poids remonte.`};
  if (rir != null && rir >= 3 && inc) { const n = top + inc; return {w: n, text: `La dernière fois ${reps} rép. avec beaucoup de réserve${rirTxt}. Aujourd'hui ${fmt(n)} kg.`}; }
  return {w: top, text: `La dernière fois ${fmt(top)} kg avec ${reps} rép.${rirTxt}. Même poids, objectif : 1 rép. de plus par série${D.train.rir ? ", 1 à 2 rép. en réserve" : ''}.`};
}
function exHistory(id) {
  const days = {};
  for (const w of D.workouts) if (w.kind === 'kraft') for (const s of w.sets || []) if (s.ex === id && s.w > 0 && s.r > 0) {
    const k = dayKey(w.d), rm = s.r === 1 ? s.w : s.w * (1 + s.r / 30);
    if (!days[k]) days[k] = {d: w.d, rm: 0, w: 0};
    days[k].rm = Math.max(days[k].rm, rm); days[k].w = Math.max(days[k].w, s.w);
  }
  return Object.values(days).sort((a, b) => a.d - b.d);
}
const ALT_GROUPS = [['legpress', 'hack', 'smithsquat', 'lunges', 'bbsquat', 'goblet'], ['legext'], ['legcurl', 'lyingcurl', 'rdl'], ['glute', 'abductor', 'bbhip'], ['adductor'], ['calf', 'dbcalf'], ['chestpress', 'inclinepress', 'dbbench', 'bbbench', 'bbincline'], ['fly', 'cablefly', 'dbfly'], ['shoulderpress', 'dbpress', 'ohp'], ['lateral', 'cablelateral', 'dblateral'], ['revfly', 'facepull', 'dbrevfly'], ['latpull', 'closelat', 'pullup'], ['seatedrow', 'cablerow', 'dbrow', 'bbrow'], ['hyperext', 'backext', 'rdl', 'deadlift'], ['bicepsmachine', 'cablecurl', 'dbcurl', 'bbcurl'], ['pushdown', 'overheadtri', 'dipmachine', 'dips', 'dbtri', 'bbskull'], ['abmachine', 'cablecrunch', 'legraise', 'crunch']];
const alternatives = id => [...new Set(ALT_GROUPS.filter(g => g.includes(id)).flat())].filter(x => x !== id && avail(x));


/* Nur Geräte mit Steckgewicht oder Kabelzug. m: Muskelanteil je Satz (1 = Hauptmuskel, 0,5 = mittrainiert) */
const MUSCLES = [['brust', "Pectoraux"], ['ruecken', "Dos"], ['schulter', "Épaules"], ['quad', "Avant des cuisses"], ['ham', "Arrière des cuisses"], ['po', "Fessiers"], ['bizeps', "Biceps"], ['trizeps', "Triceps"], ['waden', "Mollets"], ['bauch', "Abdos"]];
const MM = {
  legpress: {quad: 1, po: .5}, legext: {quad: 1}, legcurl: {ham: 1}, lyingcurl: {ham: 1}, glute: {po: 1, ham: .5}, abductor: {po: .5}, adductor: {quad: .5}, calf: {waden: 1},
  chestpress: {brust: 1, trizeps: .5, schulter: .5}, inclinepress: {brust: 1, schulter: .5, trizeps: .5}, fly: {brust: 1},
  latpull: {ruecken: 1, bizeps: .5}, closelat: {ruecken: 1, bizeps: .5}, seatedrow: {ruecken: 1, bizeps: .5, schulter: .5}, cablerow: {ruecken: 1, bizeps: .5},
  shoulderpress: {schulter: 1, trizeps: .5}, lateral: {schulter: 1}, revfly: {schulter: 1, ruecken: .5}, facepull: {schulter: 1, ruecken: .5},
  bicepsmachine: {bizeps: 1}, cablecurl: {bizeps: 1}, pushdown: {trizeps: 1}, dipmachine: {trizeps: 1, brust: .5}, abmachine: {bauch: 1}, backext: {ruecken: .5, po: .5},
  smithsquat: {quad: 1, po: .5}, hack: {quad: 1, po: .5}, lunges: {quad: 1, po: .5}, rdl: {ham: 1, po: .5, ruecken: .5},
  dbbench: {brust: 1, trizeps: .5, schulter: .5}, cablefly: {brust: 1}, dbpress: {schulter: 1, trizeps: .5}, cablelateral: {schulter: 1},
  dbrow: {ruecken: 1, bizeps: .5}, dbcurl: {bizeps: 1}, overheadtri: {trizeps: 1}, cablecrunch: {bauch: 1}, hyperext: {ruecken: .5, po: .5}, legraise: {bauch: 1},
  bbsquat: {quad: 1, po: 1}, bbbench: {brust: 1, trizeps: .5, schulter: .5}, deadlift: {po: 1, ham: .5, ruecken: .5, quad: .5}, bbrow: {ruecken: 1, bizeps: .5, schulter: .5},
  ohp: {schulter: 1, trizeps: .5}, pullup: {ruecken: 1, bizeps: .5}, dips: {trizeps: 1, brust: .5, schulter: .5}, bbcurl: {bizeps: 1},
  dblateral: {schulter: 1}, dbfly: {brust: 1}, dbtri: {trizeps: 1}, dbcalf: {waden: 1}, dbrevfly: {schulter: 1, ruecken: .5}, goblet: {quad: 1, po: .5}, bbhip: {po: 1, ham: .5}, bbskull: {trizeps: 1}, crunch: {bauch: 1}, bbincline: {brust: 1, schulter: .5, trizeps: .5}
};
/* Freie Gewichte, Bank und Multipresse: fallen bei „Nur Geräte“ weg */
const FREE = ['smithsquat', 'lunges', 'rdl', 'dbbench', 'dbpress', 'dbrow', 'dbcurl', 'hyperext', 'legraise', 'pullup', 'dips'];
/* Langhantel-Klassiker: nur bei Ausrüstung „Alles inkl. Langhantel“ */
const BAR = ['bbsquat', 'bbbench', 'deadlift', 'bbrow', 'ohp', 'bbcurl', 'bbhip', 'bbskull', 'bbincline'];
/* Darf die Übung in den Plan? Ausrüstung und Geräte, die das eigene Studio nicht hat */
/* Ausrüstung frei kombinierbar: m = Geräte und Kabelzug, d = Kurzhanteln, b = Langhantel. Körpergewicht (Klimmzug, Dips, Rückenstrecker, Beinheben) mit Hanteln oder Langhantel. */
const DB = ['lunges', 'rdl', 'dbbench', 'dbpress', 'dbrow', 'dbcurl', 'dblateral', 'dbfly', 'dbtri', 'dbcalf', 'dbrevfly', 'goblet'], BW = ['pullup', 'dips', 'hyperext', 'legraise', 'crunch'];
const eqs = () => Array.isArray(D.train.eq) && D.train.eq.length ? D.train.eq : ({1: ['m'], 2: ['m', 'd', 'b']}[D.train.equip] || ['m', 'd']);
const eqOf = id => BAR.includes(id) ? 'b' : DB.includes(id) ? 'd' : BW.includes(id) ? 'w' : 'm';
const eqOk = id => { const c = eqOf(id), e = eqs(); return c === 'w' ? e.includes('d') || e.includes('b') : e.includes(c); };
const avail = id => !!DATA.ex[id] && eqOk(id) && !(D.train.noEq || []).includes(id);
const TEMPLATES = {
  'Ganzkörper A': ['legpress', 'chestpress', 'latpull', 'legcurl', 'shoulderpress', 'pushdown', 'bicepsmachine', 'calf', 'abmachine', 'lateral', 'glute', 'revfly', 'smithsquat', 'dbbench', 'rdl', 'dbcurl'],
  'Ganzkörper B': ['seatedrow', 'inclinepress', 'legpress', 'legext', 'lyingcurl', 'lateral', 'revfly', 'cablecurl', 'dipmachine', 'glute', 'abmachine', 'calf', 'dbrow', 'dbpress', 'lunges', 'cablefly'],
  'Ganzkörper C': ['closelat', 'legpress', 'fly', 'legcurl', 'shoulderpress', 'cablerow', 'pushdown', 'bicepsmachine', 'calf', 'backext', 'glute', 'abmachine', 'lateral', 'rdl', 'dbbench', 'hack', 'cablelateral'],
  'Oberkörper A': ['chestpress', 'latpull', 'shoulderpress', 'seatedrow', 'fly', 'lateral', 'pushdown', 'bicepsmachine', 'revfly', 'dbbench', 'dbrow', 'dbpress', 'dbcurl'],
  'Unterkörper A': ['legpress', 'legcurl', 'legext', 'glute', 'calf', 'abductor', 'abmachine', 'backext', 'smithsquat', 'rdl', 'lunges', 'legraise'],
  'Oberkörper B': ['inclinepress', 'closelat', 'cablerow', 'dipmachine', 'revfly', 'lateral', 'cablecurl', 'fly', 'dbpress', 'cablefly', 'overheadtri'],
  'Unterkörper B': ['legpress', 'lyingcurl', 'legext', 'glute', 'adductor', 'calf', 'abmachine', 'backext', 'hack', 'rdl', 'lunges', 'cablecrunch'],
  'Push': ['chestpress', 'shoulderpress', 'inclinepress', 'fly', 'lateral', 'pushdown', 'dipmachine', 'dbbench', 'dbpress', 'cablefly', 'cablelateral', 'overheadtri'],
  'Pull': ['latpull', 'seatedrow', 'closelat', 'cablerow', 'revfly', 'bicepsmachine', 'cablecurl', 'backext', 'dbrow', 'dbcurl', 'hyperext'],
  'Beine': ['legpress', 'legcurl', 'legext', 'lyingcurl', 'glute', 'calf', 'abmachine', 'smithsquat', 'rdl', 'lunges', 'hack']
};
/* Langhantel und Körpergewicht in die Vorlagen mischen. Nur Objekt-Schlüssel, damit die Übersetzung sie nicht verändert. */
const BAR_ADD = {'Ganzkörper A': ['bbsquat', 'bbbench', 'bbrow'], 'Ganzkörper B': ['deadlift', 'ohp', 'pullup', 'bbincline'], 'Ganzkörper C': ['bbsquat', 'bbbench', 'pullup', 'dips'], 'Oberkörper A': ['bbbench', 'bbrow', 'ohp', 'pullup', 'bbcurl', 'bbincline'], 'Unterkörper A': ['bbsquat', 'deadlift'], 'Oberkörper B': ['bbincline', 'pullup', 'dips', 'ohp', 'bbrow'], 'Unterkörper B': ['deadlift', 'bbsquat'], Push: ['bbbench', 'bbincline', 'ohp', 'dips'], Pull: ['pullup', 'bbrow', 'bbcurl'], Beine: ['bbsquat', 'deadlift']};
for (const t in BAR_ADD) TEMPLATES[t].push(...BAR_ADD[t]);
/* Freie Gewichte für Isolationsübungen, damit auch reines Hantel- oder Langhantel-Training alle Muskeln trifft */
const FREE_ADD = {'Ganzkörper A': ['goblet', 'dblateral', 'dbtri', 'dbcalf', 'crunch', 'bbhip'], 'Ganzkörper B': ['dbfly', 'dbrevfly', 'dbcalf', 'crunch', 'bbskull', 'goblet'], 'Ganzkörper C': ['dblateral', 'dbtri', 'bbhip', 'crunch', 'dbcalf'], 'Oberkörper A': ['dbfly', 'dblateral', 'dbtri', 'dbrevfly', 'bbskull'], 'Unterkörper A': ['goblet', 'bbhip', 'dbcalf', 'crunch'], 'Oberkörper B': ['dblateral', 'dbrevfly', 'dbtri', 'dbfly', 'bbskull'], 'Unterkörper B': ['bbhip', 'goblet', 'dbcalf', 'crunch'], Push: ['dbfly', 'dblateral', 'dbtri', 'bbskull'], Pull: ['dbrevfly'], Beine: ['goblet', 'bbhip', 'dbcalf', 'crunch']};
for (const t in FREE_ADD) TEMPLATES[t].push(...FREE_ADD[t]);
Object.assign(TEMPLATES, {'Push 2': TEMPLATES.Push, 'Pull 2': TEMPLATES.Pull, 'Beine 2': TEMPLATES.Beine});
const TK = Object.keys(TEMPLATES);
const FOCUS = {'Ganzkörper A': "Jambes, pectoraux, dos", 'Ganzkörper B': "Dos, pectoraux, jambes", 'Ganzkörper C': "Dos, jambes, pectoraux", 'Oberkörper A': "Pectoraux, dos, épaules", 'Unterkörper A': "Jambes, fessiers, abdos", 'Oberkörper B': "Pectoraux, dos, bras", 'Unterkörper B': "Jambes, fessiers, dos", 'Push': "Pectoraux, épaules, triceps", 'Pull': "Dos, biceps", 'Beine': "Jambes, fessiers, mollets"};
Object.assign(FOCUS, {'Push 2': FOCUS.Push, 'Pull 2': FOCUS.Pull, 'Beine 2': FOCUS.Beine});
/* Angezeigte Namen der Trainingstage (werden übersetzt), Schlüssel bleiben deutsch */
const TTL = {'Ganzkörper A': "Full body A", 'Ganzkörper B': "Full body B", 'Ganzkörper C': "Full body C", 'Oberkörper A': "Haut du corps A", 'Unterkörper A': "Bas du corps A", 'Oberkörper B': "Haut du corps B", 'Unterkörper B': "Bas du corps B", Push: "Push", Pull: "Pull", Beine: "Jambes", 'Push 2': "Push 2", 'Pull 2': "Pull 2", 'Beine 2': "Jambes 2"};
const SPLIT = {2: [0, 1], 3: [0, 1, 2], 4: [3, 4, 5, 6], 5: [7, 8, 9, 3, 4], 6: [7, 8, 9, 10, 11, 12]};
const WARMUP = 7;
/* Minuten pro Satz inklusive Pause: große Übungen 2 min Pause, kleine 75 s */
const setTime = id => DATA.ex[id].co ? 3 : 2.25;
/* Plan nach Bedarf: Runde für Runde bekommt jedes Training das Gerät, das die größte noch offene
   Lücke im Wochenvolumen am zeitsparendsten füllt, bis die Zeit pro Training aufgebraucht ist. */
let planCache = {};
/* Eigene Anpassungen pro Trainingstag (Übungen, Sätze), dauerhaft gespeichert */
const modKey = (custom, i) => custom ? `c:${MUSCLES.map(m => m[0]).filter(k => D.train.pick.includes(k)).join('+')}:${D.train.cdur}` : `w${Math.min(Math.max(D.train.days, 2), 6)}:${i}`;
function applyMod(day, key) {
  const m = D.train.mods?.[key]; if (!day || !Array.isArray(m)) return day;
  const ex = m.filter(e => avail(e.id)).map(e => ({id: e.id, sets: Math.max(1, Math.min(10, e.sets | 0 || 3))})); if (!ex.length) return day;
  const n0 = day.ex.reduce((n, e) => n + e.sets, 0) || 1, n1 = ex.reduce((n, e) => n + e.sets, 0);
  return {...day, ex, mod: key, min: Math.round(WARMUP + (day.min - WARMUP) * n1 / n0)};
}
const plan = () => planBase().map((d, i) => applyMod(d, modKey(false, i)));
const customPlan = () => applyMod(customBase(), modKey(true));
function planBase() {
  const key = `${D.train.dur}-${D.train.days}-${D.train.level}-${eqs().join('')}-${JSON.stringify(D.train.swaps || {})}-${(D.train.noEq || []).join()}`;
  if (planCache[key]) return planCache[key];
  const titles = SPLIT[Math.min(Math.max(D.train.days, 2), 6)].map(i => TK[i]), budget = D.train.dur - WARMUP, adv = D.train.level === 1;
  const base = D.train.dur <= 30 ? 2 : 3;
  const need = Object.fromEntries(MUSCLES.map(m => [m[0], target(m[0])[0] + 1]));
  const days = titles.map(k => ({k, t: TTL[k], f: FOCUS[k], ex: [], used: 0, open: true}));
  let progress = true;
  while (progress) {
    progress = false;
    for (const day of days) {
      if (!day.open) continue;
      let best = null, bestScore = 0;
      for (const id of TEMPLATES[day.k]) {
        if (day.ex.some(e => e.id === id)) continue;
        if (!avail(id)) continue;
        if (day.ex.some(e => JSON.stringify(Object.keys(MM[e.id]).sort()) === JSON.stringify(Object.keys(MM[id]).sort()) && DATA.ex[e.id].co === DATA.ex[id].co)) continue;
        const sets = DATA.ex[id].co && adv && D.train.dur >= 90 ? 4 : base;
        const cost = sets * setTime(id);
        if (day.used + cost > budget + 1) continue;
        const gain = Object.entries(MM[id] || {}).reduce((g, [m, f]) => g + Math.min(Math.max(need[m], 0), sets * f), 0);
        const hit = new Set(day.ex.flatMap(e => Object.entries(MM[e.id]).filter(([, f]) => f >= 1).map(([m]) => m)));
        const fresh = Object.entries(MM[id] || {}).some(([m, f]) => f >= 1 && !hit.has(m) && !SMALL.includes(m));
        const score = gain / cost + (DATA.ex[id].co ? .05 : 0) + (fresh ? .3 : 0) + (BAR.includes(id) ? .12 : 0);
        if (score > bestScore) { best = {id, sets, cost}; bestScore = score; }
      }
      if (!best) { day.open = false; continue; }
      day.ex.push({id: best.id, sets: best.sets}); day.used += best.cost;
      for (const [m, f] of Object.entries(MM[best.id] || {})) need[m] -= best.sets * f;
      progress = true;
    }
  }
  for (const day of days) {
    day.ex.sort((x, y) => (DATA.ex[y.id].co - DATA.ex[x.id].co));
    day.min = Math.round(day.used + WARMUP);
  }
  for (const day of days) day.ex = day.ex.map(e => { const r = D.train.swaps?.[e.id]; return r && MM[r] && !day.ex.some(x => x.id === r) && avail(r) ? {...e, id: r} : e; });
  return (planCache[key] = days);
}
function weeklyVolume() {
  const v = Object.fromEntries(MUSCLES.map(m => [m[0], 0]));
  for (const day of plan()) for (const e of day.ex) for (const [m, f] of Object.entries(MM[e.id] || {})) v[m] += e.sets * f;
  return v;
}
const SMALL = ['bizeps', 'trizeps', 'waden', 'bauch'];
/* Zielbereich je Muskel: große Gruppen 10 bis 20 Sätze, kleine (bekommen viel indirekt mit) 6 bis 14 */
const target = m => SMALL.includes(m) ? (D.train.level ? [8, 14] : [6, 12]) : (D.train.level ? [12, 20] : [10, 16]);

/* ---------- Eigene Auswahl: ein Training für die angetippten Muskeln ---------- */
const PRESETS = [["Dos + biceps", ['ruecken', 'bizeps']], ["Pectoraux + épaules + triceps", ['brust', 'schulter', 'trizeps']], ["Jambes + fessiers", ['quad', 'ham', 'po', 'waden']], ["Bras", ['bizeps', 'trizeps']], ["Haut du corps", ['brust', 'ruecken', 'schulter', 'bizeps', 'trizeps']], ["Corps entier", ['brust', 'ruecken', 'quad', 'ham', 'schulter']]];
/* Pro Einheit wirken bei einem Muskel etwa 6 bis 10 harte Sätze, darüber bringt dieselbe Einheit kaum mehr */
const sessTarget = m => SMALL.includes(m) ? (D.train.level ? [4, 8] : [3, 6]) : (D.train.level ? [6, 10] : [5, 8]);
const mName = k => MUSCLES.find(m => m[0] === k)[1];
let customCache = {};
function customBase() {
  const pick = MUSCLES.map(m => m[0]).filter(k => D.train.pick.includes(k));
  const key = `${pick}-${D.train.cdur}-${D.train.level}-${eqs().join('')}-${(D.train.noEq || []).join()}`;
  if (customCache[key]) return customCache[key];
  const budget = D.train.cdur - WARMUP, adv = D.train.level === 1, base = D.train.cdur <= 30 ? 2 : 3;
  const need = Object.fromEntries(pick.map(m => [m, sessTarget(m)[1]]));
  const cands = Object.keys(MM).filter(id => avail(id) && Object.entries(MM[id]).some(([m, f]) => f >= 1 && pick.includes(m)));
  const ex = []; let used = 0;
  const pattern = id => JSON.stringify(Object.keys(MM[id]).sort()) + DATA.ex[id].co;
  while (true) {
    let best = null, bestScore = 0;
    const hit = new Set(ex.flatMap(e => Object.entries(MM[e.id]).filter(([, f]) => f >= 1).map(([m]) => m)));
    for (const id of cands) {
      if (ex.some(e => e.id === id)) continue;
      const sets = DATA.ex[id].co && adv && D.train.cdur >= 90 ? 4 : base;
      const cost = sets * setTime(id);
      if (used + cost > budget + 1) continue;
      const gain = Object.entries(MM[id]).reduce((g, [m, f]) => g + (m in need ? Math.min(Math.max(need[m], 0), sets * f) : 0), 0);
      if (gain <= 0) continue;
      /* Zuerst bekommt jeder gewählte Muskel eine eigene Übung, dann wird nach Bedarf aufgefüllt */
      const fresh = Object.entries(MM[id]).filter(([m, f]) => f >= 1 && m in need && !hit.has(m)).length;
      const same = ex.filter(e => pattern(e.id) === pattern(id)).length;
      const score = (gain / cost + (DATA.ex[id].co ? .05 : 0) + (BAR.includes(id) ? .12 : 0) + fresh * (DATA.ex[id].co ? 1.9 : 1.5)) * (same ? .6 : 1);
      if (score > bestScore) { best = {id, sets, cost}; bestScore = score; }
    }
    if (!best) break;
    ex.push({id: best.id, sets: best.sets}); used += best.cost;
    for (const [m, f] of Object.entries(MM[best.id])) if (m in need) need[m] -= best.sets * f;
  }
  const order = id => Math.min(...Object.entries(MM[id]).filter(([, f]) => f >= 1).map(([m]) => MUSCLES.findIndex(x => x[0] === m)));
  ex.sort((x, y) => (DATA.ex[y.id].co - DATA.ex[x.id].co) || (order(x.id) - order(y.id)));
  const vol = Object.fromEntries(pick.map(m => [m, 0]));
  for (const e of ex) for (const [m, f] of Object.entries(MM[e.id])) if (m in vol) vol[m] += e.sets * f;
  const title = pick.length >= 8 ? "Corps entier" : pick.map(mName).join(' + ');
  return (customCache[key] = {title, pick, ex, vol, min: Math.round(used + WARMUP)});
}


/* ---------- Strichfiguren ---------- */
const L = {torso: .26, neck: .035, head: .055, ua: .14, fa: .13, th: .19, sh: .19, foot: .055, shoulder: .085, hipw: .045};
const vec = (a, l) => { const r = a * Math.PI / 180; return [Math.sin(r) * l, -Math.cos(r) * l]; };
const add = (p, v) => [p[0] + v[0], p[1] + v[1]];
const sub = (p, v) => [p[0] - v[0], p[1] - v[1]];
const mix = (a, b, t) => a + (b - a) * t;
function sideSkel(a, b, t) {
  const g = (k, fb) => mix(a[k] ?? a[fb], b[k] ?? b[fb], t);
  const T = g('T'), UA = g('UA'), FA = g('FA'), TH = g('TH'), SH = g('SH');
  const UA2 = g('UA2', 'UA'), FA2 = g('FA2', 'FA'), TH2 = g('TH2', 'TH'), SH2 = g('SH2', 'SH');
  const fd = mix(a.footdir ?? a.SH - 90, b.footdir ?? b.SH - 90, t);
  const fd2 = mix(a.footdir2 ?? a.footdir ?? (a.SH2 ?? a.SH) - 90, b.footdir2 ?? b.footdir ?? (b.SH2 ?? b.SH) - 90, t);
  const P = [mix(a.P[0], b.P[0], t), mix(a.P[1], b.P[1], t)];
  let hip;
  if (a.anchor === 'ankle') { const k = sub(P, vec(SH, L.sh)); hip = sub(k, vec(TH, L.th)); }
  else if (a.anchor === 'hand') { const e = sub(P, vec(FA, L.fa)); const s = sub(e, vec(UA, L.ua)); hip = sub(s, vec(T, L.torso)); }
  else hip = P;
  const p = {hip, SH};
  p.sh = add(hip, vec(T, L.torso)); p.head = add(p.sh, vec(T, L.neck + L.head));
  p.el = add(p.sh, vec(UA, L.ua)); p.hand = add(p.el, vec(FA, L.fa));
  p.el2 = add(p.sh, vec(UA2, L.ua)); p.hand2 = add(p.el2, vec(FA2, L.fa));
  p.kn = add(hip, vec(TH, L.th)); p.ankle = add(p.kn, vec(SH, L.sh)); p.toe = add(p.ankle, vec(fd, L.foot));
  p.kn2 = add(hip, vec(TH2, L.th)); p.ank2 = add(p.kn2, vec(SH2, L.sh)); p.toe2 = add(p.ank2, vec(fd2, L.foot));
  return p;
}
const FIG = '#6166f5', FAR = 'rgba(97,102,245,.4)', ACC = '#ec4c6a', EQ = 'rgba(128,130,150,.38)';
function drawFig(cv, id, t) {
  const f = DATA.figs[id]; if (!f) return;
  const dpr = window.devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
  const S2 = Math.min(w, h), ox = (w - S2) / 2, oy = (h - S2) / 2;
  const X = q => [ox + q[0] * S2, oy + q[1] * S2];
  c.lineCap = 'round'; c.lineJoin = 'round';
  const line = (a, b, lw, col) => { c.strokeStyle = col; c.lineWidth = lw * S2; c.beginPath(); c.moveTo(...X(a)); c.lineTo(...X(b)); c.stroke(); };
  const dot = (p, r, col) => { c.fillStyle = col; c.beginPath(); const q = X(p); c.arc(q[0], q[1], r * S2, 0, 7); c.fill(); };
  const rect = (x, y, rw, rh) => { c.fillStyle = EQ; c.fillRect(ox + x * S2, oy + y * S2, rw * S2, rh * S2); };
  const ground = () => line([.05, .92], [.95, .92], .01, 'rgba(128,130,150,.25)');
  if (f.kind === 'side') {
    const p = sideSkel(f.start, f.end, t);
    for (const pr of f.props || []) {
      if (pr[0] === 'rect') rect(pr[1], pr[2], pr[3], pr[4]);
      if (pr[0] === 'line') line(pr[1], pr[2], pr[3], EQ);
      if (pr[0] === 'cable') line(pr[1], p[pr[2]], .008, 'rgba(128,130,150,.7)');
    }
    if (!f.noGround) ground();
    line(p.hip, p.kn2, .045, FAR); line(p.kn2, p.ank2, .04, FAR); line(p.ank2, p.toe2, .035, FAR);
    line(p.sh, p.el2, .04, FAR); line(p.el2, p.hand2, .035, FAR);
    line(p.hip, p.sh, .06, FIG); dot(p.head, .055, FIG);
    line(p.hip, p.kn, .05, FIG); line(p.kn, p.ankle, .045, FIG); line(p.ankle, p.toe, .038, FIG);
    line(p.sh, p.el, .045, FIG); line(p.el, p.hand, .04, FIG);
    for (const pr of f.props || []) {
      if (pr[0] === 'weight') dot(p[pr[1]], pr[2], ACC);
      if (pr[0] === 'pad') dot(p[pr[1]], .03, ACC);
      if (pr[0] === 'plate') { const d = vec(pr[2] ?? p.SH - 90, .08); line(sub(p.ankle, d), add(p.ankle, d), .03, ACC); }
    }
  } else {
    const a = f.start, b = f.end, g = k => mix(a[k] ?? 0, b[k] ?? 0, t);
    const hipY = g('hipY'), arm = g('arm') * Math.PI / 180, depth = mix(a.depth ?? 1, b.depth ?? 1, t);
    const el = (g('arm') + g('elbow')) * Math.PI / 180, leg = g('leg') * Math.PI / 180, shin = g('shin') * Math.PI / 180;
    const thl = L.th * mix(a.thighScale ?? 1, b.thighScale ?? 1, t);
    const neckY = hipY - L.torso, hands = [], limbs = [];
    for (const s of [1, -1]) {
      const sh = [.5 + s * L.shoulder, neckY + .01];
      const e = [sh[0] + s * Math.sin(arm) * L.ua * depth, sh[1] + Math.cos(arm) * L.ua];
      const hd = [e[0] + s * Math.sin(el) * L.fa * depth, e[1] + Math.cos(el) * L.fa];
      const hp = [.5 + s * L.hipw, hipY];
      const kn = [hp[0] + s * Math.sin(leg) * thl, hp[1] + Math.cos(leg) * thl];
      const an = [kn[0] + s * Math.sin(shin) * L.sh, kn[1] + Math.cos(shin) * L.sh];
      hands.push(hd); limbs.push([sh, e, .045], [e, hd, .04], [hp, kn, .05], [kn, an, .045]);
    }
    for (const pr of f.props || []) {
      if (pr[0] === 'rect') rect(pr[1], pr[2], pr[3], pr[4]);
      if (pr[0] === 'cable') { line(pr[1], hands[0], .008, 'rgba(128,130,150,.7)'); line([1 - pr[1][0], pr[1][1]], hands[1], .008, 'rgba(128,130,150,.7)'); }
    }
    ground();
    line([.5 - L.shoulder, neckY + .01], [.5 + L.shoulder, neckY + .01], .05, FIG);
    line([.5 - L.hipw, hipY], [.5 + L.hipw, hipY], .05, FIG);
    line([.5, hipY], [.5, neckY], .07, FIG); dot([.5, neckY - L.neck - L.head], L.head, FIG);
    for (const l of limbs) line(l[0], l[1], l[2], FIG);
    if ((f.flags || []).includes('weight')) hands.forEach(hd => dot(hd, .025, ACC));
  }
}
const phase = (time, period = 2.8) => {
  const ph = (time / 1000 % period) / period;
  const tri = ph < .5 ? ph * 2 : (1 - ph) * 2;
  const s = Math.min(Math.max(tri * 1.3 - .15, 0), 1);
  return s * s * (3 - 2 * s);
};
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function figLoop(time) {
  const t = reduce ? 1 : phase(time);
  document.querySelectorAll('canvas[data-fig]').forEach(cv => drawFig(cv, cv.dataset.fig, t));
  requestAnimationFrame(figLoop);
}
const figCanvas = (id, size) => `<canvas class="fig" data-fig="${esc(id)}" style="width:${size}px;height:${size}px" aria-label="Une figure animée montre l'exercice"></canvas>`;


/* ---------- Bausteine ---------- */
const tile = (icon, col) => `<span class="ico" style="background:${col}">${ic(icon)}</span>`;
const head = (title, icon, col, right = '') => `<div class="head">${tile(icon, col)}<h3>${title}</h3><span style="margin-left:auto">${right}</span></div>`;
const bar = (v, col) => `<div class="bar" style="--c:${col}"><i style="width:${Math.min(Math.max(v, 0), 1) * 100}%"></i></div>`;
const chip = (txt, icon, col) => `<span class="chip" style="--c:${col}">${icon ? ic(icon) : ''}${esc(txt)}</span>`;
function ring(v, col, size, stroke, inner) {
  const r = (size - stroke) / 2, cf = 2 * Math.PI * r, p = Math.min(Math.max(v, 0), 1);
  return `<div class="ring" style="width:${size}px;height:${size}px"><svg viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="color-mix(in srgb,${col} 18%,transparent)" stroke-width="${stroke}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${col}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${cf * p} ${cf}"/></svg><div style="text-align:center">${inner}</div></div>`;
}
function lineChart(points, col, opts = {}) {
  const W = 320, H = opts.h || 120;
  if (points.length < 2) return '';
  const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs);
  let y0 = Math.min(...ys), y1 = Math.max(...ys);
  if (opts.zero) y0 = 0;
  const pad = (y1 - y0) * .12 || 1; y0 -= opts.zero ? 0 : pad; y1 += pad;
  const X = x => (x - x0) / (x1 - x0 || 1) * W, Y = y => H - (y - y0) / (y1 - y0) * H;
  const seg = pts => pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join('');
  const past = points.filter(p => !p[2]), fut = points.filter(p => p[2]);
  const area = seg(past) + `L${X(past[past.length - 1][0]).toFixed(1)},${H}L${X(past[0][0]).toFixed(1)},${H}Z`;
  const nowX = opts.now ? X(opts.now) : null;
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="width:100%;height:${H}px;display:block">
    <defs><linearGradient id="g${col.slice(1)}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".35"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>
    <path d="${area}" fill="url(#g${col.slice(1)})"/>
    <path d="${seg(past)}" fill="none" stroke="${col}" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
    ${fut.length ? `<path d="${seg([past[past.length - 1], ...fut])}" fill="none" stroke="${col}" stroke-width="3" stroke-dasharray="6 6" vector-effect="non-scaling-stroke"/>` : ''}
    ${nowX !== null ? `<line x1="${nowX}" x2="${nowX}" y1="0" y2="${H}" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"/>` : ''}
    ${opts.dots ? past.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3.5" fill="${col}" vector-effect="non-scaling-stroke"/>`).join('') : ''}
  </svg>`;
}

/* App-Logo OpenReta: Vial mit blubbernder Flüssigkeit */
let logoN = 0;
const logoSVG = (size = 48, bgOn = true) => { const n = ++logoN, G = 'M42 30 V37 C42 41 30 41 30 48 V80 C30 86 34 88 38 88 H62 C66 88 70 86 70 80 V48 C70 41 58 41 58 37 V30 Z';
  const bub = (x, r, dur, delay) => `<circle cx="${x}" cy="84" r="${r}" fill="#fff" opacity="0"><animate attributeName="cy" values="84;58" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.9;.8;0" keyTimes="0;.15;.8;1" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/></circle>`;
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" style="flex:none;display:block" role="img" aria-label="OpenReta">
  <defs><linearGradient id="lgbg${n}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4338ca"/><stop offset="1" stop-color="#a855f7"/></linearGradient><radialGradient id="lgsh${n}" cx=".3" cy=".22" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".24"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <linearGradient id="lgliq${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5eead4"/><stop offset="1" stop-color="#14b8a6"/></linearGradient><clipPath id="lgcl${n}"><path d="${G}"/></clipPath></defs>
  ${bgOn ? `<rect width="100" height="100" rx="22" fill="url(#lgbg${n})"/><rect width="100" height="100" rx="22" fill="url(#lgsh${n})"/>` : ''}
  <ellipse cx="50" cy="90" rx="22" ry="5" fill="#000" opacity=".18"/>
  <path d="${G}" fill="#fff" fill-opacity=".2"/>
  <g clip-path="url(#lgcl${n})"><path d="M0 58 C13 53 23 63 35 57 C47 51 57 61 69 56 C81 51 91 60 103 56 V100 H0 Z" fill="url(#lgliq${n})"><animateTransform attributeName="transform" type="translate" values="0 0;-34 0;0 0" dur="4s" repeatCount="indefinite"/></path>
  ${bub(42, 3.4, 2.4, 0)}${bub(55, 2.4, 2.9, .8)}${bub(48, 1.8, 2.2, 1.5)}${bub(61, 2.1, 2.6, 2.1)}</g>
  <path d="M35 50 V76" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>
  <path d="${G}" fill="none" stroke="#fff" stroke-opacity=".95" stroke-width="3.2"/>
  <rect x="37" y="23" width="26" height="8" rx="1.5" fill="#dcdeea"/><rect x="34" y="11" width="32" height="13" rx="4" fill="#fbbf24"/><rect x="37" y="13.5" width="12" height="3.5" rx="1.7" fill="#fff" opacity=".55"/>
</svg>`; };
function vialSVG(frac, size, cmp) {
  frac = Math.min(Math.max(frac || 0, 0), 1);
  const low = frac < .2, top = 72, bottom = 196, y = bottom - (bottom - top) * frac;
  const uid2 = size + '_' + Math.round(frac * 1000) + (cmp || '');
  const bubbles = frac > .06 ? [[34, 0, 3.2, 2.4], [52, .9, 2.4, 2.9], [64, 1.7, 3.6, 2.2], [44, 2.4, 2, 3.1], [58, 3.1, 2.8, 2.6]].map(([x, delay, r, dur]) => `<circle class="bub" cx="${x}" cy="190" r="${r}" fill="#fff" style="--h:${-(190 - y - 7)}px;--dx:${x % 2 ? 3 : -3}px;animation-delay:${delay}s;animation-duration:${dur}s"/>`).join('') : '';
  return `<svg class="vial" viewBox="0 0 100 200" style="width:${size}px;height:${size * 2}px;flex:none" role="img" aria-label="Vial zu ${Math.round(frac * 100)} Prozent gefüllt">
    <defs><clipPath id="glass${uid2}"><path d="M37 30 V42 Q16 42 16 58 V182 Q16 196 30 196 H70 Q84 196 84 182 V58 Q84 42 63 42 V30 Z"/></clipPath>
    <linearGradient id="liq${uid2}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${low ? '#f8a35f' : liqG(cmp)[0]}"/><stop offset="1" stop-color="${low ? '#f8832f' : liqG(cmp)[1]}"/></linearGradient>
    <linearGradient id="cap${uid2}" x1="0" x2="1"><stop offset="0" stop-color="#6166f5"/><stop offset="1" stop-color="#9d5cf0"/></linearGradient>
    <linearGradient id="crimp${uid2}" x1="0" x2="1"><stop offset="0" stop-color="#9a9aa6"/><stop offset=".5" stop-color="#e8e8ee"/><stop offset="1" stop-color="#9a9aa6"/></linearGradient></defs>
    <g class="vcap"><rect x="19" y="2" width="62" height="16" rx="6" fill="url(#cap${uid2})"/>
    <rect x="23" y="17" width="54" height="13" fill="url(#crimp${uid2})"/></g>
    <path d="M37 30 V42 Q16 42 16 58 V182 Q16 196 30 196 H70 Q84 196 84 182 V58 Q84 42 63 42 V30 Z" fill="currentColor" fill-opacity=".06"/>
    <g clip-path="url(#glass${uid2})">
      ${frac > 0 ? `<path class="wave back" d="M-100 ${y + 1} Q-75 ${y + 5} -50 ${y + 1} T0 ${y + 1} T50 ${y + 1} T100 ${y + 1} T150 ${y + 1} T200 ${y + 1} V200 H-100 Z" fill="url(#liq${uid2})" opacity=".45"/>
      <path class="wave" d="M-100 ${y} Q-75 ${y - 4} -50 ${y} T0 ${y} T50 ${y} T100 ${y} T150 ${y} T200 ${y} V200 H-100 Z" fill="url(#liq${uid2})"/>` : ''}
      <g class="bubs" opacity=".55">${bubbles}</g>
    </g>
    ${[.25, .5, .75, 1].map(m => { const yy = bottom - (bottom - top) * m; return `<line x1="${m === .5 || m === 1 ? 64 : 70}" x2="80" y1="${yy}" y2="${yy}" stroke="currentColor" stroke-opacity=".35" stroke-width="1.5"/>`; }).join('')}
    <rect x="23" y="64" width="6" height="84" rx="3" fill="#fff" fill-opacity=".45"/>
    <path d="M37 30 V42 Q16 42 16 58 V182 Q16 196 30 196 H70 Q84 196 84 182 V58 Q84 42 63 42 V30 Z" fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="2.5"/>
  </svg>`;
}

/* Pen (z. B. 80 Einheiten): Kartusche mit Flüssigkeit und aufsteigenden Blasen, der Stopfen wandert mit dem Verbrauch nach oben */
function penSVG(frac, size, cmp) {
  frac = Math.min(Math.max(frac || 0, 0), 1);
  const low = frac < .2, top = 26, bottom = 118, y = top + (bottom - top) * frac;
  const uid2 = 'p' + size + '_' + Math.round(frac * 1000) + (cmp || '');
  const bubbles = frac > .08 ? [[44, 0, 2.6, 2.4], [52, .8, 2, 2.9], [58, 1.6, 2.8, 2.2], [48, 2.3, 1.8, 3.1], [55, 3, 2.3, 2.6]].map(([x, delay, r, dur]) => `<circle class="bub" cx="${x}" cy="${y - 4}" r="${r}" fill="#fff" style="--h:${-(y - top - 8)}px;--dx:${x % 2 ? 2 : -2}px;animation-delay:${delay}s;animation-duration:${dur}s"/>`).join('') : '';
  return `<svg class="vial pen" viewBox="0 0 100 200" style="width:${size}px;height:${size * 2}px;flex:none" role="img" aria-label="Pen zu ${Math.round(frac * 100)} Prozent gefüllt">
    <defs><clipPath id="cart${uid2}"><rect x="37" y="${top}" width="26" height="${bottom - top}" rx="5"/></clipPath>
    <linearGradient id="liq${uid2}" x1="0" x2="1"><stop offset="0" stop-color="${low ? '#f8a35f' : liqG(cmp)[0]}"/><stop offset="1" stop-color="${low ? '#f8832f' : liqG(cmp)[1]}"/></linearGradient>
    <linearGradient id="body${uid2}" x1="0" x2="1"><stop offset="0" stop-color="#4f54e0"/><stop offset=".45" stop-color="#7b7ff8"/><stop offset="1" stop-color="#4b3fb8"/></linearGradient>
    <linearGradient id="knob${uid2}" x1="0" x2="1"><stop offset="0" stop-color="#8a8a96"/><stop offset=".5" stop-color="#e6e6ee"/><stop offset="1" stop-color="#8a8a96"/></linearGradient></defs>
    <rect x="45" y="2" width="10" height="10" rx="2" fill="url(#knob${uid2})"/>
    <path d="M38 12 H62 L66 20 H34 Z" fill="url(#body${uid2})"/>
    <rect x="31" y="20" width="38" height="104" rx="9" fill="currentColor" fill-opacity=".07" stroke="currentColor" stroke-opacity=".3" stroke-width="2.5"/>
    <g clip-path="url(#cart${uid2})">
      ${frac > 0 ? `<rect x="37" y="${top}" width="26" height="${y - top}" fill="url(#liq${uid2})"/><rect class="shine" x="40" y="${top}" width="4" height="${Math.max(y - top - 4, 0)}" rx="2" fill="#fff" fill-opacity=".45"/>` : ''}
      <g opacity=".6">${bubbles}</g>
      <rect x="37" y="${y}" width="26" height="10" rx="2" fill="#3a3d58"/><rect x="37" y="${y + 3}" width="26" height="2" fill="#5b5f80"/>
      <rect x="47" y="${y + 10}" width="6" height="${bottom - y}" fill="currentColor" fill-opacity=".25"/>
    </g>
    ${[0, .25, .5, .75, 1].map(m => { const yy = bottom - (bottom - top) * m; return `<line x1="${m === .5 || m === 1 || m === 0 ? 63 : 66}" x2="69" y1="${yy}" y2="${yy}" stroke="currentColor" stroke-opacity=".4" stroke-width="1.5"/>`; }).join('')}
    <rect x="29" y="124" width="42" height="50" rx="8" fill="url(#body${uid2})"/>
    <rect x="38" y="134" width="24" height="16" rx="4" fill="#fff" fill-opacity=".92"/>
    <text x="50" y="146" text-anchor="middle" font-size="11" font-weight="900" fill="#3a3d58" font-family="Nunito,system-ui">${Math.round(frac * 100)}%</text>
    <rect x="33" y="160" width="34" height="4" rx="2" fill="#fff" fill-opacity=".25"/>
    <g class="${size >= 40 ? 'penknob' : ''}">
      <rect x="31" y="174" width="38" height="22" rx="6" fill="url(#knob${uid2})"/>
      <clipPath id="kc${uid2}"><rect x="33" y="176" width="34" height="18" rx="4"/></clipPath>
      <g clip-path="url(#kc${uid2})"><g class="penridge">${[19, 25, 31, 37, 43, 49, 55, 61, 67, 73, 79].map(x => `<rect x="${x}" y="177" width="2.5" height="16" rx="1" fill="#000" fill-opacity=".18"/>`).join('')}</g></g>
      ${size >= 40 ? `<g class="pclick" stroke="var(--vio)" stroke-width="2.2" stroke-linecap="round"><path d="M24 179 l-5 -3 M23 185 h-6 M24 191 l-5 3"/><path d="M76 179 l5 -3 M77 185 h6 M76 191 l5 3"/></g>` : ''}
    </g>
  </svg>`;
}
const isPen = v => v && v.type === 'pen';
const liqG = cmp => (CMPS[cmp] || CMPS.reta).g;
const contSVG = (v, frac, size) => isPen(v) ? penSVG(frac, size, cmpOf(v)) : vialSVG(frac, size, cmpOf(v));
const contName = v => multiCmp() ? `${CMPS[cmpOf(v)].s}-${isPen(v) ? "Stylo" : "Flacon"}` : isPen(v) ? "Stylo" : "Flacon";
const cmpDot = k => `<span style="width:9px;height:9px;border-radius:50%;background:${CMPS[k].c};display:inline-block;flex:none"></span>`;
const cmpLegend = (ks = usedCmps()) => ks.length > 1 ? `<div class="row small" style="gap:12px;flex-wrap:wrap;margin-top:6px">${ks.map(k => `<span class="row" style="gap:5px">${cmpDot(k)}<b>${CMPS[k].n}</b></span>`).join('')}</div>` : '';
/* Mehrere Linien mit gemeinsamer Skala, z. B. ein Wirkstoff pro Linie */
function multiChart(series, opts = {}) {
  const W = 320, H = opts.h || 120, all = series.flatMap(s => s.pts);
  if (all.length < 2) return '';
  const x0 = Math.min(...all.map(p => p[0])), x1 = Math.max(...all.map(p => p[0])), y1 = Math.max(...all.map(p => p[1])) * 1.12 || 1;
  const X = x => (x - x0) / (x1 - x0 || 1) * W, Y = y => H - y / y1 * H;
  const seg = pts => pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join('');
  const nowX = opts.now ? X(opts.now) : null;
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="width:100%;height:${H}px;display:block">${series.map(s => { const past = s.pts.filter(p => !p[2]), fut = s.pts.filter(p => p[2]); return `<path d="${seg(past)}L${X(past[past.length - 1][0]).toFixed(1)},${H}L${X(past[0][0]).toFixed(1)},${H}Z" fill="${s.col}" fill-opacity=".1"/><path d="${seg(past)}" fill="none" stroke="${s.col}" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>${fut.length ? `<path d="${seg([past[past.length - 1], ...fut])}" fill="none" stroke="${s.col}" stroke-width="3" stroke-dasharray="6 6" vector-effect="non-scaling-stroke"/>` : ''}`; }).join('')}
    ${nowX !== null ? `<line x1="${nowX}" x2="${nowX}" y1="0" y2="${H}" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"/>` : ''}</svg>`;
}
const contSize = v => isPen(v) ? `${fmt(v.total)} mg, ${fmt(Math.round(v.water * 100), 0)} E` : `${fmt(v.total)} mg dans ${fmt(v.water)} ml`;

function customView(opt, lean) {
  const c = D.train.pick.length ? customPlan() : null;
  const pickCard = `<section class="card">
    ${head("Tu entraînes quoi aujourd'hui ?", 'target', 'var(--vio)')}
    <div class="chips" style="margin-bottom:12px">${PRESETS.map((p, i) => `<button class="chip preset" style="--c:var(--ind)" data-preset="${i}">${p[0]}</button>`).join('')}</div>
    <div class="mgrid">${MUSCLES.map(([k, n]) => { const on = D.train.pick.includes(k); return `<button class="mtile" aria-pressed="${on}" data-pick="${k}">${muscleFig([k], 48)}<span style="flex:1">${n}</span>${on ? ic('circle-check') : ''}</button>`; }).join('')}</div>
    <div style="margin-top:14px">${opt('cdur', [[30, '30 min'], [45, '45 min'], [60, '60 min'], [90, '90 min']], "Temps")}
    ${opt('level', [[0, "Débutant"], [1, "Avancé"]], "Expérience")}
    ${eqPick()}</div>
    ${trainTools()}
    <p class="small mute" style="margin:0">${lean}</p>
  </section>`;
  if (!c) return pickCard + `<section class="card" style="text-align:center"><p class="mute" style="margin:6px 0">Touche au moins un groupe musculaire et je te compose ta séance.</p></section>`;
  const sets = c.ex.reduce((n, e) => n + e.sets, 0);
  const low = c.pick.filter(m => c.vol[m] < sessTarget(m)[0]);
  const spare = D.train.cdur - c.min;
  const box = (txt, icon, col) => `<div class="small note" style="display:flex;gap:8px;align-items:flex-start;padding:10px 12px;border-radius:12px;background:color-mix(in srgb,${col} 12%,transparent);color:${col};font-weight:800">${ic(icon)}<span>${txt}</span></div>`;
  const COMPL = {ruecken: ['schulter', 'bauch'], bizeps: ['trizeps', 'schulter'], brust: ['trizeps', 'schulter'], schulter: ['trizeps', 'brust'], trizeps: ['bizeps', 'schulter'], quad: ['ham', 'po', 'waden'], ham: ['po', 'quad', 'waden'], po: ['ham', 'quad'], waden: ['bauch', 'quad'], bauch: ['waden', 'ruecken']};
  const sugg = [...new Set(c.pick.flatMap(m => COMPL[m]))].filter(m => !c.pick.includes(m)).slice(0, 2);
  const note = low.length
    ? box(`Pas assez de temps pour ${low.map(mName).join(', ')}. Choisis plus de temps ou moins de groupes musculaires.`, 'info', 'var(--ora)')
    : spare >= 10
      ? box(`Terminé en environ ${c.min} min. Plus de séries n'apporteraient presque pas de croissance en plus à ces muscles aujourd'hui. Pour utiliser le temps, ajoute un groupe :`, 'info', 'var(--ind)') + (sugg.length ? `<div class="chips" style="margin-top:8px">${sugg.map(m => `<button class="chip preset" style="--c:var(--vio)" data-pick="${m}">${ic('plus')}${mName(m)}</button>`).join('')}</div>` : '')
      : box("Tous les muscles choisis sont dans la zone cible", 'check', 'var(--teal)');
  return pickCard + `<section class="card">
    ${head("Ta séance", 'dumbbell', 'var(--vio)')}
    <div style="font-size:24px;font-weight:900;line-height:1.15">${esc(c.title)}</div>
    <div class="mute" style="margin-bottom:10px">Prise de muscle, environ ${c.min} min</div>
    <div class="chips" style="margin-bottom:6px">${chip(`${c.ex.length} exercices`, 'list', 'var(--vio)')}${chip(`${sets} séries`, 'layers', 'var(--teal)')}${chip(WARMUP + " min d'échauffement", 'flame', 'var(--ora)')}</div>
    <div class="list">${c.ex.map(e => exRow(e.id, e.sets)).join('')}</div>
    <div style="margin-top:12px"><button class="btn" style="--c:var(--vio)" id="startC" ${c.ex.length ? '' : 'disabled'}>${ic('play')}Commencer la séance</button></div>
  </section>
  <section class="card">
    ${head("Séries par muscle aujourd'hui", 'chart-column', 'var(--ind)')}
    ${c.pick.map(k => { const [lo, hi] = sessTarget(k), v = c.vol[k], ok = v >= lo, col = ok ? 'var(--teal)' : 'var(--ora)'; return `<div style="margin:9px 0"><div class="row between small"><b class="row" style="gap:6px">${muscleFig([k], 30)}${mName(k)}</b><span><span class="mute">Objectif ${lo} à ${hi}</span> <b class="num" style="color:${col}">${fmt(v)}</b></span></div><div class="bar" style="--c:${col};position:relative"><span style="position:absolute;left:${lo / 12 * 100}%;width:${(hi - lo) / 12 * 100}%;top:0;bottom:0;background:color-mix(in srgb,var(--teal) 22%,transparent)"></span><i style="width:${Math.min(v / 12, 1) * 100}%"></i></div></div>`; }).join('')}
    <div style="margin-top:10px">${note}</div>
    <p class="small mute" style="margin:8px 0 0">Les muscles sollicités en plus comptent pour moitié, p. ex. les biceps au tirage vertical.</p>
  </section>
  <section class="card">
    ${head("Pour que ça pousse", 'sprout', 'var(--teal)')}
    ${[["Par séance", `${sessTarget('brust')[0]} à ${sessTarget('brust')[1]} séries difficiles pour les grands muscles, ${sessTarget('bizeps')[0]} à ${sessTarget('bizeps')[1]} pour les bras, les mollets et les abdos. Plus dans une même séance n'apporte presque rien.`], ["Par semaine", "Entraîne chaque muscle 2× avec 48 à 72 heures de repos entre les deux. Par exemple lun dos + biceps, mar jambes + fessiers, jeu pectoraux + épaules + triceps, puis on recommence."], ["Répétitions", `${D.train.level ? "6 à 10" : "8 à 12"} pour les gros exercices, 10 à 15 pour les petits, les 1 à 2 dernières dures mais propres.`], ["Progression", "Si tu atteins le chiffre du haut à toutes les séries, la prochaine fois il y aura plus de poids."]].map(x => `<div style="margin:10px 0"><b>${x[0]}</b><div class="small mute">${x[1]}</div></div>`).join('')}
  </section>`;
}

function confetti() {
  if (reduce) return;
  const cv = $('#confetti'), dpr = devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const cols = ['#6166f5', '#16a896', '#f8832f', '#ec4c6a', '#f6ad1f', '#3d9cf0', '#9d5cf0'];
  const ps = Array.from({length: 110}, () => ({x: Math.random() * W, v: .35 + Math.random() * .4, wob: 2 + Math.random() * 3, ph: Math.random() * 6, sp: 2 + Math.random() * 5, dl: Math.random() * .6, c: cols[Math.floor(Math.random() * cols.length)], wd: Math.random() < .5}));
  const t0 = performance.now();
  const step = now => {
    const el = (now - t0) / 1000; c.clearRect(0, 0, W, H);
    if (el > 4.2) return;
    const fade = Math.min(1, 4 - el);
    for (const p of ps) { const t = el - p.dl; if (t < 0) continue; const y = -20 + t * p.v * H; if (y > H + 20) continue; c.save(); c.globalAlpha = Math.max(fade, 0); c.translate(p.x + Math.sin(t * p.wob + p.ph) * 18, y); c.rotate(t * p.sp); c.fillStyle = p.c; p.wd ? c.fillRect(-5, -2.5, 10, 5) : c.fillRect(-3, -3, 6, 6); c.restore(); }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}



/* ---------- Muskel-Figuren ---------- */
const BACK = ['ruecken', 'trizeps', 'po', 'ham', 'waden'];
const primaryOf = id => Object.entries(MM[id] || {}).filter(([, f]) => f >= 1).map(([m]) => m);
const secondaryOf = id => Object.entries(MM[id] || {}).filter(([, f]) => f < 1).map(([m]) => m);
const MUSCLE_SHAPES = {
  brust: '<path d="M12.2 16.2Q16 14.8 19.6 16v5.6q-4 1.6-7.4-.6Z"/><path d="M27.8 16.2Q24 14.8 20.4 16v5.6q4 1.6 7.4-.6Z"/>',
  schulter: '<ellipse cx="10.6" cy="16.6" rx="2.8" ry="3"/><ellipse cx="29.4" cy="16.6" rx="2.8" ry="3"/>',
  bizeps: '<path d="M6.7 20.2q1.6-1.4 3.2 0l-.3 7.4q-1.5 1-2.9 0Z"/><path d="M33.3 20.2q-1.6-1.4-3.2 0l.3 7.4q1.5 1 2.9 0Z"/>',
  trizeps: '<path d="M6.7 20.2q1.6-1.4 3.2 0l-.3 7.4q-1.5 1-2.9 0Z"/><path d="M33.3 20.2q-1.6-1.4-3.2 0l.3 7.4q1.5 1 2.9 0Z"/>',
  bauch: '<rect x="16.4" y="23" width="7.2" height="11.6" rx="2.2"/><path d="M20 23.4v10.8M16.8 26.8h6.4M16.8 30.6h6.4" stroke="var(--card)" stroke-width=".7" opacity=".7"/>',
  quad: '<path d="M13.8 37.4h5.6l-.5 11.4h-4.3Z"/><path d="M26.2 37.4h-5.6l.5 11.4h4.3Z"/>',
  ham: '<path d="M13.8 40h5.6l-.5 9h-4.3Z"/><path d="M26.2 40h-5.6l.5 9h4.3Z"/>',
  po: '<ellipse cx="16.6" cy="36.6" rx="3.5" ry="3"/><ellipse cx="23.4" cy="36.6" rx="3.5" ry="3"/>',
  ruecken: '<path d="M12.4 16.4Q20 13.8 27.6 16.4l-1 12.4Q20 32 13.4 28.8Z"/>',
  waden: '<path d="M14.8 51.2h3.8l-.5 7.6h-2.8Z"/><path d="M25.2 51.2h-3.8l.5 7.6h2.8Z"/>'
};
const BODY = '<circle cx="20" cy="7" r="4.8"/><rect x="18" y="11" width="4" height="3.4" rx="1"/><path d="M11 14.2Q20 12 29 14.2L30.2 22Q28.3 30 27.3 36.2H12.7Q11.7 30 9.8 22Z"/><path d="M10.2 15.2Q6.4 15.8 6.2 21.6L5.8 30.2q1.6 1 3.2 0L10.6 22Z"/><path d="M29.8 15.2Q33.6 15.8 33.8 21.6l.4 8.6q-1.6 1-3.2 0L29.4 22Z"/><path d="M5.8 30.6 5 40.2q1.4 1 2.8 0L9 30.6Z"/><path d="M34.2 30.6l.8 9.6q-1.4 1-2.8 0L31 30.6Z"/><path d="M12.8 35.6h7l-.6 14.4h-5.2Z"/><path d="M27.2 35.6h-7l.6 14.4h5.2Z"/><path d="M14 50h5l-.6 12.6h-3.6Z"/><path d="M26 50h-5l.6 12.6h3.6Z"/>';
function muscleFig(keys, size = 34, col = 'var(--pro)') {
  keys = keys.filter(k => MUSCLE_SHAPES[k]);
  const front = keys.filter(k => !BACK.includes(k)), back = keys.filter(k => BACK.includes(k));
  const one = (ks, isBack) => `<svg class="mfig" viewBox="0 0 40 64" style="height:${size}px;width:${size * 40 / 64}px" aria-hidden="true"><g fill="var(--body)">${BODY}</g>${isBack ? '<path d="M20 15v19" stroke="var(--card)" stroke-width=".9" fill="none" opacity=".8"/>' : ''}<g class="mhi" fill="${col}">${ks.map(k => MUSCLE_SHAPES[k]).join('')}</g></svg>`;
  const parts = [];
  if (front.length || !back.length) parts.push(one(front, false));
  if (back.length) parts.push(one(back, true));
  return `<span class="mfigs" title="${esc(keys.map(k => MUSCLES.find(m => m[0] === k)?.[1] || k).join(', '))}">${parts.join('')}</span>`;
}

/* ---------- Ansichten ---------- */
const emptyCard = (icon, col, title, text, btnId, btnLabel) => `<section class="card empty"><span class="ico" style="background:${col};margin:0 auto 10px;width:52px;height:52px;border-radius:16px">${ic(icon)}</span><b style="font-size:18px">${title}</b><p>${text}</p>${btnId ? `<button class="btn" style="--c:${col}" id="${btnId}">${ic('plus')}${btnLabel}</button>` : ''}</section>`;
function levelCurve(pastDays, futDays, k) {
  const now = Date.now(), pts = [];
  for (let t = now - pastDays * DAY; t < now; t += DAY / 4) pts.push([t, level(t, k)]);
  pts.push([now, level(now, k)]);
  for (let t = now + DAY / 4; t <= now + futDays * DAY; t += DAY / 4) pts.push([t, level(t, k), true]);
  return pts;
}
/* mg-Schild an jeder Injektion in der Wirkstoffkurve, farbig nach Dosis (wie in der Gewichtskurve) */
function injTags(svg, pts, k, h) {
  if (h < 100 || !pts.length) return svg;
  const x0 = pts[0][0], x1 = pts[pts.length - 1][0], ys = pts.map(p => p[1]); let y0 = Math.min(...ys), y1 = Math.max(...ys); const pad = (y1 - y0) * .12 || 1; y0 -= pad; y1 += pad;
  const all = D.inj.filter(i => cmpOf(i) === k && i.mg > 0), lv = [...new Set(all.map(i => i.mg))].sort((a, b) => a - b);
  const inj = all.filter(i => i.d >= x0 && i.d <= x1).sort((a, b) => a.d - b.d); if (!inj.length) return svg;
  let lastX = -99; const tags = [];
  for (const i of inj) { const x = (i.d - x0) / (x1 - x0) * 100; if (x - lastX < 13) continue; lastX = x; const yv = level(i.d + DAY / 2, k), y = (1 - (yv - y0) / (y1 - y0)) * 100; tags.push(`<span class="dosetag" style="left:${Math.min(Math.max(x, 8), 92)}%;top:calc(${Math.max(y, 0)}% - 26px);background:${DOSE_COLS[lv.indexOf(i.mg) % DOSE_COLS.length]}">${fmt(i.mg, 2)} mg</span>`); }
  return `<div style="position:relative;margin-top:26px">${svg}${tags.join('')}</div>`;
}
/* Wirkstoffkurve: ein Wirkstoff als Fläche, mehrere als farbige Linien mit Legende */
function levelChart(past, fut, h) {
  const ks = curveCmps(), now = Date.now();
  if (!ks.length && usedCmps().length) return `<p class="small mute" style="margin:6px 0">${fmtN("Il n'y a pas de demi-vie fiable pour {n}, donc pas de courbe. Les injections, le flacon et les unités sont quand même suivis.", usedCmps().map(k => CMPS[k].s).join(', '))}</p>`;
  if (ks.length <= 1) { const pts = levelCurve(past, fut, ks[0]); return injTags(lineChart(pts, cmpCol(ks[0] || 'reta'), {h, now}), pts, ks[0] || 'reta', h); }
  return multiChart(ks.map(k => ({pts: levelCurve(past, fut, k), col: CMPS[k].c})), {h, now});
}
const levelBig = (size = 'big') => { const ks = curveCmps(), now = Date.now(); if (!ks.length && usedCmps().length) return `<div class="${size}">–</div>`; return ks.length <= 1 ? `<div class="${size}">${fmt(level(now), 2)}<small>mg</small></div>` : `<div class="cmplv">${ks.map(k => `<div style="color:${CMPS[k].c}"><b>${fmt(level(now, k), 2)}</b><small>mg ${CMPS[k].s}</small></div>`).join('')}</div>`; };
const todayFoods = (off = 0) => { const s = dayStart(Date.now()) + off * DAY; return D.foods.filter(f => f.d >= s && f.d < s + DAY); };

function home() {
  const g = macroGoals(), foods = todayFoods(), now = Date.now();
  const p = sum(foods, 'p'), kc = sum(foods, 'kcal'), cb = sum(foods, 'c'), ft = sum(foods, 'f');
  const meals = new Set(foods.map(f => f.meal)).size;
  const moved = D.workouts.some(w => dayKey(w.d) === dayKey(now));
  const weighed = D.weights.some(w => w.d >= weekStart(now));
  const goals = [
    {t: "Noter les repas", d: `${Math.min(meals, 3)} sur 3`, i: 'utensils', c: 'var(--ora)', v: meals / 3},
    {t: "Objectif de protéines", d: `${fmt(p, 0)} sur ${g.p} g`, i: 'zap', c: 'var(--pro)', v: g.p ? p / g.p : 0},
    {t: "Activité", d: moved ? "Fait" : "Séance ou course", i: 'footprints', c: 'var(--vio)', v: moved ? 1 : 0},
    {t: "Pesée cette semaine", d: weighed ? "Fait" : "Encore à faire", i: 'scale', c: 'var(--teal)', v: weighed ? 1 : 0},
    ...(D.settings.checkin === false ? [] : [{t: "Check-in", d: checkOf() ? "Fait" : "Encore à faire", i: 'heart-handshake', c: 'var(--pro)', v: checkOf() ? 1 : 0}])
  ];
  const done = goals.filter(x => x.v >= 1).length;
  const hour = new Date().getHours();
  const greet = hour < 5 ? "Bonne nuit" : hour < 11 ? "Bonjour" : hour < 17 ? "Bonjour" : hour < 22 ? "Bonsoir" : "Bonne nuit";
  const st = streak(), bs = badges(), w = lastW(), f = firstW(), li = lastInj(), v = activeVial();
  const wk = weekStart(now), kraft = D.workouts.filter(x => x.kind === 'kraft' && x.d >= wk).length, lauf = D.workouts.filter(x => x.kind === 'lauf' && x.d >= wk).length;
  const injCard = li ? `<section class="card" data-tab="inj" role="button" tabindex="0">
    ${head("Injection", 'syringe', 'var(--ind)')}
    <div class="row between" style="align-items:flex-end">
      <div><div class="small mute">Prochaine</div><div style="font-size:26px;font-weight:900;line-height:1.1">${dueBig()}</div><div class="small mute">${dueSub()}</div></div>
      <div style="text-align:right"><div class="small mute">Dans le corps, estimation</div>${levelBig()}</div>
    </div>
    <div style="margin:10px 0 6px;color:var(--ink)">${levelChart(14, 7, 64)}</div>
    ${v ? `<div class="row">${contSVG(v, vialLeft(v) / v.total, 22)}<div class="small"><b>${contName(v)}: ${fmt(vialLeft(v), 2)} mg restants</b><div class="mute">Dernière dose ${fmt(li.mg, 2)} mg le ${fdate(li.d)}</div>${v.exp && expDays(v) <= 3 ? `<div style="color:${expDays(v) < 0 ? 'var(--pro)' : 'var(--ora)'};font-weight:900">${ic('triangle-alert')} ${contName(v)} ${expText(expDays(v))}</div>` : ''}</div></div>` : `<div class="small mute">Dernière dose ${fmt(li.mg, 2)} mg le ${fdate(li.d)}</div>`}
  </section>` : emptyCard('syringe', 'var(--ind)', "Injection", "Note ta première injection. Tu verras ensuite ici quand la prochaine est prévue.", 'addInj', "Noter une injection");
  return `
  <div class="row between" style="margin:4px 0 12px;gap:8px">
    <div class="row" style="gap:10px;min-width:0">${logoSVG(40)}<div style="min-width:0"><div class="small mute" style="font-weight:900;white-space:nowrap">${new Date().toLocaleDateString(LOC, {weekday: 'long', day: 'numeric', month: 'long'})}</div><h2 style="margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:clamp(18px,5.4vw,23px)">${greet}${D.profile?.name ? `, ${esc(D.profile.name)}` : ''}</h2></div></div>
    <div class="row" style="gap:6px;flex:none"><span class="streak" aria-label="Serie ${st} Tage">${ic('flame')}${st}</span><button class="iconbtn" id="openSettings" aria-label="Réglages">${ic('settings')}</button></div>
  </div>
  <div class="row" style="gap:8px;margin:0 0 14px"><button class="guidepill" id="guideBtn">${ic('graduation-cap')}<b>Guide débutant</b></button><button class="guidepill" id="calBtn" style="--teal:#6166f5;flex:0 0 auto">${ic('calendar-days')}<b>Calendrier</b></button></div>
  <div class="tiles">
    ${[["Injection", 'syringe', 'var(--ind)', 'inj'], ["Repas", 'utensils', 'var(--ora)', 'food'], ["Pesée", 'scale', 'var(--teal)', 'body'], ["Training", 'dumbbell', 'var(--vio)', 'train']].map(x => `<button class="tile" style="--c:${x[2]}" data-tab="${x[3]}">${ic(x[1])}${x[0]}</button>`).join('')}
  </div>
  <section class="card">
    ${head("Objectifs du jour", 'target', 'var(--teal)', `<b class="num" style="color:${done === goals.length ? 'var(--teal)' : 'var(--mute)'}">${done} / ${goals.length}</b>`)}
    ${goals.map(x => `<div class="goal" style="--c:${x.c}"><span class="dot ${x.v >= 1 ? 'ok' : ''}">${ic(x.v >= 1 ? 'check' : x.i)}</span><div style="flex:1"><div class="row between"><b>${x.t}</b><span class="small mute">${x.d}</span></div>${bar(x.v, x.c)}</div></div>`).join('')}
  </section>
  ${D.settings.checkin === false ? '' : checkCard()}
  ${injCard}
  <section class="card" data-tab="food" role="button" tabindex="0">
    ${head("Alimentation aujourd'hui", 'utensils', 'var(--ora)')}
    <div class="row" style="gap:18px">
      ${ring(kc / kcalGoal(), '#f8832f', 100, 12, `<b class="num">${fmt(kc, 0)}</b><div class="small mute">sur ${fmt(kcalGoal(), 0)}</div>`)}
      <div style="flex:1" class="col">
        ${[["Protéines", p, g.p, '#ec4c6a'], ["Glucides", cb, g.c, '#f6ad1f'], ["Lipides", ft, g.f, '#3d9cf0']].map(m => `<div><div class="row between small"><b>${m[0]}</b><span class="mute num">${fmt(m[1], 0)} / ${m[2]} g</span></div>${bar(m[2] ? m[1] / m[2] : 0, m[3])}</div>`).join('')}
      </div>
    </div>
  </section>
  <div class="two" style="margin-bottom:16px">
    <section class="card" data-tab="body" role="button" tabindex="0">${head("Corps", 'scale', 'var(--teal)')}${w ? `<div class="big">${fmt(toU(w.kg, 'kg'))}<small data-nounit>${uName('kg')}</small></div><div class="small" style="color:${w.kg <= f.kg ? 'var(--teal)' : 'var(--ora)'};font-weight:900">${w.kg - f.kg > 0 ? '+' : ''}${fmt(w.kg - f.kg)} kg depuis le début</div>${bmiOf(w.kg) ? `<div class="small" style="font-weight:800"><span class="mute">BMI</span> ${fmt(bmiOf(w.kg), 1)} <span style="color:${bmiCat(bmiOf(w.kg))[1]}">${bmiCat(bmiOf(w.kg))[0]}</span></div>` : ''}${(() => { const r = weeklyRate(); return r ? `<div class="small" style="font-weight:800;color:${r.kg < 0 && Math.abs(r.pct) > 1 ? 'var(--ora)' : 'var(--mute)'}">${r.kg > 0 ? '+' : '−'}${fmt(Math.abs(r.kg), 2)} kg par semaine</div>` : lastBfEntry() ? `<div class="small mute">Masse grasse ${fmt(lastBfEntry().bf)} %</div>` : ''; })()}` : "<div class=\"small mute\">Pas encore de mesure</div>"}</section>
    <section class="card" data-tab="train" role="button" tabindex="0">${head("Training", 'dumbbell', 'var(--vio)')}<div class="small" style="font-weight:900;color:var(--ora)">${ic('flame')} ${fmt(burnedDay(), 0)} kcal brûlées aujourd'hui</div>${stepsOf(Date.now()) != null ? `<div class="small mute">${ic('footprints')} ${fmt(stepsOf(Date.now()), 0)} Pas</div>` : ''}<div class="small mute">Cette semaine ${fmt(burnedWeek(), 0)} kcal</div><div style="font-size:24px;font-weight:900">${kraft}/${D.train.days} <span class="small mute">Force</span></div><div style="font-size:24px;font-weight:900">${lauf}/${D.settings.runsPerWeek} <span class="small mute">Courses</span></div></section>
  </div>
  <section class="card">
    ${head("Badges", 'award', '#e2a400', `<b class="mute">${bs.filter(b => b.done).length} / ${bs.length}</b>`)}
    <div class="badges">${bs.map((b, i) => `<button class="badge ${b.done ? '' : 'lock'}" style="--c:${b.col}" data-badge="${i}"><span>${ic(b.done ? b.icon : 'lock')}</span>${esc(b.name)}</button>`).join('')}</div>
  </section>`;
}

function inj() {
  const li = lastInj(), v = activeVial(), c = D.calc, cc = c.vial / c.water, units = c.dose / cc * 100, now = Date.now();
  const top = li ? `<section class="card">
    <div class="row between" style="align-items:flex-start">
      <div><div class="small mute">Dans le corps, estimation</div>${levelBig()}</div>
      <div style="text-align:right"><div class="small mute">Prochaine injection</div><div style="font-size:20px;font-weight:900;color:${activePause() ? 'var(--mute)' : 'var(--ind)'}">${dueBig()}</div><div class="small mute">${dueSub()}${D.settings.remind && nextDue() && !activePause() ? `, ${pad2(D.settings.remindHour)} h` : ''}</div></div>
    </div>
    <div style="margin:12px 0 4px;color:var(--ink)">${levelChart(28, 14, 150)}</div>${cmpLegend()}
    <p class="small mute" style="margin:4px 0 0">Trait plein : historique. Pointillés : prévision sans autre dose. ${multiCmp() ? "Chaque principe actif a sa propre courbe, on ne peut pas additionner les mg de principes actifs différents." : fmtN("Estimation avec une demi-vie de {n} jours, ce n'est pas une mesure.", fmt(cmpHalf(usedCmps()[0] || 'reta')))}</p>
    ${pauseBanner()}
    <div class="injbtns"><button class="btn" id="addInj">${ic('plus')}Noter une injection</button><button class="btn ghost" style="--c:var(--mute)" id="addSkip">${ic('circle-pause')}Sauter</button></div>
  </section>
  ${D.weights.length >= 2 && D.inj.some(x => x.mg > 0) ? `<section class="card">${head("Poids et dose", 'trending-down', 'var(--teal)')}${doseBar()}<div style="color:var(--ink)">${trendChart('#16a896')}</div><p class="small mute" style="margin:6px 0 0">Chaque couleur est un palier de dose. L'étiquette montre à partir de quand tu avais quelle dose.</p></section>` : ''}` : emptyCard('syringe', 'var(--ind)', "Pas encore d'injection", "Note tes injections. L'appli estime ce qu'il reste dans le corps et te rappelle la prochaine.", 'addInj', "Noter une injection");
  let vialCard;
  if (v) {
    const left = vialLeft(v), frac = left / v.total, dose = li ? li.mg : D.calc.dose, k = conc(v), mixedDays = Math.max(0, Math.round((dayStart(now) - dayStart(v.mixed)) / DAY));
    const ed = expDays(v), own = vialOwn(v), outs = vialOuts(v), shared = outs.filter(o => o.kind === 'share').reduce((s, o) => s + o.mg, 0), wasted = outs.filter(o => o.kind !== 'share').reduce((s, o) => s + o.mg, 0), wk = vialWeekly(v);
    const byP = multiP() ? D.people.map(x => [x.name, allInj().filter(i => whoOf(i) === x.id).reduce((s, i) => s + injFrom(i, v), 0), x.color]) : [["Toi", own, 'var(--ind)']];
    const expCol = ed === null ? 'var(--mute)' : ed < 0 ? 'var(--pro)' : ed <= 3 ? 'var(--ora)' : 'var(--teal)';
    vialCard = `<section class="card">
    ${head(isPen(v) ? "Stylo actif" : "Flacon actif", isPen(v) ? 'syringe' : 'test-tubes', 'var(--vio)', `<button class="chip preset" style="--c:var(--vio)" id="vialList">${ic('history')}Historique</button>`)}
    <div class="vsel">${activeVials().map(x => `<button data-vsel="${x.id}" aria-pressed="${x.id === v.id}" style="--c:${CMPS[cmpOf(x)].c}">${contSVG(x, vialLeft(x) / x.total, 15)}<b>${CMPS[cmpOf(x)].s}</b></button>`).join('')}${activeVials().length < CMP_KEYS.length ? `<button id="addCmp" class="vadd" aria-label="Ajouter un autre principe actif">${ic('plus')}</button>` : ''}</div>
    ${incCount() > 1 ? `<div class="gbox" style="--c:var(--ora)">${ic('triangle-alert')}<span>Deux principes actifs en même temps : les deux agissent via le GLP-1, les effets secondaires peuvent s'additionner. Il n'existe pas d'études là-dessus. <br><button class="chip preset" style="--c:var(--ora);margin-top:6px" id="comboInfo">${ic("book-open")}En savoir plus</button></span></div>` : ''}
    <div class="row" style="gap:18px;align-items:center">
      <div style="color:var(--ink)">${contSVG(v, frac, 82)}</div>
      <div class="col" style="gap:6px">
        <div class="big">${fmt(left, 2)}<small>mg restants</small></div>
        <div class="mute">${isPen(v) ? `${fmt(left / k * 100, 0)} sur ${fmt(v.water * 100, 0)} E, ${fmt(v.total)} mg stylo` : `${fmt(left / k, 2)} sur ${fmt(v.water)} ml, ${fmt(v.total)} mg flacon`}</div>
        <div class="small mute">${isPen(v) ? "Entamé" : "Reconstitué"} ${daysAgo(mixedDays)}, ${isPen(v) ? `${fmt(k / 100, 3)} mg par unité` : `${fmt(k, 2)} mg/ml`}</div>
        <div class="chips">${dose && left + 1e-6 < dose ? chip(`Ne suffit plus pour ${fmt(dose, 2)} mg`, 'triangle-alert', 'var(--ora)') : dose && !wk.others ? chip(`Suffit pour ${Math.floor(left / dose + 1e-6)} × ${fmt(dose, 2)} mg`, 'syringe', 'var(--ind)') : ''}${wk.others && wk.total > 0 ? chip(`Ensemble, environ ${fmt(left / wk.total, 1)} semaines`, 'users', 'var(--teal)') : ''}${v.exp ? chip(`${expText(ed)}`, ed !== null && ed <= 3 ? 'triangle-alert' : 'calendar-clock', expCol) : ''}</div>
      </div>
    </div>
    ${shared || wasted || multiP() ? `<div style="margin-top:12px">
      <div class="row" style="gap:2px;height:10px;border-radius:9px;overflow:hidden;background:var(--soft)">${[...byP.map(x => [x[1], x[2]]), [shared, 'var(--teal)'], [wasted, 'var(--ora)'], [left, 'color-mix(in srgb,var(--vio) 30%,transparent)']].map(x => `<span style="height:100%;width:${x[0] / v.total * 100}%;background:${x[1]}"></span>`).join('')}</div>
      <div class="row small" style="gap:12px;flex-wrap:wrap;margin-top:6px">${[...byP, ["Autres", shared, 'var(--teal)'], ["Jeté/autre", wasted, 'var(--ora)'], ["Reste", left, 'var(--vio)']].filter(x => x[1] > 0 || x[0] === "Reste").map(x => `<span class="row" style="gap:5px"><span style="width:9px;height:9px;border-radius:50%;background:${x[2]}"></span><b>${esc(x[0])}</b> <span class="mute">${fmt(x[1], 2)} mg</span></span>`).join('')}</div>
    </div>` : ''}
    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:14px"><button class="btn ghost" style="--c:var(--teal);padding:12px 6px;font-size:14px" id="vialOut">${ic('share-2')}Prélèvement</button><button class="btn ghost" style="--c:var(--vio);padding:12px 6px;font-size:14px" id="vialFix">${ic('pencil')}Modifier</button><button class="btn ghost" style="--c:var(--vio);padding:12px 6px;font-size:14px" id="newVial">${ic('flask-conical')}Nouveau</button></div>
    <p class="small mute" style="margin:8px 0 0">Prélèvement : dose pour quelqu'un d'autre, jetée ou autre. Est déduit du ${contName(v)} mais ne compte pas comme une de tes injections.</p>
  </section>`;
  } else {
    vialCard = emptyCard('test-tubes', 'var(--vio)', "Pas de flacon ni de stylo actif", "Ajoute un flacon (p. ex. 10 ou 20 mg avec de l'eau BAC) ou un stylo (p. ex. 80 unités). Chaque injection est déduite et tu vois ce qu'il reste.", 'newVial', "Ajouter un flacon ou un stylo");
  }
  const hist = [...D.inj.map(i => ({...i, _k: 'inj'})), ...(D.outs || []).map(o => ({...o, _k: 'out'})), ...D.skips.map(o => ({...o, _k: 'skip'}))].sort((a, b) => b.d - a.d);
  const siteCard = li ? `<section class="card">${head("Zones d'injection", 'map-pin', 'var(--ind)')}<div class="row" style="gap:12px;align-items:flex-start"><div style="flex:0 0 46%">${siteMap(null, false)}</div><div style="flex:1">${siteLegend().replace('grid-template-columns:repeat(2,minmax(0,1fr))', 'grid-template-columns:1fr')}</div></div><p class="small mute" style="margin-bottom:0">Rouge : 3 derniers jours, orange : cette semaine, vert : libre. La figure te fait face, son côté gauche est à droite de l'image.</p></section>` : '';
  return `<h2>Injection</h2>${top}${siteCard}${vialCard}
  <section class="card">
    ${head("Calculateur Reta", 'calculator', 'var(--vio)', `<button class="chip preset" style="--c:var(--teal)" id="guideBtn">${ic('graduation-cap')}Guide</button>`)}
    <div class="cmode" role="group" aria-label="Seringue ou stylo">${[['syr', "Injection", 'syringe'], ['pen', "Stylo", 'pen-line']].map(([k, l, i]) => `<button type="button" data-cmode="${k}" aria-pressed="${calcMode() === k}">${ic(i)}<b>${l}</b><small>${k === 'pen' ? fmtN("{n} unités", penU()) : "Flacon + eau BAC"}</small></button>`).join('')}</div>
    ${calcMode() === 'pen' ? `<label class="f" for="cpen">Principe actif dans le stylo <span class="row" style="gap:6px"><input id="cpen" type="text" inputmode="decimal" value="${fmt(penMg(), 2)}"><span class="small mute">mg</span></span></label>
    <label class="f">Unités par stylo <span class="row" style="gap:6px"><b class="num">${penU()} ${UNIT}</b><span class="small mute" id="penPer">${fmt(penMg() / penU(), 3)} mg/U</span></span></label>` : `<label class="f" for="cvial">Principe actif dans le flacon <span class="row" style="gap:6px"><input id="cvial" type="text" inputmode="decimal" value="${fmt(c.vial, 2)}"><span class="small mute">mg</span></span></label>
    <label class="f">Eau BAC <span class="row" style="gap:6px"><button class="round" data-water="-0.5" aria-label="Moins d'eau">${ic('minus')}</button><b class="num">${fmt(c.water)} ml</b><button class="round" data-water="0.5" aria-label="Plus d'eau">${ic('plus')}</button></span></label>`}
    <label class="f" for="cdose">Ta dose <span class="row" style="gap:6px"><input id="cdose" type="text" inputmode="decimal" value="${fmt(c.dose, 3)}"><span class="small mute">mg</span></span></label>
    <div id="calcOut">${calcOut()}</div>
    <p class="small mute" style="margin-bottom:0">Simple conversion de tes saisies, ne remplace pas un avis médical.</p>
  </section>
  ${hist.length ? `<section class="card">
    ${head("Historique", 'history', 'var(--ind)', `<span class="small mute">${hist.length} entrées</span>`)}
    <div>${hist.slice(0, U.histAll ? 300 : 8).map(i => i._k === 'skip' ? skipItem(i) : i._k === 'out' ? `<div class="item" data-outedit="${i.id}" role="button" tabindex="0">${tile(OUT_KINDS[i.kind]?.[1] || 'circle-minus', OUT_KINDS[i.kind]?.[2] || 'var(--mute)')}<div style="flex:1"><b>${fdate(i.d)}, ${ftime(i.d)}</b><div class="small mute">${esc(OUT_KINDS[i.kind]?.[0] || "Prélèvement")}${i.who ? `: ${esc(i.who)}` : ''}${i.note ? `, ${esc(i.note)}` : ''}</div></div><b class="num mute">−${fmt(i.mg, 2)} mg</b></div>` : `<div class="item" data-injedit="${i.id}" role="button" tabindex="0">${tile('syringe', multiCmp() ? CMPS[cmpOf(i)].c : 'var(--ind)')}<div style="flex:1"><b>${fdate(i.d)}, ${ftime(i.d)}</b><div class="small mute">${multiCmp() ? `<b style="color:${CMPS[cmpOf(i)].c}">${CMPS[cmpOf(i)].s}</b>, ` : ''}${esc(siteLabel(i.site))}${injUnits(i) ? `, ${injUnits(i)} ${UNIT}` : ''}${i.parts ? ` ${ic('split')}` : ''}${i.note ? `, ${esc(i.note)}` : ''}</div></div><b class="num">${fmt(i.mg, 2)} mg</b></div>`).join('')}</div>
    ${!U.histAll && hist.length > 8 ? `<button class="btn ghost" style="--c:var(--ind);margin-top:10px" data-histall>${ic('chevrons-down')}${fmtN("Tout afficher ({n})", hist.length)}</button>` : ''}
    ${cmpLegend()}<p class="small mute" style="margin-bottom:0">Touche pour modifier ou supprimer.</p>
  </section>` : ''}`;
}
function pauseBanner() {
  const p = activePause();
  if (!p) return '';
  return `<div class="gbox" style="--c:var(--mute);margin-top:12px">${ic('circle-pause')}<span><b>${esc(pauseText(p))}</b> ${fmtN("Depuis le {n}", fdate(p.d))}${p.reason ? `, ${esc(skipReason(p.reason))}` : ''}. L'appli ne te rappelle pas les injections tant que la pause dure.<br><button class="chip preset" style="--c:var(--ind);margin-top:8px" id="endPause">${ic('play')}Terminer la pause</button></span></div>`;
}
const skipItem = i => `<div class="item" data-skipedit="${i.id}" role="button" tabindex="0">${tile('circle-pause', 'var(--mute)')}<div style="flex:1"><b>${fdate(i.d)}</b><div class="small mute">${i.kind === 'pause' ? esc(pauseText(i)) : "Dose sautée volontairement"}${i.reason ? `, ${esc(skipReason(i.reason))}` : ''}${i.note ? `, ${esc(i.note)}` : ''}</div></div><b class="num mute">0 mg</b></div>`;
/* Spritzengröße: alle U-100, nur Fassungsvermögen und Skala sind anders */
const SYRS = [30, 50, 100];
const syrCap = () => SYRS.includes(D.settings.syr) ? D.settings.syr : 100;
const syrStep = cap => cap === 100 ? 2 : 1;
/* Wie oft aufziehen, wenn die Dosis nicht in eine Spritze passt */
const syrDraws = (units, cap = syrCap()) => { const out = []; let r = Math.round(units * 10) / 10; while (r > cap + .05 && out.length < 9) { out.push(cap); r = Math.round((r - cap) * 10) / 10; } out.push(r); return out; };
const syrNote = (units, cap = syrCap()) => units > cap + .05 ? fmtN("Ne tient pas dans une seringue de {n} U", cap) + `: ${fmtN("aspirer {n}×", syrDraws(units, cap).length)}, ${syrDraws(units, cap).map(x => fmt(x)).join(' + ')} ${UNIT}.` : '';
function syrScale(units, cap = syrCap(), anim = true) {
  const L = 40, W = 250, u = Math.max(0, Math.min(units || 0, cap)), w = u / cap * W, step = syrStep(cap), major = cap === 100 ? 10 : 5, lab = cap === 50 ? 10 : major;
  let ticks = '';
  for (let t = 0; t <= cap + 1e-9; t += step) { const x = L + t / cap * W, big = t % major === 0; ticks += `<line x1="${x.toFixed(1)}" y1="22" x2="${x.toFixed(1)}" y2="${big ? 36 : 29}" stroke="currentColor" stroke-opacity="${big ? .55 : .3}" stroke-width="${big ? 1.6 : 1}"/>`; if (t % lab === 0) ticks += `<text x="${x.toFixed(1)}" y="60" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor" fill-opacity=".55">${t}</text>`; }
  return `<svg class="syr${anim ? ' grow' : ''}" viewBox="0 0 330 66" role="img" aria-label="${esc(fmtN("Seringue de {n} U", cap))}: ${fmt(u)} ${UNIT}">
    <rect x="4" y="27" width="${L - 4}" height="5" rx="2" fill="currentColor" fill-opacity=".35"/>
    <rect x="${L}" y="18" width="${W}" height="24" rx="5" fill="currentColor" fill-opacity=".05" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
    <rect class="syrfill" x="${L}" y="20" width="${w.toFixed(1)}" height="20" rx="3" fill="var(--vio)" fill-opacity=".55"/>
    ${ticks}
    <g class="syrplunger" style="--dx:${w.toFixed(1)}px"><rect x="${L + 1}" y="19" width="6" height="22" rx="2" fill="var(--vio)"/><rect x="${L + 7}" y="27" width="${W + 18}" height="6" rx="2" fill="currentColor" fill-opacity=".25"/><rect x="${L + W + 25}" y="16" width="5" height="28" rx="2" fill="currentColor" fill-opacity=".35"/></g>
  </svg>`;
}
const syrPick = () => `<div class="syrpick" role="group" aria-label="Taille de seringue">${SYRS.map(n => `<button type="button" data-syr="${n}" aria-pressed="${syrCap() === n}">${n} ${UNIT}<small>${fmt(n / 100, 1)} ml</small></button>`).join('')}</div>`;
/* Pen: immer 80 Einheiten (einstellbar über das angelegte Pen), nur ganze Einheiten am Drehknopf */
const calcMode = () => D.calc.mode === 'pen' ? 'pen' : 'syr';
const penU = () => { const v = activeVial(); return isPen(v) && v.water > 0 ? Math.round(v.water * 100) : (+D.settings.penUnits > 0 ? +D.settings.penUnits : 80); };
const penMg = () => +D.calc.pen > 0 ? +D.calc.pen : (() => { const v = activeVial(); return isPen(v) ? v.total : 10; })();
function penScale(units, total, anim = true) {
  const u = Math.max(0, Math.min(units || 0, total)), L = 46, W = 168, w = u / total * W, shown = Math.round(u);
  let ticks = '';
  for (let t = 0; t <= total; t += 5) { const x = L + W - t / total * W, big = t % 20 === 0; ticks += `<line x1="${x.toFixed(1)}" y1="${big ? 22 : 25}" x2="${x.toFixed(1)}" y2="29" stroke="currentColor" stroke-opacity="${big ? .55 : .3}" stroke-width="${big ? 1.5 : 1}"/>`; if (big) ticks += `<text x="${x.toFixed(1)}" y="17" text-anchor="middle" font-size="8.5" font-weight="800" fill="currentColor" fill-opacity=".5">${t}</text>`; }
  return `<svg class="pensc${anim ? ' grow' : ''}" viewBox="0 0 330 74" role="img" aria-label="${esc(fmtN("Régler {n} unités sur le stylo", shown))}">
    <defs><linearGradient id="pbody" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7b7ff8"/><stop offset="1" stop-color="#4b3fb8"/></linearGradient>
    <linearGradient id="pknob" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e6e6ee"/><stop offset="1" stop-color="#8a8a96"/></linearGradient></defs>
    <rect x="4" y="37" width="20" height="2.4" rx="1" fill="currentColor" fill-opacity=".45"/>
    <path d="M24 31 H${L - 4} V45 H24 Q20 45 20 41 V35 Q20 31 24 31 Z" fill="currentColor" fill-opacity=".25"/>
    <rect x="${L - 4}" y="27" width="${W + 8}" height="22" rx="6" fill="currentColor" fill-opacity=".05" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
    <rect x="${L}" y="30" width="${W}" height="16" rx="3" fill="var(--vio)" fill-opacity=".18"/>
    <rect class="pfill" x="${(L + W - w).toFixed(1)}" y="30" width="${w.toFixed(1)}" height="16" rx="3" fill="var(--vio)" fill-opacity=".7"/>
    ${ticks}
    <rect x="${L + W + 4}" y="22" width="62" height="32" rx="8" fill="url(#pbody)"/>
    <rect x="${L + W + 14}" y="28" width="42" height="20" rx="4" fill="#fff" fill-opacity=".95"/>
    <text class="pwin" x="${L + W + 35}" y="43" text-anchor="middle" font-size="14" font-weight="900" fill="#3a3d58" font-family="Nunito,system-ui">${shown}</text>
    <g class="pdial"><rect x="${L + W + 66}" y="24" width="36" height="28" rx="7" fill="url(#pknob)"/>
    <clipPath id="pkc"><rect x="${L + W + 68}" y="26" width="32" height="24" rx="5"/></clipPath>
    <g clip-path="url(#pkc)"><g class="pridge">${Array.from({length: 12}, (_, i) => `<rect x="${L + W + 60 + i * 5}" y="27" width="2.2" height="22" rx="1" fill="#000" fill-opacity=".18"/>`).join('')}</g></g></g>
    <text x="${L + W / 2}" y="66" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor" fill-opacity=".55">${esc(fmtN("Cette dose {n} sur", shown))} ${total} ${UNIT}</text>
  </svg>`;
}
function penOut(anim = true) {
  const total = penU(), mg = penMg(), per = mg / total, exact = per > 0 ? D.calc.dose / per : 0, units = Math.round(exact), real = units * per, doses = units > 0 ? Math.floor(total / units + 1e-9) : 0;
  const over = exact > total + .05, off = !over && exact > 0 && Math.abs(exact - units) > .05;
  return `<div class="big" style="margin:6px 0">${fmt(units, 0)}<small>unités à régler sur le stylo</small></div>
    <div class="mute small">${fmtN("{n} mg par unité", fmt(per, 3))}, ${fmtN("stylo de {n} mg", fmt(mg, 2))} ${fmtN("et {n} unités", total)}</div>
    <div class="syrbox">${penScale(units, total, anim)}</div>
    <div class="chips" style="margin-top:10px">${chip(fmtN("{n} doses par stylo", doses), 'layers', 'var(--teal)')}${units > 0 ? chip(fmtN("reste {n} U", Math.max(total - doses * units, 0)), 'circle-dashed', 'var(--mute)') : ''}</div>
    ${over ? `<div class="gbox" style="--c:var(--ora);margin-top:10px">${ic('triangle-alert')}<span>${esc(fmtN("La dose dépasse un stylo entier ({n} U).", total))}</span></div>` : off ? `<p class="small mute" style="margin:8px 0 0">${ic('ruler')} ${esc(fmtN("Le stylo ne règle que des unités entières, donc {n} U", units))} = ${fmt(real, 3)} mg ${esc(fmtN("au lieu de {n} mg", fmt(D.calc.dose, 3)))}.</p>` : ''}`;
}
function calcOut(anim = true) {
  if (calcMode() === 'pen') return penOut(anim);
  const c = D.calc, cc = c.vial / c.water, units = c.dose / cc * 100, cap = syrCap(), step = syrStep(cap), note = syrNote(units, cap);
  const off = !note && units > 0 && Math.abs(units / step - Math.round(units / step)) > .05;
  return `<div class="big" style="margin:6px 0">${fmt(units)}<small>unités</small></div>
    <div class="mute small">= ${fmt(c.dose / cc, 3)} ml (U-100), concentration ${fmt(cc, 2)} mg/ml</div>
    <div class="syrbox">${syrScale(units, cap, anim)}</div>
    ${syrPick()}
    ${note ? `<div class="gbox" style="--c:var(--ora);margin-top:10px">${ic('triangle-alert')}<span>${esc(note)}</span></div>` : off ? `<p class="small mute" style="margin:8px 0 0">${ic('ruler')} ${fmtN("Graduations tous les {n} U", step)}: ${fmtN("{n} U se trouve entre", fmt(units))} ${Math.floor(units / step) * step} ${fmtN("et {n}", Math.ceil(units / step) * step)}.</p>` : ''}`;
}

const equipLine = () => { const e = eqs(), p = []; if (e.includes('m')) p.push("Machines à charge guidée, poulie et Smith machine"); if (e.includes('d')) p.push("Haltères et banc"); if (e.includes('b')) p.push("Barre"); if (e.includes('d') || e.includes('b')) p.push("barre de traction et barres parallèles"); return p.join(', ') + '.'; };
/* Ausrüstung: mehrere gleichzeitig wählbar, mindestens eine bleibt an */
const eqPick = () => `<div style="margin-bottom:12px"><div class="small mute" style="font-weight:900;margin-bottom:6px">Matériel (plusieurs possibles)</div><div class="seg" style="grid-template-columns:repeat(3,minmax(0,1fr));margin:0">${[['m', "Machines"], ['d', "Haltères"], ['b', "Barre"]].map(([k, l]) => `<button aria-pressed="${eqs().includes(k)}" data-eqt="${k}">${l}</button>`).join('')}</div></div>`;
/* „Was schaffst du schon?“ und „Mein Studio“ */
const trainTools = () => { const nk = Object.keys(D.train.known || {}).length, ne = (D.train.noEq || []).length; return `<div class="two" style="gap:8px;margin-top:12px"><button class="btn ghost" style="--c:var(--pro);padding:10px" id="knownBtn">${ic('weight')}Que soulèves-tu déjà ?${nk ? ` (${nk})` : ''}</button><button class="btn ghost" style="--c:var(--teal);padding:10px" id="gymBtn">${ic('building-2')}Ma salle${ne ? ` (−${ne})` : ''}</button></div>`; };
const leanLine = () => {
  const w = lastW(); if (!w) return "Indique ton poids pour que les charges de départ te correspondent.";
  const b = lastBfEntry(), mu = lastMuEntry();
  if (mu) return `Charges de départ d'après ta masse musculaire (${fmt(mu.mu)} kg selon la balance), ajustées à l'âge, au sexe et à l'expérience.`;
  return b ? `Charges de départ d'après ta masse maigre (${fmt(b.kg * (1 - b.bf / 100))} kg selon la balance).` : `Charges de départ d'après ton poids (${fmt(w.kg)} kg). Avec la masse grasse de ta balance, elles sont plus précises.`;
};
function exRow(id, sets = 3) {
  const dl = deloadState().on; if (dl) sets = deloadSets(sets);
  const e = DATA.ex[id], pl = plannedFor(id, sets), s = suggest(id, sets); if (dl && s.w) s.w = deloadW(id, s.w);
  return `<div role="button" tabindex="0" data-ex="${id}" data-sets="${sets}" style="cursor:pointer">${figCanvas(id, 56)}<div style="flex:1"><b>${esc(e.n)}</b><div class="small mute">${esc(e.mu)}</div><div class="chips" style="margin-top:6px">${chip(`${pl.sets} × ${pl.r[0]} à ${pl.r[1]} rép.`, 'repeat', 'var(--vio)')}${s.w ? chip(`${fmt(s.w)} kg`, 'weight', 'var(--pro)') : e.bw ? chip("Poids du corps", 'person-standing', 'var(--pro)') : ''}${chip(`${pl.rest >= 60 ? fmt(pl.rest / 60, 1) + ' min' : pl.rest + ' s'}`, 'timer', 'var(--ind)')}</div></div>${muscleFig(primaryOf(id), 46)}</div>`;
}
const opt = (key, vals, label, obj = D.train) => `<div style="margin-bottom:12px">${label ? `<div class="small mute" style="font-weight:900;margin-bottom:6px">${label}</div>` : ''}<div class="seg" style="grid-template-columns:repeat(${vals.length},minmax(0,1fr));margin:0">${vals.map(v => `<button aria-pressed="${obj[key] === v[0]}" data-opt="${key}:${v[0]}">${v[1]}</button>`).join('')}</div></div>`;

function train() {
  const seg = `<div class="seg" role="group" aria-label="Section" style="grid-template-columns:repeat(3,minmax(0,1fr))"><button aria-pressed="${U.sub === 'kraft'}" data-sub="kraft">Force</button><button aria-pressed="${U.sub === 'lauf'}" data-sub="lauf">Course à pied</button><button aria-pressed="${U.sub === 'akt'}" data-sub="akt">Plus</button></div>`;
  if (U.sub === 'lauf') return `<h2>Training</h2>${seg}${runView()}${burnCard()}`;
  if (U.sub === 'akt') return `<h2>Training</h2>${seg}${actView()}${burnCard()}`;
  const nSaved = (D.train.saved || []).length;
  const modeSeg = burnCard() + opt('mode', [[1, "Choix perso"], [0, "Plan de la semaine"]], '') + `<button class="btn ghost" style="--c:var(--ind);margin:-4px 0 14px" id="myPlans">${ic('folder-open')}Mes programmes${nSaved ? ` (${nSaved})` : ''}</button>` + deloadBanner();
  const tail = fineCard() + progressCard();
  if (D.train.mode === 1) return `<h2>Training</h2>${seg}${modeSeg}${customView(opt, leanLine())}${tail}`;
  const days = plan(), day = days[D.train.dayIndex % days.length];
  const sets = day.ex.reduce((n, e) => n + e.sets, 0);
  const vol = weeklyVolume();
  return `<h2>Training</h2>${seg}${modeSeg}
  <section class="card">
    ${head("Ton plan", 'sliders-horizontal', 'var(--teal)')}
    ${opt('dur', [[30, '30 min'], [45, '45 min'], [60, '60 min'], [90, '90 min']], "Durée par séance")}
    ${opt('days', [[2, '2×'], [3, '3×'], [4, '4×'], [5, '5×']], "Séances par semaine")}
    ${opt('level', [[0, "Débutant"], [1, "Avancé"]], "Expérience")}
    ${eqPick()}
    <p class="small mute" style="margin:0">${equipLine()} ${leanLine()}</p>
    ${trainTools()}
    ${Object.keys(D.train.swaps || {}).length ? `<div class="row between" style="margin-top:10px">${chip(`${Object.keys(D.train.swaps).length} exercice(s) remplacé(s)`, 'arrow-left-right', 'var(--vio)')}<button class="chip preset" style="--c:var(--pro)" id="resetSwaps">Réinitialiser</button></div>` : ''}
  </section>
  <section class="card">
    ${head("Prochaine séance", 'dumbbell', 'var(--vio)')}
    <div style="font-size:26px;font-weight:900;line-height:1.1">${day.t}</div>
    <div class="mute" style="margin-bottom:10px">${day.f}, environ ${day.min} min</div>
    <div class="chips" style="margin-bottom:6px">${chip(`${day.ex.length} exercices`, 'list', 'var(--vio)')}${chip(`${sets} séries`, 'layers', 'var(--teal)')}${chip(WARMUP + " min d'échauffement", 'flame', 'var(--ora)')}</div>
    ${day.mod ? `<div class="row between" style="margin-bottom:8px;gap:8px">${chip("Modifié par toi", 'pencil', 'var(--ind)')}<button class="chip preset" style="--c:var(--mute)" data-modreset="${day.mod}">${ic('rotate-ccw')}Original</button></div>` : ''}
    ${(() => { const b = blockRir(); return b ? `<div class="gbox" style="--c:var(--ind);margin-bottom:8px">${ic('trending-up')}<span>${fmtN("Semaine {n}", `${b.n} / ${b.m}`)}: ${fmtN("objectif {n} rép. en réserve à la dernière série.", b.rir)} ${b.rir === 3 ? "Commence tranquillement." : b.rir === 2 ? "Maintenant un peu plus dur." : "Semaine la plus dure avant la semaine plus légère."}</span></div>` : ''; })()}
    ${(() => { const miss = day.ex.filter(e => !DATA.ex[e.id].bw && !lastSets(e.id).length && !D.train.known?.[e.id]).length; return miss ? `<button class="gbox" style="--c:var(--pro);margin-bottom:8px;width:100%;text-align:left;border:0;cursor:pointer" id="knownBtn2">${ic('weight')}<span>${fmtN("Il manque ton poids pour {n} exercices. Note ce que tu soulèves déjà et les charges seront justes dès la première séance.", miss)}</span></button>` : ''; })()}
    <div class="list">${day.ex.map(e => exRow(e.id, e.sets)).join('')}</div>
    <div style="margin-top:12px"><button class="btn" style="--c:var(--vio)" id="startW">${ic('play')}Commencer la séance</button></div>
  </section>
  <section class="card">
    ${head("Séries par muscle et par semaine", 'chart-column', 'var(--ind)')}
    ${MUSCLES.map(([k, n]) => { const [lo, hi] = target(k), v = vol[k], ok = v >= lo && v <= hi + 2, col = ok ? 'var(--teal)' : v < lo ? 'var(--ora)' : 'var(--pro)'; return `<div style="margin:9px 0"><div class="row between small"><b class="row" style="gap:6px">${muscleFig([k], 30)}${n}</b><span><span class="mute">Objectif ${lo} à ${hi}</span> <b class="num" style="color:${col}">${fmt(v)}</b></span></div><div class="bar" style="--c:${col};position:relative"><span style="position:absolute;left:${lo / 24 * 100}%;width:${(hi - lo) / 24 * 100}%;top:0;bottom:0;background:color-mix(in srgb,var(--teal) 22%,transparent)"></span><i style="width:${Math.min(v / 24, 1) * 100}%"></i></div></div>`; }).join('')}
    ${(() => { const low = MUSCLES.filter(([k]) => vol[k] < target(k)[0]).length; return low ? `<p style="margin:10px 0 0">${chip(`${low} groupes musculaires sous l'objectif`, 'info', 'var(--ora)')}</p><p class="small mute" style="margin:4px 0 0">Plus de temps ou une séance de plus par semaine aide.</p>` : `<p style="margin:10px 0 0">${chip("Tous les muscles sont dans la zone cible", 'check', 'var(--teal)')}</p>`; })()}
    <p class="small mute" style="margin:6px 0 0">Zone verte : zone cible. Les muscles sollicités en plus comptent pour moitié (p. ex. les triceps au développé couché).</p>
  </section>
  <section class="card">
    ${head("Tous les jours d'entraînement", 'calendar', 'var(--ind)')}
    ${days.map((p, i) => `<button class="btn ghost" style="--c:var(--ind);justify-content:space-between;margin-bottom:10px" data-day="${i}"><span>${p.t}${i === D.train.dayIndex % days.length ? " (la prochaine)" : ''}</span><span class="small mute">${p.ex.length} exercices, ${p.min} min</span></button>`).join('')}
  </section>
  <section class="card">
    ${head("Comment le plan est construit", 'graduation-cap', 'var(--ind)')}
    ${[["Volume hebdomadaire", `${target('brust')[0]} à ${target('brust')[1]} séries difficiles par grand groupe musculaire et par semaine, ${target('bizeps')[0]} à ${target('bizeps')[1]} pour les bras, les mollets et les abdos, qui travaillent aussi dans les gros exercices.`], ["Fréquence", "Chaque muscle 2× par semaine, c'est plus efficace qu'1× avec le même nombre de séries."], ["Répétitions", `${D.train.level ? "6 à 10" : "8 à 12"} pour les gros exercices, 10 à 15 pour les petits. Les 1 à 2 dernières répétitions sont dures mais propres.`], ["Repos", "2 min pour les gros exercices, 75 s pour les petits."], ["Progression", "Si tu atteins le chiffre du haut à toutes les séries, le poids augmente la prochaine fois."]].map(x => `<div style="margin:10px 0"><b>${x[0]}</b><div class="small mute">${x[1]}</div></div>`).join('')}
    <p class="small mute" style="margin:8px 0 0">Base : méta-analyses notamment de Schoenfeld et ses collègues sur le volume, la fréquence, le repos et la charge.</p>
  </section>${tail}`;
}
function burnCard() {
  const days = Array.from({length: 7}, (_, i) => { const d = dayStart(weekStart(Date.now()) + i * DAY + 12 * 3600e3); return {d, k: burnedOn(d)}; });
  const si = stepInfo(Date.now());
  const max = Math.max(...days.map(x => x.k), 1), today = dayStart(Date.now());
  return `<section class="card">${head("Brûlé", 'flame', 'var(--ora)', `<span class="small mute">Estimation</span>`)}
    <div class="row" style="gap:18px;align-items:flex-end">
      <div><div class="small mute">Aujourd'hui</div><div class="big" style="color:var(--ora)">${fmt(burnedDay(), 0)}<small>kcal</small></div></div>
      <div><div class="small mute">Cette semaine</div><div class="big">${fmt(burnedWeek(), 0)}<small>kcal</small></div></div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;align-items:end;height:70px;margin-top:12px">${days.map(x => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end"><div style="width:100%;max-width:26px;border-radius:7px;background:${x.d === today ? 'var(--ora)' : 'color-mix(in srgb,var(--ora) 45%,transparent)'};height:${Math.max(x.k / max * 48, x.k ? 6 : 2)}px"></div><span class="small mute" style="font-size:11px">${new Date(x.d).toLocaleDateString(LOC, {weekday: 'short'}).slice(0, 2)}</span></div>`).join('')}</div>
    ${si ? `<div class="steprow">${ic('footprints')}<div style="flex:1"><b>${fmt(si.n, 0)} Pas</b> <span class="small mute">aujourd'hui, env. ${fmt(si.km, 1)} km</span><div class="small mute">${D.settings.stepsKcal === false ? "Non comptés dans les calories (réglages)." : si.kcal ? fmtN("{n} pas au-dessus de ton quotidien", fmt(si.extra, 0)) + `: <b style="color:var(--ora)">+${fmt(si.kcal, 0)} kcal</b>` : fmtN("Les calories comptent à partir de {n} pas, en dessous c'est le quotidien normal.", fmt(stepBase(), 0))}</div></div></div>` : HC.supported() && D.settings.health ? '' : ''}
    <p class="small mute" style="margin:8px 0 0">Sans le métabolisme de base, il est déjà compris dans l'objectif du jour.${D.settings.addSport ? " S'ajoute à ton objectif calorique du jour." : ''} Tu peux saisir les valeurs de ta montre dans la séance.</p>
  </section>`;
}
/* Fortschritt: nach Trainingseinheiten zusammengefasst, Antippen zeigt die Einheit */
function progressCard() {
  const ws = D.workouts.filter(w => w.kind === 'kraft');
  const ids = [...new Set(ws.flatMap(w => (w.sets || []).map(s => s.ex)))].filter(id => DATA.ex[id]);
  const st = ids.map(id => { const h = exHistory(id); if (!h.length) return null; return {id, pct: h[0].rm ? (h[h.length - 1].rm / h[0].rm - 1) * 100 : 0, n: h.length}; }).filter(Boolean);
  if (!ws.length) return `<section class="card">${head("Ta progression", 'trending-up', 'var(--pro)')}<p class="small mute" style="margin:0">Après ta première séance, tu verras ici chaque séance et combien tu es devenu plus fort.</p></section>`;
  const multi = st.filter(x => x.n > 1), avg = multi.length ? multi.reduce((s, x) => s + x.pct, 0) / multi.length : null;
  const list = ws.slice(-(U.wkAll ? 60 : 6)).reverse();
  return `<section class="card">
    ${head("Ta progression", 'trending-up', 'var(--pro)')}
    ${avg != null ? `<div class="row" style="gap:6px;align-items:baseline;margin-bottom:6px"><span style="font-size:32px;font-weight:900;color:${avg >= 0 ? 'var(--teal)' : 'var(--ora)'}">${avg >= 0 ? '+' : ''}${fmt(avg, 0)} %</span><span class="mute">Force moyenne depuis le début</span></div>` : ''}
    ${list.map(w => { const n = new Set((w.sets || []).map(x => x.ex)).size, up = wkUps(w); return `<div class="item" data-wk="${w.id}" role="button" tabindex="0">${tile('dumbbell', 'var(--vio)')}<div style="flex:1;min-width:0"><b>${fmtN("Séance du {n}", new Date(w.d).toLocaleDateString(LOC, {weekday: 'short', day: 'numeric', month: 'numeric'}))}</b><div class="small mute">${esc(w.title || "Musculation")}, ${fmtN("{n} exercices", n)}, ${fmtN("{n} séries", (w.sets || []).length)}, ${fmt(w.min || 0, 0)} min</div></div>${up ? `<b style="color:var(--teal);white-space:nowrap">${ic('trending-up', 'var(--teal)')} ${up}</b>` : ''}${ic('chevron-right', 'var(--mute)')}</div>`; }).join('')}
    ${ws.length > 6 && !U.wkAll ? `<button class="chip preset" style="--c:var(--ind);margin-top:8px" id="wkAll">${fmtN("Tout afficher ({n})", ws.length)}</button>` : ''}
    ${st.length ? `<details class="cimore" style="margin-top:10px"><summary>${ic('list')}Progrès par exercice</summary>${st.sort((a, b) => b.pct - a.pct).map(x => `<div class="item" data-prog="${x.id}" role="button" tabindex="0"><div style="flex:1"><b>${esc(DATA.ex[x.id].n)}</b><div class="small mute">${fmtN("{n} séances", x.n)}</div></div><b style="color:${x.pct >= 0 ? 'var(--teal)' : 'var(--ora)'}">${x.pct >= 0 ? '+' : ''}${fmt(x.pct, 0)} %</b>${ic('chevron-right', 'var(--mute)')}</div>`).join('')}</details>` : ''}
    <p class="small mute" style="margin-bottom:0">Force = charge maximale estimée pour 1 répétition à partir du poids et des répétitions.</p>
  </section>`;
}
/* Wie viele Übungen waren in dieser Einheit stärker als beim Mal davor? */
function wkUps(w) {
  const by = {}; for (const s of w.sets || []) if (s.w > 0 && s.r > 0) by[s.ex] = Math.max(by[s.ex] || 0, s.r === 1 ? s.w : s.w * (1 + s.r / 30));
  let n = 0; for (const id in by) { const h = exHistory(id), i = h.findIndex(x => dayKey(x.d) === dayKey(w.d)); if (i > 0 && by[id] > h[i - 1].rm + .01) n++; }
  return n ? fmtN("{n} plus fort", n) : '';
}
function runView() {
  const a = age(), max = a ? Math.round(208 - .7 * a) : null, wk = weekStart(Date.now());
  const runs = D.workouts.filter(w => w.kind === 'lauf'), week = runs.filter(r => r.d >= wk);
  const target = D.settings.runsPerWeek || 2, mins = D.settings.runMinutes || 30;
  const zones = [[1, .5, .6, "Très facile"], [2, .6, .7, "Fondamentale, on peut discuter"], [3, .7, .8, "Soutenu"], [4, .8, .9, "Dur, fractionné"], [5, .9, 1, "Maximal, court"]];
  const kmWeek = sum(week, 'km'), minWeek = sum(week, 'min'), kcalWeek = week.reduce((s, r) => s + burned(r), 0), gainWeek = sum(week, 'gain');
  const lastWeek = runs.filter(r => r.d >= wk - 7 * DAY && r.d < wk), lastMin = sum(lastWeek, 'min');
  RunGPS.poll();
  const live = RunGPS.st?.active;
  return `<section class="card">${head("Course à pied", 'footprints', 'var(--teal)', `<span class="small mute">${RunGPS.native() ? "GPS, même écran éteint" : 'GPS'}</span>`)}
      <button class="btn" style="--c:var(--teal);min-height:64px;font-size:19px" id="runGo">${ic(live ? 'activity' : 'play')}${live ? "Aller à la course en cours" : "Démarrer la course"}</button>
      <div class="two" style="gap:10px;margin-top:10px"><button class="btn ghost" style="--c:var(--teal)" id="addRun">${ic('pencil')}Manuel</button><button class="btn ghost" style="--c:var(--teal)" id="addTread">${ic('move-up-right')}Tapis de course</button></div>
      <p class="small mute" style="margin:8px 0 0">Mesure la distance, l'allure, les temps au kilomètre, le dénivelé et l'inclinaison. Les calories tiennent compte de l'allure et de l'inclinaison.</p>
    </section>
    ${runOverview()}
    ${lastMin ? `<p class="small mute" style="margin:-4px 4px 12px">${fmtN("Augmente ton temps de course par semaine de 10 % maximum environ : cette semaine jusqu'à env. {n} min.", fmt(lastMin * 1.1, 0))}</p>` : ''}
    ${runGoals()}
    <section class="card">${head("Plan de course cette semaine", 'list-checks', 'var(--teal)')}
      <b>${Math.min(week.length, target)} sur ${target} courses faites</b>
      ${Array.from({length: target}, (_, i) => { const done = i < week.length; return `<div class="goal" style="--c:var(--teal)"><span class="dot ${done ? 'ok' : ''}">${ic(done ? 'check' : 'footprints')}</span><div style="flex:1"><div class="row between"><b>Course ${i + 1}</b><span class="num">${mins} min</span></div><div class="small mute">${i === target - 1 && target > 2 ? "Un peu plus vite, zone 3 pendant 10 à 15 min." : "Facile, tu peux discuter en courant."}</div>${max ? `<div class="small" style="color:var(--teal);font-weight:900">Zone 2 : ${Math.round(max * .6)} à ${Math.round(max * .7)} bpm</div>` : ''}</div></div>`; }).join('')}
    </section>
    ${runRecords(runs)}
    ${runProgress()}
    ${runs.length ? `<section class="card">${head("Dernières courses", 'history', 'var(--teal)', runs.length > 8 ? `<button class="chip preset" style="--c:var(--teal)" id="runAll">${ic('list')}Tout ${runs.length}</button>` : '')}${runs.slice(-8).reverse().map(runItem).join('')}</section>` : ''}
    <section class="card">${head("Tes zones cardiaques", 'heart-pulse', 'var(--pro)')}
      ${max ? zones.map(z => `<div class="row" style="margin:8px 0"><b style="width:62px">Zone ${z[0]}</b><div style="flex:1">${bar(z[2], z[0] === 2 ? 'var(--teal)' : 'var(--pro)')}<div class="small mute">${z[3]}</div></div><b class="num small">${Math.round(max * z[1])} à ${Math.round(max * z[2])}</b></div>`).join('') + `<p class="small mute" style="margin-bottom:0">Estimé d'après ton âge (fréquence cardiaque max. environ ${max}).</p>` : "<p class=\"small mute\" style=\"margin:0\">Indique ton année de naissance dans les réglages pour calculer tes zones.</p>"}
    </section>`;
}
const paceText = p => { const m = Math.floor(p), s = Math.round((p - m) * 60); return `${m}:${pad2(s === 60 ? 0 : s)} min/km`; };

function body() {
  const w = lastW(), f = firstW();
  if (!w) return `<h2>Corps</h2>${emptyCard('scale', 'var(--teal)', "Pas encore de mesure", "Note ton poids et, si ta balance le permet, la masse grasse et la masse musculaire. Les tours comme le ventre ou le bras marchent aussi.", 'addW', "Noter une mesure")}`;
  const metrics = [['kg', "Poids", 'kg', '#16a896'], ['bf', "Masse grasse", '%', '#f8832f'], ['mu', "Muscles", 'kg', '#ec4c6a'], ['water', "Eau", '%', '#3d9cf0'], ['waist', "Abdos", 'cm', '#6166f5'], ['hip', "Hanches", 'cm', '#9d5cf0'], ['chest', "Pectoraux", 'cm', '#e2a400'], ['arm', "Bras", 'cm', '#16a896'], ['thigh', "Cuisse", 'cm', '#ec4c6a']].filter(m => m[0] === 'kg' || D.weights.filter(x => x[m[0]] != null).length >= 1);
  if (!metrics.find(x => x[0] === U.bodyMetric)) U.bodyMetric = 'kg';
  const m = metrics.find(x => x[0] === U.bodyMetric);
  const pts = D.weights.filter(x => x[m[0]] != null).map(x => [x.d, x[m[0]]]);
  const lastBf = lastBfEntry(), firstBf = D.weights.find(x => x.bf);
  const goal = D.profile?.goalKg, h = D.profile?.height;
  const latest = k => [...D.weights].reverse().find(x => x[k] != null)?.[k];
  const tiles = [["Masse grasse", lastBf ? fmt(lastBf.bf) + ' %' : '–'], ["Muscles", latest('mu') != null ? fmt(latest('mu')) + ' kg' : '–'], ["Masse grasse", lastBf ? fmt(lastBf.kg * lastBf.bf / 100) + ' kg' : '–'], ["Masse maigre", lastBf ? fmt(lastBf.kg * (1 - lastBf.bf / 100)) + ' kg' : '–'], ["Abdos", latest('waist') != null ? fmt(latest('waist')) + ' cm' : '–'], ['BMI', h ? fmt(w.kg / (h / 100) ** 2) : '–']];
  let changed = '';
  if (lastBf && firstBf && lastBf !== firstBf) {
    const fatNow = lastBf.kg * lastBf.bf / 100, fatThen = firstBf.kg * firstBf.bf / 100, dW = lastBf.kg - firstBf.kg;
    const rows = [["Poids", dW, 'kg', true], ["dont graisse", fatNow - fatThen, 'kg', true], ["dont masse maigre", (lastBf.kg - fatNow) - (firstBf.kg - fatThen), 'kg', false]];
    changed = `<section class="card">${head("Ce qui a changé", 'scan-line', 'var(--ind)')}
      ${rows.map(r => { const good = r[3] ? r[1] <= 0 : r[1] >= 0; return `<div class="row between" style="margin:8px 0"><span>${r[0]}</span><b class="num" style="color:${good ? 'var(--teal)' : 'var(--ora)'}">${r[1] > 0 ? '+' : ''}${fmt(r[1])} ${r[2]}</b></div>`; }).join('')}
      ${dW < -0.5 ? `<p class="small mute" style="margin-bottom:0">Environ ${Math.round(Math.min(Math.max((fatNow - fatThen) / dW, 0), 1.5) * 100)} % de la perte est de la graisse. Les protéines et la musculation aident à garder les muscles.</p>` : ''}
      <p class="small mute" style="margin-bottom:0">Depuis ${fdate(firstBf.d)}. Les balances avec masse grasse varient, regarde la tendance.</p></section>`;
  }
  return `<h2>Corps</h2>
  <section class="card">
    <div class="row between" style="align-items:flex-start">
      <div><div class="small mute">Actuel</div><div class="big">${fmt(toU(w.kg, 'kg'))}<small data-nounit>${uName('kg')}</small></div><div class="small mute">${fdate(w.d)}</div></div>
      <div style="text-align:right"><div class="small mute">Depuis le début</div><div style="font-size:22px;font-weight:900;color:${w.kg <= f.kg ? 'var(--teal)' : 'var(--ora)'}">${w.kg - f.kg > 0 ? '+' : ''}${fmt(w.kg - f.kg)} kg</div>${goal ? `<div class="small mute">${w.kg > goal ? `Encore ${fmt(w.kg - goal)} kg jusqu'à l'objectif` : "Objectif atteint"}</div>` : ''}</div>
    </div>
    ${goal && f.kg > goal ? `<div style="margin-top:10px">${bar((f.kg - w.kg) / (f.kg - goal), 'var(--teal)')}<div class="row between small mute" style="margin-top:4px"><span>${fmt(f.kg)} kg</span><span>Objectif ${fmt(goal)} kg</span></div></div>` : ''}
    <div class="two" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:14px">
      ${tiles.map(t => `<div style="background:var(--soft);border-radius:12px;padding:8px;text-align:center"><div class="small mute">${t[0]}</div><b class="num">${t[1]}</b></div>`).join('')}
    </div>
    ${h ? (() => { const b = bmiOf(w.kg), c = bmiCat(b), gb = goal ? bmiOf(goal) : null; return `<div style="margin-top:14px"><div class="row between"><b>BMI ${fmt(b, 1)}</b><b style="color:${c[1]}">${c[0]}</b></div>${bmiBar(b)}<div class="row between small mute"><span>18,5</span><span>25</span><span>30</span><span>35</span></div><p class="small mute" style="margin:6px 0 0">${gb ? `Avec ton poids cible : IMC ${fmt(gb, 1)} (${bmiCat(gb)[0]}). ` : ''}L'IMC ne tient pas compte des muscles. Avec beaucoup de masse musculaire, la masse grasse et le tour de taille sont plus parlants.</p></div>`; })() : `<p class="small mute" style="margin:12px 0 0">Indique ta taille dans les réglages pour voir ton IMC ici.</p>`}
  </section>
  ${tempoCard()}
  ${changed}
  <section class="card">
    <div class="chips" style="margin-bottom:12px">${metrics.map(x => `<button class="chip" style="--c:${x[3]};border:0;min-height:36px;${x[0] === U.bodyMetric ? `background:${x[3]};color:#fff` : ''}" data-metric="${x[0]}">${x[1]}</button>`).join('')}</div>
    ${pts.length >= 2 ? `${m[0] === 'kg' ? doseBar() : ''}<div style="color:var(--ink)">${m[0] === 'kg' ? trendChart(m[3]) : lineChart(pts, m[3], {h: 150, dots: true})}</div>
    <div class="row between small mute" style="margin-top:6px"><span>${fdate(pts[0][0])}</span><span>${m[0] === 'kg' ? "Points : mesures, ligne : tendance" : `${m[1]} in ${m[2]}`}</span><span>${fdate(pts[pts.length - 1][0])}</span></div>` : `<p class="small mute" style="margin:0">À partir de 2 mesures, tu verras l'évolution ici.</p>`}
  </section>
  <button class="btn" style="--c:var(--teal)" id="addW">${ic('plus')}Noter une mesure</button>
  <section class="card" style="margin-top:16px">${head("Toutes les mesures", 'history', 'var(--teal)')}
    ${[...D.weights].reverse().slice(0, 40).map(x => `<div class="item" data-wedit="${x.id}" role="button" tabindex="0"><div style="flex:1"><b>${fdate(x.d)}</b><div class="small mute">${[x.bf != null ? `${fmt(x.bf)} % de graisse` : '', x.mu != null ? `${fmt(x.mu)} kg de muscles` : '', x.waist != null ? `Abdos ${fmt(x.waist)} cm` : ''].filter(Boolean).join(', ') || "Poids seulement"}</div></div><b class="num">${fmt(x.kg)} kg</b></div>`).join('')}
    <p class="small mute" style="margin-bottom:0">Touche pour modifier ou supprimer.</p>
  </section>
  ${photosCard()}`;
}

function food() {
  const off = U.foodDay, foods = todayFoods(off), g = macroGoals(), sport = burnedDay(off), goal = kcalGoal(off);
  const p = sum(foods, 'p'), kc = sum(foods, 'kcal'), cb = sum(foods, 'c'), ft = sum(foods, 'f');
  const meals = ["Petit-déjeuner", "Déjeuner", "Dîner", "Collation"];
  const tot = p * 4 + cb * 4 + ft * 9 || 1;
  const label = off === 0 ? "Aujourd'hui" : off === -1 ? "Hier" : fdate(dayStart(Date.now()) + off * DAY);
  return `<h2>Alimentation</h2>
  <div class="daynav"><button class="iconbtn" data-fday="-1" aria-label="Jour précédent">${ic('chevron-left')}</button><b>${label}</b><button class="iconbtn" data-fday="1" aria-label="Jour suivant" ${off >= 0 ? 'disabled style="opacity:.35"' : ''}>${ic('chevron-right')}</button></div>
  <section class="card">
    <div class="row" style="gap:18px">
      ${ring(kc / goal, '#f8832f', 124, 14, `<b class="num" style="font-size:28px">${fmt(kc, 0)}</b><div class="small mute">kcal</div>`)}
      <div class="col" style="gap:8px"><div><div class="small mute">Objectif</div><b class="num">${fmt(goal, 0)} kcal</b>${sport && D.settings.addSport ? `<div class="small mute">${g.kcal} + ${fmt(sport, 0)} Sport</div>` : ''}</div><div><div class="small mute">${kc > goal ? "Au-dessus" : "Reste"}</div><b class="num">${fmt(Math.abs(goal - kc), 0)} kcal</b></div><div><div class="small mute">Brûlé</div><b class="num" style="color:var(--ora)">${ic('flame', 'var(--ora)')} ${fmt(sport, 0)} kcal</b></div></div>
    </div>
    <div class="row" style="justify-content:space-around;margin-top:16px">
      ${[["Protéines", p, g.p, '#ec4c6a'], ["Gluc.", cb, g.c, '#f6ad1f'], ["Lipides", ft, g.f, '#3d9cf0']].map(m => `<div style="text-align:center">${ring(m[2] ? m[1] / m[2] : 0, m[3], 62, 8, `<b class="num" style="font-size:16px">${fmt(m[1], 0)}</b>`)}<div class="small" style="font-weight:900;margin-top:4px">${m[0]}</div><div class="small mute">sur ${m[2]} g</div></div>`).join('')}
    </div>
    ${foods.length ? `<div class="row" style="gap:2px;height:10px;border-radius:9px;overflow:hidden;margin-top:14px">${[[p * 4, '#ec4c6a'], [cb * 4, '#f6ad1f'], [ft * 9, '#3d9cf0']].map(x => `<span style="height:100%;width:${x[0] / tot * 100}%;background:${x[1]}"></span>`).join('')}</div>` : ''}
  </section>
  ${!WEB && !aiReady() && !D.settings.aiHintOff ? `<div class="gbox" style="--c:var(--vio);margin:0 0 12px">${ic('sparkles')}<span><b>La photo et le chat nécessitent ta propre clé API.</b> Le plus simple, c'est gratuit avec Google Gemini : crée une clé sur aistudio.google.com/apikey et colle-la sous « Connecter l'IA ». Sans clé : utilise « Réponse IA » et colle la réponse de Claude, ChatGPT ou Gemini.<span class="row" style="gap:8px;margin-top:8px"><button class="chip preset" style="--c:var(--vio)" id="aiHintGo">${ic('plug-zap')}Connecter l'IA</button><button class="chip preset" style="--c:var(--mute)" id="aiHintOff">Masquer</button></span></span></div>` : ''}
  <div class="tiles" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">
    ${[["Photo", 'camera', 'var(--ora)', 'photo'], ["Scan", 'scan-barcode', 'var(--ind)', 'scan'], ["Favoris", 'star', 'var(--carb)', 'favs'], ["Chat", 'message-circle', 'var(--vio)', 'chat'], ["Réponse IA", 'clipboard-paste', 'var(--pro)', 'paste'], ["Manuel", 'pencil', 'var(--teal)', 'manual']].map(x => `<button class="tile" style="--c:${x[2]};font-size:12px" data-add="${x[3]}">${ic(x[1])}${x[0]}</button>`).join('')}
  </div>
  ${foods.length ? meals.map(ml => { const items = foods.filter(f => f.meal === ml); if (!items.length) return ''; return `<section class="card"><div class="row between" style="margin-bottom:6px"><h3>${ml}</h3><b class="mute num">${fmt(sum(items, 'kcal'), 0)} kcal</b></div><div>${items.map(f => `<div class="item" data-fedit="${f.id}" role="button" tabindex="0">${tile(D.favs.some(x => x.n === f.n) ? 'star' : 'utensils', 'var(--ora)')}<div style="flex:1"><b>${esc(f.n)}</b><div class="small">${f.g ? `<span class="mute">${fmt(f.g, 0)} g</span> ` : ''}<b style="color:var(--pro)">E</b> <span class="mute">${fmt(f.p, 0)}</span> <b style="color:var(--carb)">K</b> <span class="mute">${fmt(f.c, 0)}</span> <b style="color:var(--fat)">F</b> <span class="mute">${fmt(f.f, 0)}</span></div></div><b class="num">${fmt(f.kcal, 0)} kcal</b></div>`).join('')}</div></section>`; }).join('') : `<section class="card empty"><p style="margin:0">Rien de noté pour l'instant. Touche Photo, Scan, Chat, Réponse IA ou Manuel en haut.</p></section>`}`;
}

/* ---------- Training läuft ---------- */
function sessionView() {
  const s = D.session;
  const done = s.ex.reduce((n, e) => n + e.sets.filter(x => x.done).length, 0), total = s.ex.reduce((n, e) => n + (e.skipped ? e.sets.filter(x => x.done).length : e.sets.length), 0) || 1;
  return `<div class="row between" style="margin:6px 0 12px;gap:8px"><button class="btn ghost" style="width:auto;--c:var(--pro);padding:10px 14px" id="quitW">Annuler</button><b style="text-align:center">${esc(s.title)}</b><button class="btn" style="width:auto;--c:var(--teal);padding:10px 14px" id="finishW">Terminé</button></div>
  <section class="card"><div class="row between"><div><div class="small mute">Durée</div><div class="big" id="clock">00:00</div></div><div style="text-align:right"><div class="small mute">séries</div><div class="big">${done} / ${total}</div></div></div><div style="margin-top:10px">${bar(done / total, 'var(--vio)')}</div>
  <div class="small mute" style="margin-top:10px">${ic('flame', 'var(--ora)')} D'abord ${WARMUP} min d'échauffement léger et une série légère avant les exercices lourds.</div></section>
  ${s.ex.map((e, ei) => { const ex = DATA.ex[e.id], pl = plannedFor(e.id, e.sets.length); if (e.skipped) return `<section class="card skipped"><div class="row" style="align-items:center;gap:10px">${tile('skip-forward', 'var(--mute)')}<div style="flex:1"><b>${esc(ex.n)}</b><div class="small mute">Sauté aujourd'hui</div></div><button class="chip preset" style="--c:var(--vio)" data-unskip="${ei}">${ic('undo-2')}Le faire quand même</button></div></section>`; return `<section class="card">
    <div class="row" style="align-items:flex-start">${figCanvas(e.id, 52)}<div style="flex:1"><b>${esc(ex.n)}</b><div class="small mute">${esc(ex.eq)}, ${pl.sets} × ${pl.r[0]} à ${pl.r[1]} rép.</div></div>${muscleFig(primaryOf(e.id), 46)}</div>
    <div class="chips" style="margin-top:8px"><button class="chip preset" style="--c:var(--vio)" data-ex="${e.id}">${ic('circle-play')}Comment faire</button>${alternatives(e.id).length ? `<button class="chip preset" style="--c:var(--ind)" data-swap="${ei}">${ic('arrow-left-right')}Remplacer</button>` : ''}${e.sets.some(x => x.done) ? '' : `<button class="chip preset" style="--c:var(--ora)" data-busy="${ei}">${ic('user-x')}Occupé</button><button class="chip preset" style="--c:var(--pro)" data-rmex="${ei}">${ic('trash-2')}Retirer</button>`}</div>
    <div class="small" style="margin-top:8px;color:var(--mute)">${ic('lightbulb', 'var(--carb)')} ${esc(e.hint)}</div>
    ${D.train.note?.[e.id] ? `<div class="small" style="margin-top:6px;font-weight:800;color:var(--ind)">${ic('sticky-note', 'var(--ind)')} ${esc(D.train.note[e.id])}</div>` : ''}
    ${(() => { const nx = e.sets.find(x => !x.done) || e.sets[e.sets.length - 1], p = plates(e.id, nx?.w); return p ? `<div class="small" style="margin-top:6px;font-weight:800;color:var(--pro)">${ic('disc', 'var(--pro)')} ${p}</div>` : ''; })()}
    ${D.train.warmup && warmupSets(e.id, e.sets[0]?.w).length ? `<div class="small" style="margin-top:6px;color:var(--ora);font-weight:800">${ic('flame', 'var(--ora)')} Échauffement : ${warmupSets(e.id, e.sets[0].w).map(w => `${w.r} × ${fmt(w.w)} kg`).join(", puis ")}</div>` : ''}
    ${e.sets.map((st, si) => `<div class="set ${st.done ? 'done' : ''} ${D.train.rir ? 'rir' : ''}"><span class="n">${si + 1}</span><input aria-label="${IMP() ? 'lb' : 'kg'}" inputmode="decimal" value="${fmt(toU(st.w, 'kg'), IMP() ? 1 : 2)}" data-w="${ei}-${si}"><input aria-label="Répétitions" inputmode="numeric" value="${st.r}" data-r="${ei}-${si}">${D.train.rir ? `<input aria-label="répétitions restantes" inputmode="numeric" placeholder="–" value="${st.rir ?? ''}" data-rir="${ei}-${si}">` : ''}<button class="ck" data-ck="${ei}-${si}" aria-label="Valider la série">${ic('check')}</button></div>`).join('')}
    <div class="set ${D.train.rir ? 'rir' : ''} small mute" style="margin-top:2px;text-align:center"><span></span><span>${perHand(ex) ? "kg/main" : 'kg'}</span><span>rép.</span>${D.train.rir ? "<span>restantes</span>" : ''}<span></span></div>
    <div class="row" style="gap:8px;margin-top:6px"><button class="chip preset" style="--c:var(--teal)" data-addset="${ei}">${ic('plus')}Série</button>${e.sets.length > 1 ? `<button class="chip preset" style="--c:var(--mute)" data-delset="${ei}">${ic('minus')}Série</button>` : ''}</div>
  </section>`; }).join('')}
  <button class="btn ghost" style="--c:var(--vio)" id="addEx">${ic('plus')}Ajouter un exercice</button>
  <p class="small mute" style="text-align:center;margin:8px 0 0">Ce que tu modifies ici (exercices, séries, échanges), tu peux l'enregistrer à la fin dans le programme pour la prochaine fois.</p>
  <div style="height:100px"></div>`;
}
function startSession(dayIdx, custom) {
  const day = custom || plan()[dayIdx % plan().length];
  D.session = {deload: deloadState().on, planIndex: custom ? -1 : dayIdx % plan().length, custom: !!custom, title: (custom ? custom.title : day.t) + (deloadState().on ? " (léger)" : ''), start: Date.now(), rest: null, ex: day.ex.filter(e => DATA.ex[e.id]).map(({id, sets}) => makeSessionEx(id, sets)),
    modKey: custom?.libId ? 'lib:' + custom.libId : custom ? modKey(true) : modKey(false, dayIdx % plan().length), base: day.ex.filter(e => DATA.ex[e.id]).map(({id, sets}) => ({id, sets}))};
  Native.askNotify();
  commit(); $('#screen').scrollTop = 0;
}
function makeSessionEx(id, sets) {
  const dl = deloadState().on; if (dl) sets = deloadSets(sets);
  const s = suggest(id, sets), pl = plannedFor(id, sets);
  if (dl) { if (s.w) s.w = deloadW(id, s.w); s.text = `Semaine plus légère : ${s.w ? fmt(s.w) + ' kg, ' : ''}moins de séries, garde 3 à 4 rép. en réserve.`; }
  return {id, hint: s.text, sets: Array.from({length: pl.sets}, () => ({w: s.w || 0, r: pl.r[0], done: false}))};
}


/* ---------- Blätter ---------- */
function sheet(html, opts = {}) {
  stopCamera();
  const was = !!$('#sbg');
  $('#overlay').innerHTML = `<div class="sheet-bg${was ? ' still' : ''}" id="sbg"><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div></div>`;
  U.sheetLocked = !!opts.lock;
  icons();
  $('#sbg').addEventListener('click', e => { if ((e.target.id === 'sbg' && !U.sheetLocked) || e.target.closest('[data-close]')) closeSheet(); });
  sheetDrag($('#sbg .sheet'));
}
/* Fenster nach unten wegwischen: oben am Griff oder wenn der Inhalt ganz oben ist */
function sheetDrag(el) {
  if (!el) return;
  let y0 = 0, dy = 0, t0 = 0, on = false;
  el.addEventListener('touchstart', e => {
    if (U.sheetLocked || e.touches.length > 1) return;
    const grab = e.target.closest('.grab'), tag = e.target.tagName;
    if (!grab && (el.scrollTop > 0 || /INPUT|TEXTAREA|SELECT/.test(tag))) return;
    y0 = e.touches[0].clientY; dy = 0; t0 = Date.now(); on = true;
  }, {passive: true});
  el.addEventListener('touchmove', e => {
    if (!on) return;
    dy = e.touches[0].clientY - y0;
    if (dy <= 0) { el.style.transform = ''; return; }
    if (el.scrollTop > 0 && !e.target.closest('.grab')) { on = false; el.style.transform = ''; return; }
    el.style.transition = 'none'; el.style.transform = `translateY(${dy}px)`;
    const bg = el.parentElement; if (bg) bg.style.backgroundColor = `rgba(0,0,0,${Math.max(.44 - dy / 900, .05)})`;
  }, {passive: true});
  el.addEventListener('touchend', () => {
    if (!on) return; on = false;
    const v = dy / Math.max(Date.now() - t0, 1), bg = el.parentElement;
    if (dy > 120 || (dy > 40 && v > .6)) { closeSheet(); return; }
    el.style.transition = 'transform .38s cubic-bezier(.32,.72,0,1)'; el.style.transform = '';
    if (bg) { bg.style.transition = 'background-color .3s'; bg.style.backgroundColor = ''; }
  });
}
const sheetOpen = () => !!$('#sbg');
function closeSheet() {
  stopCamera();
  const ov = $('#overlay'), bg = ov.firstElementChild;
  /* Die alte Ansicht gleitet als Kopie nach unten weg, der Zustand ist aber sofort wieder frei */
  if (bg && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ghost = document.createElement('div'); ghost.className = 'sheet-ghost'; ghost.setAttribute('aria-hidden', 'true');
    const sh = bg.querySelector('.sheet'); if (sh && sh.style.transform) { sh.style.setProperty('--from', sh.style.transform); sh.style.transform = ''; sh.style.transition = ''; }
    ghost.appendChild(bg); document.body.appendChild(ghost);
    bg.removeAttribute('id'); bg.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
    setTimeout(() => ghost.remove(), 320);
  }
  ov.innerHTML = ''; U.sheetLocked = false;
}
function confirmSheet(text, okLabel, cb, col = 'var(--pro)') {
  sheet(`<h2 class="sh">${esc(text)}</h2><button class="btn" style="--c:${col}" id="cfOk">${okLabel}</button><button class="btn ghost" style="margin-top:10px" data-close>Annuler</button>`);
  $('#cfOk').onclick = () => { closeSheet(); cb(); };
}
const fieldHtml = f => {
  const id = 'f_' + f.id;
  if (f.type === 'select') return `<label class="f" for="${id}">${f.l}<select id="${id}">${f.options.map(o => `<option value="${esc(o[0])}" ${String(o[0]) === String(f.v) ? 'selected' : ''}>${esc(o[1])}</option>`).join('')}</select></label>`;
  if (f.type === 'datetime') return `<label class="f" for="${id}">${f.l}<input id="${id}" type="datetime-local" value="${toLocalInput(f.v ?? Date.now())}"></label>`;
  if (f.type === 'date') return `<label class="f" for="${id}">${f.l}<input id="${id}" type="date" value="${toDateInput(f.v ?? Date.now())}"></label>`;
  if (f.type === 'text' || f.type === 'password') return `<label class="f" for="${id}">${f.l}<input id="${id}" class="wide" type="${f.type}" ${f.type === 'password' ? 'autocomplete="off" autocapitalize="off" spellcheck="false"' : ''} value="${esc(f.v ?? '')}" placeholder="${esc(f.ph ?? '')}"></label>`;
  if (f.type === 'toggle') return `<label class="f" for="${id}">${f.l}<input id="${id}" type="checkbox" class="sw" ${f.v ? 'checked' : ''}></label>`;
  if (f.type === 'html') return f.html;
  const cv = f.u && UCONV[f.u] && IMP(), v = cv && f.v != null && f.v !== '' ? Math.round(toU(+f.v, f.u) * 10) / 10 : f.v;
  return `<label class="f" for="${id}">${f.l}<span class="row" style="gap:6px"><input id="${id}" type="text" inputmode="decimal" value="${v == null ? '' : esc(String(v).replace('.', DEC))}" placeholder="${esc(f.ph ?? '')}">${f.u ? `<span class="small mute" style="min-width:22px" data-nounit>${cv ? uName(f.u) : f.u}</span>` : ''}</span></label>`;
};
const readField = f => {
  if (f.type === 'html') return undefined;
  const el = $('#f_' + f.id); if (!el) return undefined;
  if (f.type === 'toggle') return el.checked;
  if (['text', 'password', 'select'].includes(f.type)) return el.value.trim();
  if (f.type === 'datetime' || f.type === 'date') { const t = f.type === 'date' ? new Date(el.value + 'T12:00').getTime() : new Date(el.value).getTime(); return isNaN(t) ? Date.now() : t; }
  const v = num(el.value);
  return f.u && UCONV[f.u] && IMP() && v ? fromU(v, f.u) : v;
};
function formSheet({title, fields, onSave, col = 'var(--ind)', extra = '', onDelete, saveLabel = "Enregistrer", top = ''}) {
  sheet(`<h2 class="sh">${title}</h2>${top}${fields.map(fieldHtml).join('')}${extra}<button class="btn" style="--c:${col}" id="saveF">${ic('check')}${saveLabel}</button>${onDelete ? `<button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="delF">${ic('trash-2')}Supprimer</button>` : ''}`);
  $('#saveF').onclick = () => { const v = Object.fromEntries(fields.map(f => [f.id, readField(f)])); if (onSave(v) === false) return; closeSheet(); commit(); };
  if (onDelete) $('#delF').onclick = () => confirmSheet("Vraiment supprimer ?", "Supprimer", () => { onDelete(); commit(); });
}
const sortBy = k => D[k].sort((a, b) => a.d - b.d);

/* Einrichtung */
const LANGS = [['de', 'Deutsch', '🇩🇪'], ['en', 'English', '🇬🇧'], ['fr', 'Français', '🇫🇷'], ['es', 'Español', '🇪🇸'], ['ru', 'Русский', '🇷🇺'], ['ar', 'العربية', '🇸🇦'], ['zh', '中文', '🇨🇳'], ['ary', 'Darija', '<svg viewBox="0 0 30 20" width="1.3em" height="0.87em" style="border-radius:3px;vertical-align:-0.1em;display:inline-block" aria-hidden="true"><rect width="30" height="9" fill="#c1272d"/><rect y="9" width="30" height="2" fill="#fff"/><rect y="11" width="30" height="9" fill="#00843d"/><path d="M10.6 8.4A4.4 4.4 0 0 0 19.4 8.4A5.3 5.3 0 0 1 10.6 8.4Z" fill="#fcd116"/><g fill="#fff"><polygon points="8.40,4.00 8.68,4.81 9.54,4.83 8.86,5.35 9.11,6.17 8.40,5.68 7.69,6.17 7.94,5.35 7.26,4.83 8.12,4.81"/><polygon points="11.50,2.00 11.78,2.81 12.64,2.83 11.96,3.35 12.21,4.17 11.50,3.68 10.79,4.17 11.04,3.35 10.36,2.83 11.22,2.81"/><polygon points="15.00,1.30 15.28,2.11 16.14,2.13 15.46,2.65 15.71,3.47 15.00,2.98 14.29,3.47 14.54,2.65 13.86,2.13 14.72,2.11"/><polygon points="18.50,2.00 18.78,2.81 19.64,2.83 18.96,3.35 19.21,4.17 18.50,3.68 17.79,4.17 18.04,3.35 17.36,2.83 18.22,2.81"/><polygon points="21.60,4.00 21.88,4.81 22.74,4.83 22.06,5.35 22.31,6.17 21.60,5.68 20.89,6.17 21.14,5.35 20.46,4.83 21.32,4.81"/></g></svg>']];
const AVAILABLE_LANGS = window.__LANGS || ['de'];
const langChosen = () => { try { return !!localStorage.getItem('openreta.lang'); } catch (e) { return true; } };
function setLang(code) { try { localStorage.setItem('openreta.lang', code); } catch (e) {} if (code !== LANG) { save(); location.reload(); return true; } return false; }
const unitGuess = () => { try { return localStorage.getItem(UNITS_KEY) || (/^en-(US|LR|MM)/i.test(navigator.language || '') ? 'imp' : 'met'); } catch (e) { return 'met'; } };
function setUnits(u) { D.settings.units = u; try { localStorage.setItem(UNITS_KEY, u); } catch (e) {} save(); unitWatch(); }
const unitPick = () => { const u = D.settings.units || unitGuess(); return `<div class="small mute" style="font-weight:900;margin:0 0 6px;text-align:center">Unités de mesure</div><div class="upick" role="group" aria-label="Unités de mesure">${[['met', "Métrique", 'kg, cm, km'], ['imp', "Impérial", 'lb, in, mi']].map(([k, l, d]) => `<button type="button" data-units="${k}" aria-pressed="${u === k}" data-nounit><b>${l}</b><small>${d}</small></button>`).join('')}</div>`; };
document.addEventListener('click', e => { const b = e.target.closest('[data-units]'); if (!b) return; setUnits(b.dataset.units); document.querySelectorAll('[data-units]').forEach(x => x.setAttribute('aria-pressed', x.dataset.units === b.dataset.units)); Native.vibrate(12); if ($('#obSave')) onboarding(); else if (!sheetOpen()) render(); });
function langSheet(then) {
  if (!D.settings.units) { D.settings.units = unitGuess(); try { localStorage.setItem(UNITS_KEY, D.settings.units); } catch (e) {} }
  sheet(`<div style="display:flex;justify-content:center">${logoSVG(64)}</div><h2 class="sh" style="text-align:center;margin:10px 0 12px">Langue et unités</h2>
    ${unitPick()}<div class="small mute" style="font-weight:900;margin:14px 0 6px;text-align:center">Langue</div>
    <div class="langs">${LANGS.filter(l => AVAILABLE_LANGS.includes(l[0])).map(l => `<button data-lang="${l[0]}" aria-pressed="${l[0] === LANG}"><span>${l[2]}</span><b>${l[1]}</b></button>`).join('')}</div>`, {lock: !!then});
  document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { if (!setLang(b.dataset.lang)) { closeSheet(); if (then) then(); } });
}
const startOnboarding = () => langChosen() ? onboarding() : langSheet(onboarding);
function onboarding() {
  sheet(`<div style="display:flex;justify-content:center;margin-top:4px">${logoSVG(84)}</div><h2 class="sh" style="text-align:center;margin-bottom:0">Bienvenue dans OpenReta</h2><p class="small mute" style="text-align:center;margin:2px 0 10px">Injections, repas, entraînement et corps au même endroit</p>
  <p class="mute" style="margin-top:-6px">Quelques infos pour que les objectifs, les charges de départ et les zones cardiaques te correspondent. Tout reste sur ton téléphone.</p>
  ${unitPick()}<div style="height:12px"></div>
  ${[{id: 'nm', l: "Prénom (facultatif)", type: 'text', ph: "Comment l'appli doit-elle t'appeler ?"}, {id: 'by', l: "Année de naissance", ph: "p. ex. 1994"}, {id: 'sex', l: "Sexe", type: 'select', v: 'm', options: [['m', "Homme"], ['w', "Femme"]]}, {id: 'h', l: "Taille", u: 'cm', ph: IMP() ? '70' : '180'}, {id: 'kg', l: "Poids aujourd'hui", u: 'kg', ph: IMP() ? '200' : '90'}, {id: 'bf', l: "Masse grasse (facultatif)", u: '%'}, {id: 'mu', l: "Masse musculaire (facultatif)", u: 'kg'}, {id: 'goal', l: "Poids cible (facultatif)", u: 'kg'}].map(fieldHtml).join('')}
  <button class="btn" id="obSave">${ic('check')}C'est parti</button>
  <button class="btn ghost" style="margin-top:10px;--c:var(--mute)" id="obSkip">${ic('skip-forward')}Passer, remplir plus tard</button>
  <button class="btn ghost" style="margin-top:10px" id="obImport">${ic('upload')}Charger une sauvegarde</button>
  <p class="small mute">L'appli ne fait aucune recommandation de dose. Les valeurs comme le principe actif dans le corps sont des estimations.</p>`, {lock: true});
  $('#obSave').onclick = () => {
    const by = num($('#f_by').value), sex = $('#f_sex').value, h = fromU(num($('#f_h').value), 'cm'), kg = fromU(num($('#f_kg').value), 'kg'), bf = num($('#f_bf').value), goal = fromU(num($('#f_goal').value), 'kg'), mu = fromU(num($('#f_mu').value), 'kg'), nm = $('#f_nm').value.trim().slice(0, 30);
    if (!kg) { toast("Indique ton poids ou touche « Passer »."); return; }
    D.profile = {name: nm || undefined, birthYear: by || 0, sex, height: h || 0, goalKg: goal || 0};
    D.weights.push({id: uid(), d: Date.now(), kg, bf: bf || undefined, mu: mu || undefined});
    const sg = suggestGoals(kg, h, age(), sex); D.goals.kcal = sg.kcal; D.goals.p = sg.p;
    D.settings.ciAsked = dayKey(Date.now());
    closeSheet(); commit(); Native.askNotify();
    toast(`Objectif du jour : ${sg.kcal} kcal et ${sg.p} g de protéines. Modifiable dans les réglages.`);
    setTimeout(() => consentSheet(welcomeChoice), 350);
  };
  $('#obImport').onclick = importData;
  /* Ohne Angaben starten: nur die Bestätigung (18+, keine Beratung) bleibt Pflicht */
  $('#obSkip').onclick = () => {
    D.profile = {name: $('#f_nm').value.trim().slice(0, 30) || undefined, birthYear: 0, sex: $('#f_sex').value || 'm', height: 0, goalKg: 0, skipped: 1};
    D.settings.ciAsked = dayKey(Date.now());
    closeSheet(); commit(); Native.askNotify();
    setTimeout(() => consentSheet(welcomeChoice), 350);
  };
}

/* Einstellungen */
function settingsSheet() {
  const p = D.profile || {}, s = D.settings, g = D.goals;
  const fields = [
    {type: 'html', html: `<button class="gstart" id="openGuide" style="margin-bottom:6px"><span class="stepico" style="--c:var(--teal);width:46px;height:46px">${ic('graduation-cap')}</span><div><b>Guide débutant</b><span>Reconstitution, injection, premières semaines, signaux d'alerte</span></div>${ic('chevron-right')}</button><button class="gstart" id="openTour" style="margin-bottom:6px"><span class="stepico" style="--c:var(--ind);width:46px;height:46px">${ic('map')}</span><div><b>Visite de l'appli</b><span>Toutes les sections en 6 cartes</span></div>${ic('chevron-right')}</button><button class="gstart" id="openBackup" style="margin-bottom:6px;--teal:#3d9cf0"><span class="stepico" style="--c:var(--fat);width:46px;height:46px">${ic('cloud')}</span><div><b>Sauvegarder mes données</b><span>${D.settings.bkLast ? bkWhen(D.settings.bkLast, 'z') : "Jamais sauvegardé"}${Backup.supported() && Backup.status().linked ? ", automatique activé" : ''}</span></div>${ic('chevron-right')}</button><button class="gstart" id="openReport" style="margin-bottom:6px;--teal:#6166f5"><span class="stepico" style="--c:var(--ind);width:46px;height:46px">${ic('file-heart')}</span><div><b>Rapport (PDF)</b><span>Injections, poids et ressenti à emporter</span></div>${ic('chevron-right')}</button>`},
    {type: 'html', html: `<button class="gstart" id="openLang" style="margin-bottom:6px;--teal:#9d5cf0"><span class="stepico" style="--c:var(--vio);width:46px;height:46px">${ic('languages')}</span><div><b>Langue et unités</b><span>${LANGS.find(l => l[0] === LANG)?.[2] || ''} ${LANGS.find(l => l[0] === LANG)?.[1] || ''}, ${IMP() ? "Impérial" : "Métrique"}</span></div>${ic('chevron-right')}</button>`},
    {type: 'html', html: "<div class=\"section-title\">Profil</div>"},
    {id: 'nm', l: "Prénom", type: 'text', v: p.name || ''}, {id: 'by', l: "Année de naissance", v: p.birthYear || ''}, {id: 'sex', l: "Sexe", type: 'select', v: p.sex || 'm', options: [['m', "Homme"], ['w', "Femme"]]},
    {id: 'h', l: "Taille", u: 'cm', v: p.height || ''}, {id: 'goal', l: "Poids cible", u: 'kg', v: p.goalKg || ''},
    {type: 'html', html: "<div class=\"section-title\">Objectifs du jour</div>"},
    {id: 'kcal', l: "Calories", u: 'kcal', v: g.kcal}, {id: 'addSport', l: "Ajouter les calories du sport à l'objectif", type: 'toggle', v: D.settings.addSport}, {id: 'stepsKcal', l: "Compter les pas de Health", type: 'toggle', v: D.settings.stepsKcal !== false}, {id: 'stepBase', l: "Pas du quotidien sans calories en plus", u: "Pas", v: stepBase()}, {id: 'checkin', l: "Check-in quotidien à l'ouverture", type: 'toggle', v: D.settings.checkin !== false}, {id: 'photoRemind', l: "Rappel photo du mois", type: 'toggle', v: D.settings.photoRemind !== false}, {id: 'p', l: "Protéines", u: 'g', v: g.p}, {id: 'c', l: "Glucides (0 = auto)", u: 'g', v: g.c}, {id: 'f', l: "Lipides (0 = auto)", u: 'g', v: g.f},
    {type: 'html', html: `<button class="btn ghost" style="--c:var(--ora);margin-bottom:10px" id="goalSuggest">${ic('wand-sparkles')}Calculer une suggestion</button>`},
    {type: 'html', html: "<div class=\"section-title\">Injection</div>"},
    {id: 'half', l: multiCmp() || usedCmps()[0] !== 'reta' && usedCmps().length ? "Demi-vie Reta" : "Demi-vie", u: "jours", v: s.half}, ...usedCmps().filter(k => k !== 'reta').map(k => ({id: 'half_' + k, l: fmtN("Demi-vie {n}", CMPS[k].s), u: "jours", v: cmpHalf(k) || '', ph: CMPS[k].short ? "court, pas de courbe" : 'unbekannt'})), {id: 'interval', l: "Intervalle", u: "jours", v: s.interval},
    ...(IS_APP ? [{id: 'remind', l: "Rappel", type: 'toggle', v: s.remind}, {id: 'hour', l: "Heure du rappel", type: 'select', v: s.remindHour, options: Array.from({length: 18}, (_, i) => [i + 5, `${pad2(i + 5)} h`])}] : [{type: 'html', html: "<p class=\"small mute\">Les rappels en notification n'existent que dans les applis pour téléphone.</p>"}]),
    {type: 'html', html: "<div class=\"section-title\">Course à pied</div>"},
    {id: 'runs', l: "Courses par semaine", v: s.runsPerWeek}, {id: 'rmin', l: "Minutes par course", u: 'min', v: s.runMinutes},
    {type: 'html', html: `<div class="section-title">${HCN}</div><div id="hcBox">${hcBoxHtml()}</div>`},
    ...(Upd.supported() ? [{type: 'html', html: "<div class=\"section-title\">Mises à jour de l'appli</div>"}, {id: 'updCheck', l: "Rechercher automatiquement les mises à jour", type: 'toggle', v: D.settings.updCheck !== false}, {type: 'html', html: `<button class="btn ghost" style="--c:var(--teal);margin-bottom:10px" id="updCheckNow">${ic('refresh-cw')}Rechercher des mises à jour maintenant</button><p class="small mute" style="margin-top:-2px;margin-bottom:12px">${fmtN("Installée : {n}", esc(Upd.mine()))}. ${Upd.web() ? "À l'ouverture et au retour dans l'app, elle cherche une nouvelle version au plus toutes les 10 minutes. Aucune de tes données n'est envoyée." : "À l'ouverture, l'app demande à GitHub s'il y a une nouvelle version au plus toutes les 30 minutes. Aucune de tes données n'est envoyée."}</p>`}] : []),
    {type: 'html', html: "<div class=\"section-title\">IA pour photo et chat</div>"},
    ...(WEB ? [{type: 'html', html: "<p class=\"small mute\">La photo, le chat et la recherche par code-barres passent par ton compte Claude, sans clé. La première fois, Claude demande si l'appli en a le droit.</p>"}] : [{type: 'html', html: `<button class="gstart" id="openApi" style="--teal:${AI.key() ? '#16a896' : '#6166f5'}"><span class="stepico" style="--c:${AI.key() ? 'var(--teal)' : 'var(--ind)'};width:46px;height:46px">${ic(AI.key() ? 'plug-zap' : 'plug')}</span><div><b>Connecter l'IA (facultatif)</b><span>${AI.key() ? fmtN("Connecté à {n}", AI.name()) : "Pour la photo et le chat, p. ex. gratuit avec Google Gemini"}</span></div>${ic('chevron-right')}</button>`}]),
    ...(WEB ? [] : [{type: 'html', html: `<p class="small mute" style="margin-top:-2px;margin-bottom:12px">Le plus simple avec Google Gemini : une clé gratuite via Google AI Studio, jusqu'à une limite quotidienne. Ou OpenAI ou Anthropic Claude avec ton propre crédit. La clé reste uniquement sur cet appareil.</p>`}]),
  ];
  formSheet({title: "Réglages", fields, col: 'var(--ind)', extra: `<div class="section-title">Données</div>
    <button class="btn" style="--c:var(--ind);margin-bottom:10px" id="openData">${ic('shield-check')}Sauvegarder et restaurer</button>
    <button class="btn ghost" style="--c:var(--pro);margin-bottom:10px" id="wipe">${ic('trash-2')}Supprimer toutes les données</button>
    <div class="section-title">Personnes</div>
    <button class="btn ghost" style="--c:var(--ind);margin-bottom:10px" id="openPeople">${ic('users')}${multiP() ? fmtN("Personnes ({n})", D.people.length) : "Ajouter une autre personne"}</button>
    <div class="section-title">Soutenir</div>
    <div class="card" style="padding:14px;margin-bottom:10px"><p class="small mute" style="margin:0 0 10px">OpenReta est gratuite, sans pub ni abonnement. Si l'app t'aide, tu peux soutenir son développement avec un petit don. C'est facultatif, l'app reste la même pour tout le monde.</p>
    <button class="btn" style="--c:var(--pro)" id="openKofi">${ic('heart')}Soutenir le développement sur Ko-fi</button></div>
    <button class="btn ghost" style="--c:var(--mute);margin-bottom:18px" id="openAbout">${ic('info')}À propos d'OpenReta, confidentialité, licences</button>
    <p class="small mute">Les données sont seulement dans l'appli. Si tu la désinstalles, elles disparaissent, alors sauvegarde de temps en temps (p. ex. dans ${IOS ? 'iCloud Drive' : 'Google Drive'}).</p>`,
  onSave: v => {
    D.profile = {...(D.profile || {}), name: (v.nm || '').slice(0, 30) || undefined, birthYear: v.by || 0, sex: v.sex, height: v.h || 0, goalKg: v.goal || 0};
    Object.assign(D.goals, {kcal: v.kcal || 2000, p: v.p || 0, c: v.c || 0, f: v.f || 0});
    for (const k of usedCmps()) if (k !== 'reta' && v['half_' + k] !== undefined) { if (v['half_' + k]) D.settings['half_' + k] = v['half_' + k]; else delete D.settings['half_' + k]; }
    Object.assign(D.settings, {half: v.half || 6, interval: Math.max(Math.round(v.interval || 7), 1), remind: v.remind ?? D.settings.remind, remindHour: v.hour != null && v.hour !== '' ? +v.hour : D.settings.remindHour, addSport: !!v.addSport, stepsKcal: !!v.stepsKcal, stepBase: v.stepBase != null && v.stepBase !== '' ? Math.max(0, Math.round(v.stepBase)) : 5000, checkin: !!v.checkin, photoRemind: !!v.photoRemind, updCheck: v.updCheck ?? D.settings.updCheck, runsPerWeek: Math.min(Math.max(Math.round(v.runs || 2), 1), 7), runMinutes: v.rmin || 30, apiKey: v.key ?? D.settings.apiKey, model: v.model || D.settings.model || 'claude-sonnet-5-5'});
    reminderKey = '';
    if (v.remind) Native.askNotify();
  }});
  $('#goalSuggest').onclick = () => { const w = lastW(); const sg = suggestGoals(w?.kg, num($('#f_h').value), (() => { const y = num($('#f_by').value), n = new Date().getFullYear(); return y > 1900 && y < n ? n - y : null; })(), $('#f_sex').value); $('#f_kcal').value = sg.kcal; $('#f_p').value = sg.p; toast("Suggestion : environ 500 kcal sous tes besoins estimés, 1,8 g de protéines par kg."); };
  $('#hcBox').addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'hcConnect') { const st = HC.status(); if ((st.granted || []).length) { try { AndroidApp.healthOpenSettings(); } catch (x) {} } else AndroidApp.healthRequest(); }
    if (b.id === 'hcSync') { b.disabled = true; const r = await hcSyncAll(); toast(r.ok ? `Vers ${HCN} transféré (${r.msg} entrées)` : `${HCN}: ` + r.msg); await hcPull(true); b.disabled = false; }
    if (b.id === 'hcOff') { D.settings.health = false; save(); $('#hcBox').innerHTML = hcBoxHtml(); icons(); }
  });
  $('#openKofi').onclick = () => Native.url('https://ko-fi.com/A5X32CL8GO');
  $('#wipe').onclick = () => confirmSheet("Supprimer toutes les données ? C'est irréversible.", "Tout supprimer", () => { for (const p of fullData().photos || []) Photos.del(p.id); Native.cancel(1); Native.cancel(2); for (let n = 0; n < 8; n++) Native.cancel(40 + n); D = defaults(); splitPersons(); reminderKey = ''; commit(); onboarding(); });
  const og = $('#openGuide'); if (og) og.onclick = () => guideSheet();
  const oa = $('#openApi'); if (oa) oa.onclick = () => apiSheet();
  const ot = $('#openTour'); if (ot) ot.onclick = () => tourSheet(0);
  const ol = $('#openLang'); if (ol) ol.onclick = () => langSheet();
  const ob = $('#openBackup'); if (ob) ob.onclick = () => dataSheet();
  const orp = $('#openReport'); if (orp) orp.onclick = () => reportSheet();
  const oab = $('#openAbout'); if (oab) oab.onclick = () => aboutSheet();
}
function importData() { return restorePick(null); }
async function exportCsv() {
  const q = v => { const s = v == null ? '' : String(v); return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const n = v => v == null || v === '' ? '' : String(v).replace('.', ',');
  const dt = ts => `${toDateInput(ts)} ${ftime(ts)}`;
  const parts = [
    ["Injections", ["Date", "Principe actif", 'mg', "unités", "Zone", "Note"], D.inj.map(i => [dt(i.d), CMPS[cmpOf(i)].n, n(i.mg), i.parts ? q(i.parts.map(x => n(x.units)).join(' + ')) : n(i.units), q(siteLabel(i.site)), q(i.note)])],
    ["Prélèvements", ["Date", 'mg', "Type", "Pour", "Note"], (D.outs || []).map(o => [dt(o.d), n(o.mg), q(OUT_KINDS[o.kind]?.[0] || o.kind), q(o.who), q(o.note)])],
    ["Repos", ["Date", "Type", "Jusqu'au", "Raison", "Note"], D.skips.map(o => [toDateInput(o.d), o.kind === 'pause' ? "Pause" : "Sautée", o.until ? toDateInput(o.until) : '', q(skipReason(o.reason)), q(o.note)])],
    ["Flacons", ["Principe actif", "Reconstitué", 'mg', 'ml', "À utiliser avant", "Statut"], D.vials.map(v => [CMPS[cmpOf(v)].n, toDateInput(v.mixed), n(v.total), n(v.water), v.exp ? toDateInput(v.exp) : '', v.active ? "actif" : "terminé"])],
    ["Corps", ["Date", 'kg', "Masse grasse %", "Muscles kg", "Eau %", "Tour de taille cm", "Hanches cm", "Poitrine cm", "Bras cm", "Cuisse cm"], D.weights.map(w => [dt(w.d), n(w.kg), n(w.bf), n(w.mu), n(w.water), n(w.waist), n(w.hip), n(w.chest), n(w.arm), n(w.thigh)])],
    ["Alimentation", ["Date", "Repas", "Aliment", 'g', 'kcal', "Protéines g", "Glucides g", "Lipides g"], D.foods.map(f => [dt(f.d), q(f.meal), q(f.n), n(f.g), n(f.kcal), n(f.p), n(f.c), n(f.f)])],
    ["Ressenti", ["Date", "Humeur (1-5)", "Énergie", "Faim", "Sommeil", "Symptômes", "Pouls au repos", "Note"], (D.checks || []).map(c => [dt(c.d), c.mood, c.energy ?? '', c.hunger ?? '', c.sleep ?? '', q(Object.entries(c.sym || {}).map(([k, v]) => (SYMS.find(s => s[0] === k)?.[1] || k) + (v === 2 ? " fort" : '')).join(', ')), c.rhr ?? '', q(c.note || '')])],
    ["Training", ["Date", "Type", "Titre", "Minutes", 'km', "kcal brûlées"], D.workouts.map(w => [dt(w.d), w.kind === 'lauf' ? "Course" : "Force", q(w.title || ''), n(w.min), n(w.km), burned(w)])],
    ["Séries", ["Date", "Titre", "Exercice", "Série", 'kg', "Rép.", "Réserve"], D.workouts.filter(w => w.kind !== 'lauf').flatMap(w => (w.sets || []).map(s => [dt(w.d), q(w.title), q(DATA.ex[s.ex]?.n || s.ex), s.i + 1, n(s.w), s.r, s.rir ?? '']))]
  ];
  const text = '﻿' + parts.map(p => `${p[0]}\n${p[1].join(';')}\n${p[2].map(r => r.join(';')).join('\n')}`).join('\n\n');
  const ok = await Native.save(`OpenReta-tableau-${toDateInput(Date.now())}.csv`, 'text/csv', text);
  toast(ok ? "Tableau enregistré" : "Non enregistré");
}

/* Injektionen und Vial */
function siteButtons(current) {
  return `<div class="small mute" style="font-weight:900;margin:4px 0 6px">Zone</div><div class="sitegrid" id="sites">${SITE_IDS.map(s => `<button type="button" aria-pressed="${s === current}" data-site="${esc(s)}">${esc(siteLabel(s))}</button>`).join('')}</div>`;
}
function injSheet(item, draft) {
  let cmp = draft ? draft.cmp : item ? cmpOf(item) : cmpOf(activeVial() || lastInj());
  const li = [...D.inj].reverse().find(i => cmpOf(i) === cmp) || lastInj();
  const sel0 = draft ? draft.site : item ? siteId(item.site) : nextSite();
  const fields = [{id: 'd', l: "Moment", type: 'datetime', v: draft ? draft.d : item ? item.d : Date.now()}, {id: 'mg', l: "Dose", u: 'mg', v: draft ? draft.mg : item ? item.mg : (li ? li.mg : D.calc.dose)}, {type: 'html', html: `<div class="card" style="padding:12px"><div class="row between"><b>Zone</b><span class="chip" style="--c:var(--ind)" id="siteSel">${esc(siteLabel(sel0))}</span></div><div id="sites" data-sel="${esc(sel0)}" style="margin-top:6px">${siteMap(sel0, true)}</div><p class="small mute" style="margin:4px 0 0;text-align:center">Touche pour choisir. Rouge : utilisée ces 3 derniers jours.</p></div>`}, {id: 'note', l: "Note", type: 'text', v: draft ? draft.note : item?.note || '', ph: 'optional'}];
  const byId = id => D.vials.find(x => x.id === id);
  let vialOf = item ? byId(item.vial) : vialFor(cmp);
  /* Aufteilen: der Rest aus "from", der Unterschied aus "to" */
  let split = draft?.split ? {from: byId(draft.split.from), to: byId(draft.split.to)} : item?.parts ? {from: byId(item.parts[0].vial), to: byId(item.parts[1].vial)} : null;
  if (split && (!split.from || !split.to)) split = null;
  let noA = false, noB = false, shown = '';
  const avail = v => vialLeft(v) + (item ? injFrom(item, v) : 0);
  const share = mg => { const a = Math.min(Math.max(avail(split.from), 0), mg); return {a, b: Math.max(mg - a, 0)}; };
  const oldRest = () => item || !vialOf ? null : D.vials.filter(o => o !== vialOf && !o.active && cmpOf(o) === cmp && vialLeft(o) > .005 && (o.finished || 0) > Date.now() - 60 * DAY && (o.mixed || 0) <= (vialOf.mixed || 0)).sort((x, y) => (y.finished || 0) - (x.finished || 0))[0] || null;
  const curMg = () => num($('#f_mg').value) || 0;
  const draftNow = () => ({d: readField(fields[0]) || Date.now(), mg: curMg(), site: $('#sites').dataset.sel || '', note: $('#f_note').value.trim(), cmp});
  formSheet({title: item ? "Modifier l'injection" : "Noter une injection", fields, top: `${multiP() ? `<div class="pfor">${pAvatar(pid(), 24)}<span>${fmtN("Pour {n}", `<b>${esc(pName())}</b>`)}</span></div>` : ''}${cmpChips(cmp, 'icmp')}<div id="splitBox"></div><p class="small mute" id="unitsHint" style="margin-top:-6px"></p>`,
    onSave: x => {
      if (!x.mg || x.mg <= 0) { toast("Indique une dose, s'il te plaît."); return false; }
      const site = $('#sites').dataset.sel || '';
      const c = cmp === 'reta' ? undefined : cmp;
      let rec;
      if (split) {
        const {a, b} = share(x.mg);
        if (b < .0005) rec = {vial: split.from.id, units: x.mg / conc(split.from) * 100, parts: undefined};
        else if (a < .0005) rec = {vial: split.to.id, units: x.mg / conc(split.to) * 100, parts: undefined};
        else rec = {vial: split.to.id, units: undefined, parts: [{vial: split.from.id, mg: a, units: a / conc(split.from) * 100}, {vial: split.to.id, mg: b, units: b / conc(split.to) * 100}]};
      } else rec = {vial: vialOf?.id, units: vialOf ? x.mg / conc(vialOf) * 100 : undefined, parts: undefined};
      if (item) Object.assign(item, {d: x.d, mg: x.mg, site, note: x.note, cmp: c, ...rec});
      else D.inj.push({id: uid(), d: x.d, mg: x.mg, site, note: x.note, cmp: c, ...rec});
      if (!rec.parts) for (const k of ['parts', 'units']) if (item && item[k] === undefined) delete item[k];
      if (split && rec.parts) {
        const f = split.from;
        if (f.active && vialLeft(f) <= .005 && split.to.active !== false) { f.active = false; f.finished = Date.now(); }
        if (split.to.active) U.vialSel = split.to.id;
      }
      sortBy('inj');
      if (!item) toast(rec.parts ? fmtN("Noté : {n}. Prochaine {m}.", `${fmt(rec.parts[0].mg, 2)} + ${fmt(rec.parts[1].mg, 2)} mg`).replace('{m}', countdown(nextDue())) : `Noté. Prochaine ${countdown(nextDue())}.`);
    },
    onDelete: item ? () => { D.inj = D.inj.filter(i => i !== item); } : null});
  const row = (v, mg, label, delay) => `<div class="srow" style="animation-delay:${delay}ms"><span class="sv">${contSVG(v, Math.max(avail(v) - mg, 0) / v.total, 20)}</span><div style="flex:1;min-width:0"><b>${label}</b><div class="small mute">${fmt(mg, 2)} mg, ${fmtN("{n} mg restants après", fmt(Math.max(avail(v) - mg, 0), 2))}</div></div><div class="su"><b class="num">${fmt(mg / conc(v) * 100)}</b><small>${UNIT}</small></div></div>`;
  const card = (key, col, icon, html) => `<div class="splitcard${shown === key ? '' : ' anim'}" style="--c:${col}">${html.replace('{ICON}', `<span class="sico">${ic(icon)}</span>`)}</div>`;
  const upd = () => {
    const box = $('#splitBox'), h = $('#unitsHint'); if (!box || !h) return;
    const mg = curMg();
    let html = '', key = '';
    if (split) {
      const {a, b} = share(mg);
      key = 'split';
      html = card(key, 'var(--teal)', 'split', `<div class="row" style="gap:10px;margin-bottom:8px">{ICON}<div style="flex:1"><b>Répartie sur deux flacons</b><div class="small mute">${fmtN("Une injection de {n} mg", fmt(mg, 2))}</div></div><button type="button" class="iconbtn" id="splitOff" aria-label="Ne pas répartir" style="width:36px;height:36px">${ic('x')}</button></div>
        ${row(split.from, a, `1. ${fmtN("Ancien {n}", contName(split.from))}`, 60)}<div class="sarrow">${ic('arrow-down')}</div>${row(split.to, b, `2. ${fmtN("Nouveau {n}", contName(split.to))}`, 160)}
        <p class="small mute" style="margin:8px 2px 0">Les unités sont calculées séparément, car le mélange peut être différent dans les deux flacons.</p>${[[split.from, a], [split.to, b]].map(([v, m]) => syrNote(m / conc(v) * 100)).filter(Boolean).map(t => `<p class="small" style="margin:6px 2px 0;color:var(--ora);font-weight:800">${esc(t)}</p>`).join('')}`);
      h.textContent = '';
    } else if (vialOf && !noA && avail(vialOf) > .005 && mg - avail(vialOf) > .005) {
      key = 'A';
      html = card(key, 'var(--ora)', 'flask-conical', `<div class="row" style="gap:10px;align-items:flex-start">{ICON}<div style="flex:1"><b>${fmtN("Il ne reste que {n} mg dans le flacon", fmt(avail(vialOf), 2))}</b><div class="small mute" style="margin-top:2px">${fmtN("Prendre les {n} mg manquants dans un nouveau flacon ?", fmt(mg - avail(vialOf), 2))}</div></div></div>
        <div class="sbtns"><button type="button" class="btn" style="--c:var(--teal)" id="splitA">${ic('split')}Répartir</button><button type="button" class="btn ghost" style="--c:var(--mute)" id="noA">Non</button></div>`);
      h.textContent = '';
    } else {
      const o = !noB && oldRest();
      if (o) {
        key = 'B';
        html = card(key, 'var(--vio)', 'history', `<div class="row" style="gap:10px;align-items:flex-start">{ICON}<div style="flex:1"><b>${fmtN("Il reste encore {n} mg dans l'ancien flacon", fmt(vialLeft(o), 2))}</b><div class="small mute" style="margin-top:2px">Utiliser d'abord ce reste et ne prendre que la différence dans le nouveau flacon ?</div><div class="small mute" style="margin-top:2px;opacity:.8">${fmtN("Reconstitué le {n}", fdate(o.mixed))}</div></div></div>
          <div class="sbtns"><button type="button" class="btn" style="--c:var(--teal)" id="splitB" data-v="${o.id}">${ic('split')}Le reste d'abord</button><button type="button" class="btn ghost" style="--c:var(--mute)" id="emptyB" data-v="${o.id}">Il est vide</button></div>`);
      }
      if (!vialOf) h.textContent = fmtN("Pas de flacon de {n} actif. Ajoutes-en un et l'appli déduit chaque dose et affiche les unités.", CMPS[cmp].s);
      else h.textContent = `${fmt(mg / conc(vialOf) * 100)} unités sur la seringue U-100 (${fmt(mg / conc(vialOf), 3)} ml). Reste dans le flacon ensuite ${fmt(Math.max(avail(vialOf) - mg, 0), 2)} mg.${syrNote(mg / conc(vialOf) * 100) ? ' ' + syrNote(mg / conc(vialOf) * 100) : ''}`;
    }
    if (key !== shown || key === 'split') { box.innerHTML = html; icons(); }
    shown = key;
  };
  $('#splitBox').addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    Native.vibrate(15);
    if (t.id === 'splitOff') { split = null; noA = noB = true; shown = ''; }
    if (t.id === 'noA') noA = true;
    if (t.id === 'splitB') split = {from: byId(t.dataset.v), to: vialOf};
    if (t.id === 'emptyB') { const o = byId(t.dataset.v); o.adj = (o.adj || 0) + vialLeft(o); save(); noB = true; toast("Ancien flacon marqué comme vide"); }
    if (t.id === 'splitA') { const d = draftNow(), from = vialOf.id; newVialSheet(false, {cmp, from, back: () => injSheet(null, d), after: id => injSheet(null, {...d, split: {from, to: id}})}); return; }
    upd();
  });
  $('#f_mg').addEventListener('input', upd); upd();
  $('#icmp').onclick = e => { if (e.target.closest('[data-cmpnew]')) { const d = draftNow(); customCmpSheet(k => injSheet(item, {...d, cmp: k})); return; } const b = e.target.closest('[data-cmp]'); if (!b) return; cmp = b.dataset.cmp; document.querySelectorAll('#icmp [data-cmp]').forEach(x => x.setAttribute('aria-pressed', x.dataset.cmp === cmp)); vialOf = item && cmpOf(item) === cmp ? byId(item.vial) : vialFor(cmp); split = null; noA = noB = false; if (!item) { const l = [...D.inj].reverse().find(i => cmpOf(i) === cmp); if (l) $('#f_mg').value = fmt(l.mg, 3); } upd(); };
  $('#sites').addEventListener('click', e => { const b = e.target.closest('[data-site]'); if (!b) return; const s = b.dataset.site; $('#sites').dataset.sel = s; $('#sites').innerHTML = siteMap(s, true); $('#siteSel').textContent = siteLabel(s); Native.vibrate(15); });
}
/* Dosis bewusst auslassen oder Pause eintragen */
function skipSheet(item) {
  let kind = item ? item.kind : 'skip';
  const due = nextDue();
  formSheet({title: item ? "Modifier l'entrée" : "Sauter ou faire une pause", col: 'var(--ind)',
    top: `<div class="seg" id="skKind" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:10px"><button data-k="skip">Une dose</button><button data-k="pause">Pause</button></div><p class="small mute" id="skHint" style="margin-top:0"></p>`,
    fields: [{id: 'd', l: "Date", type: 'date', v: item ? item.d : (due && due < Date.now() + DAY ? due : Date.now())}, {id: 'until', l: "Fin (facultatif)", type: 'date', v: item?.until || Date.now() + 14 * DAY}, {type: 'html', html: `<label class="f" for="f_open">Sans date de fin<input id="f_open" type="checkbox" class="sw" ${item && item.kind === 'pause' && !item.until ? 'checked' : ''}></label>`}, {id: 'reason', l: "Raison", type: 'select', v: item?.reason || (kind === 'skip' ? 'interval' : 'break'), options: [['', "Non précisé"], ...SKIP_REASONS]}, {id: 'note', l: "Note", type: 'text', v: item?.note || '', ph: 'optional'}],
    onSave: x => {
      const open = kind === 'pause' && $('#f_open').checked;
      const until = kind === 'pause' && !open ? atHour(x.until) : undefined;
      if (until && until <= x.d) { toast("La fin doit être après le début."); return false; }
      const rec = {kind, d: kind === 'pause' ? dayStart(x.d) : x.d, until, reason: x.reason || undefined, note: x.note || undefined};
      if (item) Object.assign(item, rec); else D.skips.push({id: uid(), ...rec});
      sortBy('skips');
      toast(kind === 'skip' ? fmtN("Noté. Prochaine : {n}.", countdown(nextDue())) : "Pause notée");
    },
    onDelete: item ? () => { D.skips = D.skips.filter(i => i !== item); } : null});
  const draw = () => {
    document.querySelectorAll('#skKind button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === kind));
    const pause = kind === 'pause', open = $('#f_open').checked;
    $('#f_until').closest('label').style.display = pause && !open ? '' : 'none';
    $('#f_open').closest('label').style.display = pause ? '' : 'none';
    $('#f_d').closest('label').firstChild.textContent = pause ? "Début" : "Date";
    $('#skHint').textContent = pause ? "Pour plusieurs jours ou semaines sans injection. Tant que la pause dure, il n'y a pas de rappel et rien n'est « en retard ». À la fin, l'appli te le rappelle." : "Tu sautes volontairement une dose prévue, p. ex. avec un plan par intervalles. La prochaine échéance est décalée d'un intervalle.";
  };
  $('#skKind').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; kind = b.dataset.k; if (!item) $('#f_reason').value = kind === 'skip' ? 'interval' : 'break'; draw(); };
  $('#f_open').onchange = draw;
  draw();
}
function endPause() {
  const p = activePause(); if (!p) return;
  confirmSheet("Terminer la pause aujourd'hui ?", "Terminer la pause", () => { p.until = Date.now(); commit(); toast("Pause terminée. Ta prochaine injection est prévue maintenant."); }, 'var(--ind)');
}
/* Wirkstoff-Auswahl: kleine Vial-Gläser nach Gruppen, mit Suche und eigenen Peptiden */
const cmpTile = (k, sel, i) => `<button type="button" class="ctile" data-cmp="${k}" aria-pressed="${k === sel}" aria-label="${esc(CMPS[k].n)}" style="--c:${CMPS[k].c};animation-delay:${Math.min(i, 24) * 22}ms" data-q="${esc((CMPS[k].n + ' ' + CMPS[k].s + ' ' + (CMPS[k].a || '')).toLowerCase())}"><span class="cv">${vialSVG(.62, 14, k)}</span><b>${esc(CMPS[k].s)}</b></button>`;
function cmpPicker(sel) {
  let i = 0;
  return `<div class="cpick"><label class="csearch">${ic('search')}<input type="search" class="cmpq" placeholder="Chercher un peptide, p. ex. BPC ou Tesa" autocomplete="off" enterkeyhint="search" aria-label="Chercher un peptide"></label>
    ${CMP_CATS.map(([c, l]) => { const ks = CMP_KEYS.filter(k => CMPS[k].cat === c); if (!ks.length && c !== 'own') return ''; return `<div class="ccat"><div class="ccath">${l}</div><div class="cgrid">${ks.map(k => cmpTile(k, sel, i++)).join('')}${c === 'own' ? `<button type="button" class="ctile cnew" data-cmpnew="1" style="--c:var(--mute);animation-delay:${Math.min(i, 24) * 22}ms"><span class="cv cplus">${ic('plus')}</span><b>Perso</b></button>` : ''}</div></div>`; }).join('')}
    <p class="small mute cnone" hidden>Rien trouvé. Sous « Les tiens », tu peux l'ajouter toi-même.</p></div>`;
}
const cmpInfo = k => hasCurve(k) ? fmtN("Demi-vie d'environ {n} jours, l'appli trace une courbe de niveau.", fmt(cmpHalf(k), 1)) : CMPS[k].short ? "N'agit que quelques minutes à quelques heures : pas de courbe, mais journal, quantité du flacon et unités." : "Pas de données fiables sur la demi-vie : pas de courbe. Tu peux en indiquer une toi-même dans les réglages.";
/* Beim Eintragen nur die Wirkstoffe, die du nutzt, plus „Andere“ für die ganze Auswahl */
const cmpChips = (sel, id = 'cmpSel') => { const ks = [...new Set([sel, ...usedCmps(), ...activeVials().map(cmpOf)])].filter(k => CMPS[k]); return `<div class="small mute" style="font-weight:900;margin:2px 0 6px">Principe actif</div><div class="cchips" id="${id}">${ks.map(k => `<button type="button" data-cmp="${k}" aria-pressed="${k === sel}" style="--c:${CMPS[k].c}">${esc(CMPS[k].s)}</button>`).join('')}<button type="button" data-cmpmore="1" class="cmore">${ic('search')}Autres</button></div>`; };
document.addEventListener('click', e => {
  const m = e.target.closest('[data-cmpmore]'); if (!m) return;
  const box = m.closest('.cchips'), sel = box.querySelector('[aria-pressed=true]')?.dataset.cmp;
  box.classList.remove('cchips'); box.innerHTML = cmpPicker(sel); icons(); box.querySelector('.cmpq')?.focus();
});
document.addEventListener('input', e => {
  if (!e.target.classList?.contains('cmpq')) return;
  const q = e.target.value.trim().toLowerCase().replace(/\s+/g, ' '), pk = e.target.closest('.cpick'); let any = 0;
  pk.querySelectorAll('.ctile[data-cmp]').forEach(t => { const ok = !q || q.split(' ').every(w => t.dataset.q.includes(w)); t.hidden = !ok; if (ok) any++; });
  pk.querySelectorAll('.ccat').forEach(c => { c.hidden = !c.querySelector('.ctile:not([hidden])'); });
  pk.querySelector('.cnone').hidden = !!any;
});
const CUSTOM_COLS = ['#7c5cf0', '#d63f7a', '#e0752c', '#c79a1c', '#2e9e5b', '#0d9f8f', '#2a7fb8', '#5f7fa0'];
function customCmpSheet(after) {
  let col = CUSTOM_COLS.find(c => !(D.settings.cmps || []).some(x => x.c === c)) || CUSTOM_COLS[0];
  formSheet({title: "Ton propre peptide", col: 'var(--vio)', saveLabel: "Créer",
    top: "<p class=\"small mute\" style=\"margin-top:0\">Pour tout ce qui n'est pas dans la liste. Sans demi-vie, l'appli ne trace pas de courbe, mais suit les injections, la quantité du flacon et les unités.</p>",
    fields: [{id: 'nm', l: "Nom", type: 'text', ph: "p. ex. Retatrutide + Cagri"}, {id: 'half', l: "Demi-vie (facultatif)", u: "jours", ph: 'unbekannt'}, {type: 'html', html: `<div class="section-title">Couleur</div><div class="pcols">${CUSTOM_COLS.map(c => `<button type="button" data-ccol="${c}" style="--c:${c}" aria-pressed="${c === col}" aria-label="${c}"></button>`).join('')}</div>`}],
    onSave: v => {
      const n = (v.nm || '').trim().slice(0, 30); if (!n) { toast("Indique un nom, s'il te plaît."); return false; }
      const k = 'c_' + uid().slice(0, 6);
      D.settings.cmps = [...(D.settings.cmps || []), {k, n, c: col, half: v.half > 0 ? v.half : 0}];
      regCustomCmps();
      if (after) setTimeout(() => after(k), 60);
    }});
  document.querySelectorAll('[data-ccol]').forEach(b => b.onclick = () => { col = b.dataset.ccol; document.querySelectorAll('[data-ccol]').forEach(y => y.setAttribute('aria-pressed', y.dataset.ccol === col)); });
}
function newVialSheet(addCmp, opt = {}) {
  let type = D.settings.lastCont === 'pen' ? 'pen' : 'vial';
  const act = activeVials().map(cmpOf);
  let cmp = opt.cmp || (addCmp ? (CMP_KEYS.find(k => !act.includes(k)) || 'reta') : cmpOf(activeVial() || D.inj[D.inj.length - 1]));
  const lastMg = k => D.settings.lastMg?.[k], lastMl = k => D.settings.lastMl?.[k];
  formSheet({title: "Ajouter un flacon ou un stylo", col: 'var(--vio)', fields: [{id: 'd', l: "Reconstitué le", type: 'date', v: Date.now()}, {id: 'mg', l: "Principe actif dans le flacon", u: 'mg', v: lastMg(cmp) ?? '', ph: "p. ex. 10, 30 ou 50"}, {id: 'ml', l: "Eau BAC", u: 'ml', v: lastMl(cmp) ?? D.calc.water ?? 2}, {id: 'units', l: "Volume", u: 'E', v: D.settings.penUnits || 80}, {id: 'exp', l: "À utiliser avant", type: 'date', v: Date.now() + (D.settings.vialDays || 28) * DAY}, {type: 'html', html: `<p class="small mute" style="margin-top:-4px">Indique la date de la notice, du fabricant ou de la pharmacie. Par défaut : ${D.settings.vialDays || 28} jours après la reconstitution. L'appli te le rappelle 2 jours avant et le jour même.</p>`}],
    top: `${opt.back ? `<div class="splitcard anim" style="--c:var(--teal);margin-bottom:12px"><div class="row" style="gap:10px"><span class="sico">${ic('split')}</span><div style="flex:1"><b>Nouveau flacon pour le reste</b><div class="small mute">Après l'enregistrement, tu continues avec ton injection.</div></div></div><button type="button" class="chip preset" style="--c:var(--mute);margin-top:8px" id="nvBack">${ic('arrow-left')}Retour à l'injection</button></div>` : ''}<div class="small mute" style="font-weight:900;margin:2px 0 6px">Quel peptide ?</div><div id="cmpSel">${cmpPicker(cmp)}</div><div class="cinfo" id="cmpInfo"></div><div class="row" style="gap:12px;justify-content:center;margin:4px 0 8px;color:var(--ink)" id="vtypes"></div><p class="small mute" id="cmpNote" style="margin-top:-4px"></p>`,
    onSave: x => {
      const pen = type === 'pen', ml = pen ? (x.units || 0) / 100 : x.ml;
      if (!x.mg || !ml) { toast(pen ? "Indique le principe actif et le volume, s'il te plaît." : "Indique le principe actif et l'eau, s'il te plaît."); return false; }
      for (const o of D.vials) if (o.active && cmpOf(o) === cmp) { o.active = false; o.finished = Date.now(); }
      const id = uid(), others = activeVials().filter(o => cmpOf(o) !== cmp).length;
      D.vials.push({id, cmp: cmp === 'reta' ? undefined : cmp, type: pen ? 'pen' : undefined, mixed: x.d, total: x.mg, water: ml, adj: 0, active: true, exp: x.exp > x.d ? x.exp : undefined});
      U.vialSel = id;
      if (CMPS[cmp].inc && incCount() > 1 && !D.settings.comboSeen) { D.settings.comboSeen = 1; setTimeout(comboSheet, 300); }
      if (x.exp > x.d) D.settings.vialDays = Math.max(1, Math.round((dayStart(x.exp) - dayStart(x.d)) / DAY));
      D.settings.lastCont = type; if (pen) D.settings.penUnits = x.units; else { D.calc.vial = x.mg; D.calc.water = x.ml; D.settings.lastMl = {...(D.settings.lastMl || {}), [cmp]: x.ml}; }
      D.settings.lastMg = {...(D.settings.lastMg || {}), [cmp]: x.mg};
      if (opt.after) setTimeout(() => opt.after(id), 60);
    }});
  const nb = $('#nvBack'); if (nb) nb.onclick = () => { closeSheet(); opt.back(); };
  const drawTypes = () => { $('#vtypes').innerHTML = `<button class="ctype" data-vtype="vial">${vialSVG(.7, 30, cmp)}<b>Flacon</b></button><button class="ctype" data-vtype="pen">${penSVG(.7, 30, cmp)}<b>Stylo</b></button>`; document.querySelectorAll('[data-vtype]').forEach(b => b.onclick = () => setType(b.dataset.vtype)); };
  const setCmp = k => {
    cmp = k; document.querySelectorAll('#cmpSel [data-cmp]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cmp === k));
    const old = vialFor(k), other = activeVials().filter(o => cmpOf(o) !== k);
    const ci = $('#cmpInfo'); if (ci) { ci.innerHTML = `${vialSVG(.62, 11, k)}<span><b>${esc(CMPS[k].n)}</b><br>${esc(cmpInfo(k))}</span>`; ci.style.setProperty('--c', CMPS[k].c); ci.classList.remove('pop'); void ci.offsetWidth; ci.classList.add('pop'); }
    if (!mgTouched) { $('#f_mg').value = lastMg(k) != null ? fmt(lastMg(k), 2) : ''; if (lastMl(k) != null) $('#f_ml').value = fmt(lastMl(k), 2); }
    $('#cmpNote').textContent = old ? fmtN("Ton {n} actif actuel sera ainsi clôturé.", `${CMPS[k].s}-${isPen(old) ? "Stylo" : "Flacon"}`) : other.length ? "S'ajoute comme autre principe actif à côté de ton flacon actif. En notant, tu choisis d'où tu as injecté." : '';
    drawTypes(); setType(type);
  };
  let mgTouched = false;
  $('#cmpSel').onclick = e => { if (e.target.closest('[data-cmpnew]')) { customCmpSheet(k => newVialSheet(addCmp, {...opt, cmp: k})); return; } const b = e.target.closest('[data-cmp]'); if (b) { setCmp(b.dataset.cmp); Native.vibrate(12); } };
  $('#f_mg').addEventListener('input', () => { mgTouched = true; });
  const setType = t => {
    type = t;
    document.querySelectorAll('[data-vtype]').forEach(b => b.setAttribute('aria-pressed', b.dataset.vtype === t));
    $('#f_ml').closest('label').style.display = t === 'pen' ? 'none' : '';
    $('#f_units').closest('label').style.display = t === 'pen' ? '' : 'none';
    const dl = $('#f_d').closest('label'); dl.firstChild.textContent = t === 'pen' ? "Entamé le" : "Reconstitué le";
  };
  setCmp(cmp);
  $('#f_d').addEventListener('change', () => { const t = new Date($('#f_d').value + 'T12:00').getTime(); if (!isNaN(t)) $('#f_exp').value = toDateInput(t + (D.settings.vialDays || 28) * DAY); });
}
function vialFixSheet() {
  const v = activeVial(); if (!v) return;
  formSheet({title: `${contName(v)} modifier`, col: 'var(--vio)', fields: [{id: 'mixed', l: "Reconstitué le", type: 'date', v: v.mixed}, {id: 'exp', l: "À utiliser avant", type: 'date', v: v.exp || (v.mixed + (D.settings.vialDays || 28) * DAY)}, {id: 'left', l: "Réellement encore dedans", u: 'mg', v: Math.round(vialLeft(v) * 100) / 100}],
    extra: `<p class="small mute">Ne modifie « Réellement encore dedans » que s'il manque quelque chose qui n'a pas été noté. Pour une dose pour quelqu'un d'autre ou du liquide jeté, utilise plutôt « Prélèvement ».</p><button class="btn ghost" style="--c:var(--ora);margin-bottom:10px" id="vialDone">${ic('archive')}${contName(v)} est vide, le clôturer</button>`,
    onSave: x => { if (x.left == null) return false; v.mixed = x.mixed; v.exp = x.exp > x.mixed ? x.exp : undefined; const diff = vialLeft(v) - x.left; if (Math.abs(diff) > .0001) v.adj = (v.adj || 0) + diff; expKey = ''; }});
  $('#vialDone').onclick = () => { v.active = false; v.finished = Date.now(); closeSheet(); commit(); };
}
function vialListSheet() {
  const list = [...D.vials].reverse();
  sheet(`<h2 class="sh">Tous les flacons et stylos</h2>${list.map(v => { const sh = vialOuts(v).filter(o => o.kind === 'share').reduce((s, o) => s + o.mg, 0); return `<div class="item"><div style="color:var(--ink)">${contSVG(v, vialLeft(v) / v.total, 18)}</div><div style="flex:1"><b>${contName(v)}: ${contSize(v)}</b><div class="small mute">Reconstitué ${fdate(v.mixed)}${v.exp ? `, à utiliser avant le ${fdate(v.exp)}` : ''}${v.active ? ", actif" : v.finished ? `, terminé ${fdate(v.finished)}` : ''}</div><div class="small mute">Toi ${fmt(vialOwn(v), 2)} mg${sh ? `, autres ${fmt(sh, 2)} mg` : ''}</div></div><b class="num">${fmt(vialLeft(v), 2)} mg</b></div>`; }).join('')}<button class="btn" style="margin-top:12px" data-close>Terminé</button>`);
}
/* Entnahme: Dosis für jemand anderen, verworfen oder sonstiges. Zieht vom Vial ab, zählt nicht als eigene Injektion. */
function outSheet(item) {
  const v = item ? D.vials.find(x => x.id === item.vial) : activeVial();
  if (!v && !item) { toast("Ajoute d'abord un flacon."); return; }
  const last = [...(D.outs || [])].reverse().find(o => o.kind === 'share');
  let kind = item ? item.kind : 'share';
  const names = [...new Set((D.outs || []).filter(o => o.who).map(o => o.who))].slice(-4);
  const fields = [{id: 'd', l: "Moment", type: 'datetime', v: item ? item.d : Date.now()}, {id: 'mg', l: "Quantité", u: 'mg', v: item ? item.mg : (last ? last.mg : D.calc.dose)},
    {type: 'html', html: `<p class="small mute" id="outHint" style="margin-top:-6px"></p>`},
    {id: 'who', l: "Pour qui", type: 'text', v: item ? item.who || '' : (last?.who || ''), ph: "p. ex. Sam"},
    {type: 'html', html: names.length ? `<div class="chips" id="whoChips" style="margin:-4px 0 10px">${names.map(n => `<button type="button" class="chip preset" style="--c:var(--teal)" data-who="${esc(n)}">${esc(n)}</button>`).join('')}</div>` : ''},
    {id: 'note', l: "Note", type: 'text', v: item?.note || '', ph: 'optional'}];
  formSheet({title: item ? "Modifier le prélèvement" : "Prélèvement dans le flacon", col: 'var(--teal)', fields,
    top: `<div class="seg" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:12px" id="outKind">${Object.entries(OUT_KINDS).map(([k, x]) => `<button type="button" aria-pressed="${k === kind}" data-kind="${k}">${x[0].replace("Pour quelqu'un d'autre", "Quelqu'un d'autre")}</button>`).join('')}</div>`,
    onSave: x => {
      if (!x.mg || x.mg <= 0) { toast("Indique une quantité, s'il te plaît."); return false; }
      const e = {d: x.d, mg: x.mg, kind, who: kind === 'share' ? x.who : '', note: x.note};
      if (item) Object.assign(item, e); else (D.outs = D.outs || []).push({id: uid(), vial: v.id, ...e});
      D.outs.sort((a, b) => a.d - b.d);
      if (!item) toast(`${fmt(x.mg, 2)} mg déduits. Dans le flacon : ${fmt(vialLeft(v), 2)} mg.`);
    },
    onDelete: item ? () => { D.outs = D.outs.filter(o => o !== item); } : null});
  const upd = () => {
    const mg = num($('#f_mg').value) || 0, h = $('#outHint');
    if (h && v) h.textContent = `${fmt(mg / conc(v) * 100)} unités (${fmt(mg / conc(v), 3)} ml). Reste dans le flacon ensuite ${fmt(Math.max(vialLeft(v) - (item ? 0 : mg), 0), 2)} mg.`;
    const who = $('#f_who')?.closest('label'); if (who) who.style.display = kind === 'share' ? '' : 'none';
    const chips = $('#whoChips'); if (chips) chips.style.display = kind === 'share' ? '' : 'none';
  };
  $('#f_mg').addEventListener('input', upd);
  $('#outKind').addEventListener('click', e => { const b = e.target.closest('[data-kind]'); if (!b) return; kind = b.dataset.kind; document.querySelectorAll('#outKind button').forEach(x => x.setAttribute('aria-pressed', x === b)); upd(); });
  $('#whoChips')?.addEventListener('click', e => { const b = e.target.closest('[data-who]'); if (b) $('#f_who').value = b.dataset.who; });
  upd();
}

/* Körper */
function weightSheet(item) {
  const l = lastW();
  const fields = [{id: 'd', l: "Date", type: 'datetime', v: item ? item.d : Date.now()}, {id: 'kg', l: "Poids", u: 'kg', v: item ? item.kg : l?.kg}, {id: 'bf', l: "Masse grasse", u: '%', v: item?.bf, ph: 'optional'}, {id: 'mu', l: "Masse musculaire", u: 'kg', v: item?.mu, ph: 'optional'}, {id: 'water', l: "Eau corporelle", u: '%', v: item?.water, ph: 'optional'},
    {type: 'html', html: "<div class=\"section-title\">Tours (facultatif)</div>"}, {id: 'waist', l: "Abdos", u: 'cm', v: item?.waist}, {id: 'hip', l: "Hanches", u: 'cm', v: item?.hip}, {id: 'chest', l: "Pectoraux", u: 'cm', v: item?.chest}, {id: 'arm', l: "Bras", u: 'cm', v: item?.arm}, {id: 'thigh', l: "Cuisse", u: 'cm', v: item?.thigh}];
  formSheet({title: item ? "Modifier la mesure" : "Noter une mesure", col: 'var(--teal)', fields,
    onSave: x => {
      if (!x.kg || x.kg < 25 || x.kg > 400) { toast("Indique un poids valide, s'il te plaît."); return false; }
      const e = {d: x.d, kg: x.kg}; for (const k of ['bf', 'mu', 'water', 'waist', 'hip', 'chest', 'arm', 'thigh']) e[k] = x[k] || undefined;
      let entry = item;
      if (item) { for (const k of Object.keys(e)) item[k] = e[k]; } else { entry = {id: uid(), ...e}; D.weights.push(entry); }
      sortBy('weights');
      if (entry.src !== 'hc') hcPush([hcWeight(entry)]);
    },
    onDelete: item ? () => { D.weights = D.weights.filter(w => w !== item); if (item.src !== 'hc') hcDel('weight', item.id); } : null});
}

/* Ernährung */
const mealNow = ts => { const h = new Date(ts).getHours(); return h < 11 ? "Petit-déjeuner" : h < 15 ? "Déjeuner" : h < 22 ? "Dîner" : "Collation"; };
const foodTs = () => U.foodDay === 0 ? Date.now() : dayStart(Date.now()) + U.foodDay * DAY + 12 * 3600e3;
const MEALS = ["Petit-déjeuner", "Déjeuner", "Dîner", "Collation"];
function addFood(f, meal) {
  const d = foodTs();
  const entry = {id: uid(), d, meal: meal || mealNow(d), n: f.n || "Aliment", g: f.g || undefined, kcal: Math.round(f.kcal || 0), p: Math.round((f.p || 0) * 10) / 10, c: Math.round((f.c || 0) * 10) / 10, f: Math.round((f.f || 0) * 10) / 10};
  D.foods.push(entry);
  sortBy('foods');
  hcPush([hcFood(entry)]);
  return entry;
}
const isFav = n => D.favs.some(x => x.n === n);
function toggleFav(f) {
  const i = D.favs.findIndex(x => x.n === f.n);
  if (i >= 0) { D.favs.splice(i, 1); toast("Retiré des favoris"); } else { D.favs.push({id: uid(), n: f.n, g: f.g, kcal: f.kcal, p: f.p, c: f.c, f: f.f}); toast("Enregistré en favori"); }
}
function foodSheet(item) {
  const fields = [{id: 'n', l: "Aliment", type: 'text', v: item?.n || '', ph: "p. ex. yaourt grec"}, {id: 'g', l: "Quantité", u: 'g', v: item?.g, ph: 'optional'}, {id: 'kcal', l: "Calories", u: 'kcal', v: item?.kcal}, {id: 'p', l: "Protéines", u: 'g', v: item?.p}, {id: 'c', l: "Glucides", u: 'g', v: item?.c}, {id: 'f', l: "Lipides", u: 'g', v: item?.f}, {id: 'meal', l: "Repas", type: 'select', v: item?.meal || mealNow(foodTs()), options: MEALS.map(m => [m, m])}];
  formSheet({title: item ? "Modifier l'entrée" : "Noter manuellement", col: 'var(--teal)', fields,
    extra: `<label class="f" for="f_fav">Garder en favori<input id="f_fav" type="checkbox" class="sw" ${item && isFav(item.n) ? 'checked' : ''}></label>`,
    onSave: x => {
      if (!x.n) { toast("Indique un nom, s'il te plaît."); return false; }
      const e = {n: x.n, g: x.g || undefined, kcal: x.kcal || 0, p: x.p || 0, c: x.c || 0, f: x.f || 0};
      if (item) { const was = isFav(item.n); Object.assign(item, e, {meal: x.meal}); hcPush([hcFood(item)]); if ($('#f_fav').checked !== isFav(item.n) || (was && $('#f_fav').checked)) { D.favs = D.favs.filter(z => z.n !== item.n); if ($('#f_fav').checked) D.favs.push({...e}); } }
      else { addFood(e, x.meal); if ($('#f_fav').checked && !isFav(e.n)) D.favs.push({...e}); }
    },
    onDelete: item ? () => { D.foods = D.foods.filter(f => f !== item); hcDel('food', item.id); } : null});
}
function favsSheet() {
  if (!D.favs.length) { sheet(`<h2 class="sh">Favoris</h2><p class="mute">Pas encore de favoris. Active « Garder en favori » en notant un repas, ou touche une entrée et enregistre-la en favori.</p><button class="btn" data-close>OK</button>`); return; }
  sheet(`<h2 class="sh">Favoris</h2><div>${D.favs.map((f, i) => `<div class="item" data-fav="${i}">${tile('star', 'var(--carb)')}<div style="flex:1"><b>${esc(f.n)}</b><div class="small mute">${f.g ? fmt(f.g, 0) + ' g, ' : ''}E ${fmt(f.p, 0)} K ${fmt(f.c, 0)} F ${fmt(f.f, 0)}</div></div><b class="num">${fmt(f.kcal, 0)} kcal</b><button class="iconbtn" data-unfav="${i}" aria-label="Retirer des favoris" style="width:38px;height:38px">${ic('x')}</button></div>`).join('')}</div><p class="small mute">Toucher note la portion.</p>`);
  $('#sbg').addEventListener('click', e => {
    const un = e.target.closest('[data-unfav]'); if (un) { D.favs.splice(+un.dataset.unfav, 1); save(); favsSheet(); return; }
    const x = e.target.closest('[data-fav]'); if (!x) return;
    addFood({...D.favs[+x.dataset.fav]}); closeSheet(); commit(); toast("Noté");
  });
}

/* Kamera */
async function startCamera(video) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error("Caméra non disponible");
  const stream = await navigator.mediaDevices.getUserMedia({video: {facingMode: {ideal: 'environment'}, width: {ideal: 1280}, height: {ideal: 1280}}, audio: false});
  U.stream = stream; video.srcObject = stream; await video.play().catch(() => {});
}
function stopCamera() {
  if (U.scanTimer) { clearInterval(U.scanTimer); U.scanTimer = null; }
  if (U.stream) { U.stream.getTracks().forEach(t => t.stop()); U.stream = null; }
}
function shrink(src, maxSide = 800) {
  const w = src.videoWidth || src.naturalWidth || src.width, h = src.videoHeight || src.naturalHeight || src.height;
  const k = Math.min(1, maxSide / Math.max(w, h)), cv = document.createElement('canvas');
  cv.width = Math.round(w * k); cv.height = Math.round(h * k);
  cv.getContext('2d').drawImage(src, 0, 0, cv.width, cv.height);
  return cv.toDataURL('image/jpeg', .8);
}
const aiReady = () => AI.ready();
function photoSheet() {
  if (!aiReady()) return noKeySheet();
  if (WEB) return webPhotoSheet();
  sheet(`<h2 class="sh">Photo du repas</h2><div class="cam"><video playsinline muted></video><div class="msg" id="camMsg">Démarrage de la caméra …</div></div>
    <textarea id="photoNote" placeholder="Facultatif : qu'y a-t-il dessus ou combien ? p. ex. « grosse portion, avec huile d'olive »" style="min-height:64px"></textarea>
    <button class="btn" style="--c:var(--ora)" id="snap">${ic('camera')}Prendre une photo</button>
    <label class="btn ghost" style="--c:var(--ora);margin-top:10px">${ic('image')}Depuis la galerie<input type="file" accept="image/*" id="pickImg" hidden></label>`);
  const video = $('.cam video');
  startCamera(video).then(() => { const m = $('#camMsg'); if (m) m.textContent = ''; }).catch(() => { const m = $('#camMsg'); if (m) m.textContent = "Caméra non disponible. Choisis une image dans la galerie."; });
  $('#snap').onclick = () => { if (!U.stream || !video.videoWidth) { toast("Caméra pas encore prête"); return; } const img = shrink(video); const note = $('#photoNote').value; stopCamera(); analyze(note, img); };
  $('#pickImg').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const note = $('#photoNote').value, r = new FileReader();
    r.onload = () => { const im = new Image(); im.onload = () => analyze(note, shrink(im)); im.onerror = () => toast("L'image n'a pas pu être lue"); im.src = r.result; };
    r.readAsDataURL(f);
  };
}
function chatSheet() {
  if (!aiReady()) return noKeySheet();
  sheet(`<h2 class="sh">Noter par chat</h2><p class="mute" style="margin-top:-6px">Écris ce que tu as mangé, avec les quantités si possible.</p>
    <textarea id="chatText" placeholder="p. ex. 2 œufs, 1 tranche de pain complet avec du beurre, café au lait"></textarea>
    <button class="btn" style="--c:var(--vio)" id="chatGo">${ic('sparkles')}Estimer les valeurs nutritionnelles</button>`);
  $('#chatText').focus();
  $('#chatGo').onclick = () => { const t = $('#chatText').value.trim(); if (!t) { toast("Écris quelque chose, s'il te plaît."); return; } analyze(t, null); };
}
function noKeySheet(ctx) {
  const alt = `<div class="card" style="padding:12px;margin:12px 0"><b>Sans clé :</b><p class="small mute" style="margin:4px 0 8px">Demande à Claude ou à une autre IA dans son appli (p. ex. avec ton abonnement) et colle la réponse ici.</p><button class="btn" style="--c:var(--pro)" id="goPaste">${ic('clipboard-paste')}Coller la réponse IA</button></div>`;
  if (!WEB) setTimeout(() => { const b = $('#goPaste'); if (b) b.onclick = () => pasteSheet(ctx || 'food'); }, 0);
  if (WEB) { sheet(`<h2 class="sh">IA indisponible pour le moment</h2><p class="mute">La photo et le chat utilisent ton compte Claude. Ce n'est pas possible dans cette vue pour le moment. Ouvre l'appli en étant connecté à Claude et réessaie.</p><button class="btn" data-close>OK</button>`); return; }
  sheet(`<h2 class="sh">Configurer l'IA</h2><p class="mute">Pour la photo et le chat, l'appli a besoin de ta propre clé API. Tu l'ajoutes une fois dans les réglages.</p>
    ${alt}<p class="small mute" style="margin-bottom:4px"><b>Gratuit avec Google Gemini :</b></p>
    <ol class="small" style="padding-left:20px"><li>Connecte-toi sur aistudio.google.com/apikey avec ton compte Google.</li><li>Touche « Créer une clé API » et copie-la.</li><li>Dans l'appli, touche « Connecter l'IA » et colle-la.</li></ol>
    <button class="btn" id="goSettings">${ic('plug-zap')}Connecter l'IA</button><button class="btn ghost" style="margin-top:10px" data-close>Plus tard</button>`);
  $('#goSettings').onclick = () => apiSheet();
}
async function analyze(text, image) {
  sheet(`<h2 class="sh">${image ? "Analyse de la photo" : "Analyse en cours"}</h2>${image ? `<img src="${image}" alt="" style="width:100%;border-radius:16px;max-height:240px;object-fit:cover">` : ''}<div class="spinner" role="status" aria-label="Chargement"></div><p class="mute" style="text-align:center">Un instant …</p>`);
  aiTick();
  const prompt = `Tu estimes les valeurs nutritionnelles pour une appli de nutrition. ${image ? "Regarde la photo du repas." : ''}${text ? ` Infos de l'utilisateur : ${text}` : ''}
Réponds uniquement en JSON, sans autre texte, dans ce format : {"items":[{"name":"Blanc de poulet grillé","grams":150,"kcal":250,"protein":46,"carbs":0,"fat":7}],"hint":"courte remarque en français, p. ex. à quel point l'estimation est sûre"} Une entrée par composant reconnaissable, noms en français, valeurs pour la portion montrée ou décrite. Si rien de comestible n'est visible, renvoie une liste vide et explique-le dans le hint.`;
  if (WEB && Cloud.sample) {
    try {
      const parsed = await Cloud.sample.json(prompt + (image ? "\nLa photo est jointe." : ''), image ? {images: [dataUrlToBlob(image)]} : {});
      const n = v => Math.max(Number(String(v ?? 0).replace(',', '.')) || 0, 0);
      const items = (parsed?.items || []).map(i => ({n: String(i.name || "Aliment"), g: n(i.grams), kcal: n(i.kcal), p: n(i.protein), c: n(i.carbs), f: n(i.fat)}));
      if (sheetOpen()) resultSheet(items, String(parsed?.hint || ''), image);
    } catch (e) {
      if (sheetOpen()) sheet(`<h2 class="sh">Ça n'a pas marché</h2><p class="mute">${esc(sampleError(e))}</p><button class="btn" data-close>OK</button>`);
    }
    return;
  }
  try {
    const out = await aiText(prompt, image, 1200, {json: true});
    const m = out.match(/\{[\s\S]*\}/); if (!m) throw new Error("Aucune valeur nutritionnelle reconnue.");
    const parsed = JSON.parse(m[0]);
    const n = v => Math.max(Number(String(v ?? 0).replace(',', '.')) || 0, 0);
    const items = (parsed.items || []).map(i => ({n: String(i.name || "Aliment"), g: n(i.grams), kcal: n(i.kcal), p: n(i.protein), c: n(i.carbs), f: n(i.fat)}));
    if (!sheetOpen()) return;
    resultSheet(items, parsed.hint || '', image);
  } catch (e) {
    if (!sheetOpen()) return;
    sheet(`<h2 class="sh">Ça n'a pas marché</h2><p class="mute">${esc(e.message === 'Failed to fetch' ? "Pas de connexion. Vérifie ton internet." : e.message)}</p><button class="btn" data-close>OK</button>`);
  }
}
function resultSheet(items, hint, image, after) {
  const row = (it, i) => `<div class="ai-item" data-ai="${i}"><div class="row" style="gap:8px"><input type="checkbox" class="sw" data-k="on" checked aria-label="Appliquer"><input class="name" data-k="n" value="${esc(it.n)}" aria-label="Nom"></div><div class="grid">${[['g', 'g'], ['kcal', 'kcal'], ['p', 'E'], ['c', 'K'], ['f', 'F']].map(([k, l]) => `<label>${l}<input data-k="${k}" inputmode="decimal" value="${fmt(it[k], 1)}"></label>`).join('')}</div></div>`;
  sheet(`<h2 class="sh">Reconnu</h2>${image ? `<img src="${image}" alt="" style="width:100%;border-radius:16px;max-height:180px;object-fit:cover;margin-bottom:10px">` : ''}
    ${items.length ? items.map(row).join('') : "<p class=\"mute\">Rien de comestible reconnu.</p>"}
    ${hint ? `<p class="small mute">${esc(hint)}</p>` : ''}
    <div id="aiTotal" class="card" style="padding:12px"></div>
    ${fieldHtml({id: 'meal', l: "Repas", type: 'select', v: mealNow(foodTs()), options: MEALS.map(m => [m, m])})}
    <button class="btn" style="--c:var(--ora)" id="aiSave" ${items.length ? '' : 'disabled'}>${ic('check')}Noter</button>
    <p class="small mute">Les valeurs sont des estimations. Tu peux les modifier avant d'enregistrer.</p>`);
  const read = () => [...document.querySelectorAll('[data-ai]')].map(el => { const g = k => el.querySelector(`[data-k=${k}]`); return {on: g('on').checked, n: g('n').value.trim() || "Aliment", g: num(g('g').value) || 0, kcal: num(g('kcal').value) || 0, p: num(g('p').value) || 0, c: num(g('c').value) || 0, f: num(g('f').value) || 0}; });
  const total = () => { const r = read().filter(x => x.on); const t = $('#aiTotal'); if (t) t.innerHTML = `<div class="row between"><b>Total</b><b class="num">${fmt(sum(r, 'kcal'), 0)} kcal</b></div><div class="chips" style="margin-top:6px">${chip(`Protéines ${fmt(sum(r, 'p'), 0)} g`, 'zap', '#ec4c6a')}${chip(`Gluc. ${fmt(sum(r, 'c'), 0)} g`, 'wheat', '#f6ad1f')}${chip(`Lipides ${fmt(sum(r, 'f'), 0)} g`, 'droplet', '#3d9cf0')}</div>`; icons(); };
  total();
  $('#sbg').addEventListener('input', total); $('#sbg').addEventListener('change', total);
  $('#aiSave').onclick = () => { const meal = $('#f_meal').value, r = read().filter(x => x.on); r.forEach(x => addFood(x, meal)); closeSheet(); commit(); toast(`${r.length} ${r.length === 1 ? "entrée" : "entrées"} enregistré`); if (after) setTimeout(after, 250); };
}
function scanSheet() {
  if (WEB) return webScanSheet();
  sheet(`<h2 class="sh">Scanner un code-barres</h2><div class="cam"><video playsinline muted></video><div class="frame"></div><div class="msg" id="camMsg">Démarrage de la caméra …</div></div>
    <label class="f" for="f_code">Ou saisir le numéro<span class="row" style="gap:6px"><input id="f_code" type="text" inputmode="numeric" placeholder="4000000000000"><button class="round" id="codeGo" aria-label="Rechercher">${ic('search')}</button></span></label>`);
  const video = $('.cam video'), cv = document.createElement('canvas'), ctx = cv.getContext('2d', {willReadFrequently: true});
  let reader = null;
  try {
    const hints = new Map(); hints.set(ZXing.DecodeHintType.POSSIBLE_FORMATS, [ZXing.BarcodeFormat.EAN_13, ZXing.BarcodeFormat.EAN_8, ZXing.BarcodeFormat.UPC_A, ZXing.BarcodeFormat.UPC_E, ZXing.BarcodeFormat.CODE_128]);
    hints.set(ZXing.DecodeHintType.TRY_HARDER, true);
    reader = new ZXing.MultiFormatReader(); reader.setHints(hints);
  } catch (e) {}
  const native = 'BarcodeDetector' in window ? new BarcodeDetector({formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128']}) : null;
  let busy = false;
  const found = code => { stopCamera(); Native.vibrate(80); lookup(code); };
  startCamera(video).then(() => {
    const m = $('#camMsg'); if (m) m.textContent = "Place le code-barres dans le cadre";
    U.scanTimer = setInterval(async () => {
      if (busy || !video.videoWidth) return; busy = true;
      try {
        if (native) { const r = await native.detect(video); if (r[0]?.rawValue) { found(r[0].rawValue); return; } }
        if (reader) {
          const vw = video.videoWidth, vh = video.videoHeight, cw = Math.round(vw * .9), ch = Math.round(vh * .4);
          cv.width = cw; cv.height = ch; ctx.drawImage(video, (vw - cw) / 2, (vh - ch) / 2, cw, ch, 0, 0, cw, ch);
          const src = new ZXing.HTMLCanvasElementLuminanceSource(cv), bmp = new ZXing.BinaryBitmap(new ZXing.HybridBinarizer(src));
          try { const r = reader.decode(bmp); if (r) { found(r.getText()); return; } } catch (e) {}
        }
      } catch (e) {} finally { busy = false; }
    }, 250);
  }).catch(() => { const m = $('#camMsg'); if (m) m.textContent = "Caméra non disponible. Saisis le numéro ci-dessous."; });
  $('#codeGo').onclick = () => { const c = $('#f_code').value.replace(/\D/g, ''); if (c.length < 6) { toast("Saisis le numéro sous le code-barres, s'il te plaît."); return; } stopCamera(); lookup(c); };
}
async function lookup(code) {
  sheet(`<h2 class="sh">Recherche du produit</h2><div class="spinner" role="status" aria-label="Chargement"></div><p class="mute" style="text-align:center">${esc(code)}</p>`);
  if (WEB) return webLookup(code);
  try {
    const res = await xfetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}.json?fields=product_name,product_name_de,brands,nutriments,serving_quantity,quantity`);
    const data = await res.json().catch(() => null);
    if (!sheetOpen()) return;
    if (!data || data.status !== 1 || !data.product) throw new Error('notfound');
    const p = data.product, nu = p.nutriments || {};
    const per = {kcal: nu['energy-kcal_100g'] ?? (nu['energy_100g'] ? nu['energy_100g'] / 4.184 : 0), p: nu.proteins_100g || 0, c: nu.carbohydrates_100g || 0, f: nu.fat_100g || 0};
    const name = [p.product_name_de || p.product_name || "Produit", p.brands ? `(${String(p.brands).split(',')[0]})` : ''].filter(Boolean).join(' ');
    portionSheet(name, per, Number(p.serving_quantity) || 100);
  } catch (e) {
    if (!sheetOpen()) return;
    sheet(`<h2 class="sh">Introuvable</h2><p class="mute">Pour ${esc(code)} il n'y a pas de valeurs nutritionnelles dans Open Food Facts${e.message === 'notfound' ? '' : " ou il n'y a pas de connexion"}. Tu peux le noter manuellement.</p><button class="btn" style="--c:var(--teal)" id="toManual">${ic('pencil')}Noter manuellement</button><button class="btn ghost" style="margin-top:10px" data-close>Fermer</button>`);
    $('#toManual').onclick = () => foodSheet(null);
  }
}
function portionSheet(name, per, grams) {
  sheet(`<h2 class="sh">${esc(name)}</h2><p class="small mute" style="margin-top:-6px">Pour 100 g : ${fmt(per.kcal, 0)} kcal, P ${fmt(per.p)} g, K ${fmt(per.c)} g, F ${fmt(per.f)} g</p>
    ${fieldHtml({id: 'g', l: "Quantité", u: 'g', v: grams})}
    <div class="row" style="gap:6px;margin-bottom:10px">${[50, 100, 150, 200, 250].map(g => `<button class="chip preset" style="--c:var(--ind)" data-gram="${g}">${g} g</button>`).join('')}</div>
    <div class="card" id="portOut" style="padding:12px"></div>
    ${fieldHtml({id: 'meal', l: "Repas", type: 'select', v: mealNow(foodTs()), options: MEALS.map(m => [m, m])})}
    <label class="f" for="f_fav">Garder en favori<input id="f_fav" type="checkbox" class="sw"></label>
    <button class="btn" style="--c:var(--ind)" id="portSave">${ic('check')}Noter</button>`);
  const calc = () => { const g = num($('#f_g').value) || 0, k = g / 100; return {n: name, g, kcal: per.kcal * k, p: per.p * k, c: per.c * k, f: per.f * k}; };
  const upd = () => { const x = calc(); $('#portOut').innerHTML = `<div class="big">${fmt(x.kcal, 0)}<small>kcal</small></div><div class="chips" style="margin-top:6px">${chip(`Protéines ${fmt(x.p, 0)} g`, 'zap', '#ec4c6a')}${chip(`Gluc. ${fmt(x.c, 0)} g`, 'wheat', '#f6ad1f')}${chip(`Lipides ${fmt(x.f, 0)} g`, 'droplet', '#3d9cf0')}</div>`; icons(); };
  $('#f_g').addEventListener('input', upd); upd();
  document.querySelectorAll('[data-gram]').forEach(b => b.onclick = () => { $('#f_g').value = b.dataset.gram; upd(); });
  $('#portSave').onclick = () => { const x = calc(); if (!x.g) { toast("Indique une quantité, s'il te plaît."); return; } addFood(x, $('#f_meal').value); if ($('#f_fav').checked && !isFav(x.n)) D.favs.push({n: x.n, g: x.g, kcal: Math.round(x.kcal), p: x.p, c: x.c, f: x.f}); closeSheet(); commit(); toast("Noté"); };
}

/* Training */
function exSheet(id, sets = 3) {
  const e = DATA.ex[id], pl = plannedFor(id, sets), s = suggest(id, sets);
  sheet(`<div style="color:var(--ink)">${figCanvas(id, 230).replace('class="fig"', 'class="fig" style="width:100%;height:230px;display:block"')}</div>
  <h2 style="margin-top:14px;font-size:26px">${esc(e.n)}</h2><div class="mute" style="margin-top:-8px;margin-bottom:12px">${esc(e.eq)}</div>
  <div class="two" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:14px">${[[pl.sets, "séries", 'var(--vio)'], [`${pl.r[0]} à ${pl.r[1]}`, "rép.", 'var(--teal)'], [pl.rest >= 60 ? fmt(pl.rest / 60) + ' min' : pl.rest + ' s', "Pause", 'var(--ind)']].map(x => `<div class="card" style="margin:0;padding:10px;text-align:center"><b style="font-size:18px;color:${x[2]}">${x[0]}</b><div class="small mute">${x[1]}</div></div>`).join('')}</div>
  <div class="card"><b style="color:var(--pro)">${ic('weight')} ${s.w ? `Aujourd'hui : ${fmt(s.w)} kg${perHand(e) ? " par main" : ''}` : "Poids"}</b><div class="small mute">${esc(s.text)}</div>${plates(id, s.w) ? `<div class="small" style="margin-top:6px;font-weight:800">${ic('disc', 'var(--pro)')} ${plates(id, s.w)}</div>` : ''}</div>
  ${exSettings(id)}
  <div class="card"><h3 style="color:var(--ink);margin-bottom:6px">Comment faire</h3>${(e.steps || []).map((x, i) => `<div class="step"><b>${i + 1}</b><span>${esc(x)}</span></div>`).join('')}<div class="small mute">${esc(e.tip)}</div></div>
  <div class="card"><h3 style="color:var(--ora);margin-bottom:6px">Erreurs fréquentes</h3>${(e.mis || []).map(m => `<div class="row" style="margin:6px 0">${ic('circle-x', 'var(--pro)')}<span>${esc(m)}</span></div>`).join('')}</div>
  <a class="btn ghost" style="--c:var(--pro);margin-bottom:10px;text-decoration:none" href="https://www.youtube.com/results?search_query=${encodeURIComponent(e.n + " bonne exécution")}" target="_blank" rel="noopener">${ic('youtube')}Vidéos sur YouTube</a>
  <button class="btn" data-close style="--c:var(--ind)">Terminé</button>`);
  exSettingsWire(id);
}
/* Pro Übung: was man schon schafft, eigener Gewichtsschritt und Notiz zum Gerät */
function exSettings(id) {
  const e = DATA.ex[id], k = D.train.known?.[id] || {}, u = IMP() ? 'lb' : 'kg';
  return `<div class="card"><h3 style="color:var(--ink);margin-bottom:8px">${ic('sliders-horizontal')} Tes valeurs</h3>
    ${e.bw ? '' : `<div class="small mute" style="font-weight:900;margin-bottom:6px">Je fais déjà ça (proprement)</div>
    <div class="row" style="gap:8px;margin-bottom:10px"><input class="inp" id="exKw" inputmode="decimal" placeholder="${u}${perHand(e) ? "/main" : ''}" value="${k.w ? fmt(toU(k.w, 'kg'), 1) : ''}" style="flex:1"><b>×</b><input class="inp" id="exKr" inputmode="numeric" placeholder="${"rép."}" value="${k.r || ''}" style="flex:1"></div>
    <div class="small mute" style="font-weight:900;margin-bottom:6px">${fmtN("Palier de charge sur cet appareil ({n})", u)}</div>
    <input class="inp" id="exStep" inputmode="decimal" placeholder="${fmt(toU(wStep(e), 'kg'), 2)}" value="${D.train.step?.[id] ? fmt(toU(D.train.step[id], 'kg'), 2) : ''}" style="margin-bottom:10px">`}
    <div class="small mute" style="font-weight:900;margin-bottom:6px">Note (ex. siège cran 4)</div>
    <input class="inp" id="exNote" maxlength="80" value="${esc(D.train.note?.[id] || '')}">
    <p class="small mute" style="margin:8px 0 0">Enregistré automatiquement. L'app en déduit ta charge de travail et ne fait que monter.</p></div>`;
}
function exSettingsWire(id) {
  const T = D.train; T.known ||= {}; T.step ||= {}; T.note ||= {};
  const val = s => { const el = $(s); return el ? num(el.value) : null; };
  const upd = () => {
    const w = val('#exKw'), r = val('#exKr'), st = val('#exStep'), n = ($('#exNote')?.value || '').trim();
    if (w > 0 && r > 0) T.known[id] = {w: fromU(w, 'kg'), r: Math.min(Math.round(r), 30), d: Date.now()}; else if ($('#exKw') && !$('#exKw').value && !$('#exKr').value) delete T.known[id];
    if (st > 0) T.step[id] = fromU(st, 'kg'); else delete T.step[id];
    if (n) T.note[id] = n; else delete T.note[id];
    save(); render();
  };
  ['#exKw', '#exKr', '#exStep', '#exNote'].forEach(s => { const el = $(s); if (el) el.addEventListener('change', upd); });
}
/* Alle Übungen des Plans auf einmal: Gewicht × Wiederholungen, die man schon sauber schafft */
function knownSheet() {
  const ids = [...new Set((D.train.mode === 1 && D.train.pick.length ? [customPlan()] : plan()).flatMap(d => d.ex.map(e => e.id)))].filter(id => !DATA.ex[id].bw);
  const u = IMP() ? 'lb' : 'kg', K = D.train.known || {};
  sheet(`<h2 class="sh">Que soulèves-tu déjà ?</h2>
    <p class="mute" style="margin-top:-6px">Pour chaque exercice, note une charge que tu soulèves proprement et combien de fois. L'app en déduit ta charge de travail pour le programme. Laisse vide si tu ne sais pas.</p>
    <div class="list">${ids.map(id => { const e = DATA.ex[id], k = K[id] || {}; return `<div style="align-items:center">${figCanvas(id, 44)}<div style="flex:1;min-width:0"><b style="font-size:14px">${esc(e.n)}</b><div class="row" style="gap:6px;margin-top:6px"><input class="inp" data-kw="${id}" inputmode="decimal" placeholder="${u}${perHand(e) ? "/main" : ''}" value="${k.w ? fmt(toU(k.w, 'kg'), 1) : ''}" style="flex:1;padding:8px"><b>×</b><input class="inp" data-kr="${id}" inputmode="numeric" placeholder="${"rép."}" value="${k.r || ''}" style="flex:1;padding:8px"></div></div></div>`; }).join('')}</div>
    <p class="small mute">Exemple : 60 kg × 8 veut dire que tu soulèves 60 kg huit fois proprement. Pendant la séance, l'app augmente la charge si c'est trop léger.</p>
    <button class="btn" style="--c:var(--pro)" id="knSave">${ic('check')}Enregistrer</button>
    <button class="btn ghost" style="margin-top:10px" data-close>Annuler</button>`);
  $('#knSave').onclick = () => {
    D.train.known ||= {}; let n = 0;
    for (const id of ids) {
      const w = num($(`[data-kw="${id}"]`).value), r = num($(`[data-kr="${id}"]`).value), old = D.train.known[id];
      if (w > 0 && r > 0) { const nw = fromU(w, 'kg'), nr = Math.min(Math.round(r), 30); if (!old || old.w !== nw || old.r !== nr) D.train.known[id] = {w: nw, r: nr, d: Date.now()}; n++; }
      else delete D.train.known[id];
    }
    closeSheet(); commit(); toast(n === 1 ? "1 exercice enregistré" : fmtN("{n} exercices enregistrés", n));
  };
}
/* Mein Studio: abhaken, welche Geräte es gibt. Fehlende kommen nicht mehr in den Plan. */
function gymSheet() {
  const lvl = eqOk;
  const ids = Object.keys(DATA.ex).filter(id => MM[id] && lvl(id)), no = new Set(D.train.noEq || []);
  sheet(`<h2 class="sh">Ma salle</h2>
    <p class="mute" style="margin-top:-6px">Décoche tout ce que ta salle n'a pas. Le programme n'utilisera que le matériel que tu as vraiment.</p>
    <div class="list">${ids.map(id => `<div><label style="display:flex;align-items:center;gap:12px;flex:1;cursor:pointer">${figCanvas(id, 40)}<div style="flex:1;min-width:0"><b style="font-size:14px">${esc(DATA.ex[id].n)}</b><div class="small mute">${esc(DATA.ex[id].eq)}</div></div><input type="checkbox" data-gym="${id}" ${no.has(id) ? '' : 'checked'} style="width:24px;height:24px;flex:none;accent-color:var(--teal)"></label></div>`).join('')}</div>
    <button class="btn" style="--c:var(--teal);margin-top:12px" id="gymSave">${ic('check')}Enregistrer</button>
    <button class="btn ghost" style="margin-top:10px" data-close>Annuler</button>`);
  $('#gymSave').onclick = () => {
    const keep = (D.train.noEq || []).filter(id => !ids.includes(id));
    D.train.noEq = keep.concat(ids.filter(id => !$(`[data-gym="${id}"]`).checked));
    D.train.dayIndex = D.train.dayIndex % plan().length;
    closeSheet(); commit(); toast("Salle enregistrée");
  };
}
const noEqAdd = id => { D.train.noEq = [...new Set([...(D.train.noEq || []), id])]; };
/* Gerät besetzt: Alternative, später machen oder heute überspringen */
function busySheet(ei) {
  const s = D.session, cur = s.ex[ei], alts = alternatives(cur.id).filter(a => !s.ex.some(x => x.id === a)), last = ei === s.ex.length - 1;
  sheet(`<h2 class="sh">Machine occupée ?</h2><p class="mute" style="margin-top:-6px">${esc(DATA.ex[cur.id].n)} : que veux-tu faire ?</p>
    ${alts.length ? `<div class="small mute" style="font-weight:900;margin:4px 0 6px">Alternative, mêmes muscles</div><div class="list">${alts.slice(0, 4).map(a => `<div role="button" tabindex="0" data-alt="${a}" style="cursor:pointer">${figCanvas(a, 52)}<div style="flex:1"><b>${esc(DATA.ex[a].n)}</b><div class="small mute">${esc(DATA.ex[a].eq)}</div></div>${ic('chevron-right')}</div>`).join('')}</div>` : ''}
    ${last ? '' : `<button class="btn ghost" style="--c:var(--ind);margin-top:10px" id="bzLater">${ic('clock')}Le faire plus tard, le mettre à la fin</button>`}
    <button class="btn ghost" style="--c:var(--ora);margin-top:10px" id="bzSkip">${ic('skip-forward')}Sauter aujourd'hui</button>
    ${alts.length ? `<button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="bzNoEq">${ic('ban')}Pas dans ma salle</button>` : ''}
    <button class="btn ghost" style="margin-top:10px" data-close>Annuler</button>`);
  const ne = $('#bzNoEq'); if (ne) ne.onclick = () => { noEqAdd(cur.id); s.ex[ei] = makeSessionEx(alts[0], cur.sets.length); closeSheet(); commit(); toast(fmtN("Ne sera plus dans le programme. Aujourd'hui : {n}", DATA.ex[alts[0]].n)); };

  $('#sbg').addEventListener('click', e => { const el = e.target.closest('[data-alt]'); if (!el) return; s.ex[ei] = makeSessionEx(el.dataset.alt, cur.sets.length); closeSheet(); commit(); toast("Exercice remplacé"); });
  const later = $('#bzLater'); if (later) later.onclick = () => { s.ex.push(s.ex.splice(ei, 1)[0]); closeSheet(); commit(); toast("Mis à la fin"); };
  $('#bzSkip').onclick = () => { cur.skipped = true; closeSheet(); commit(); };
}
function swapSheet(ei) {
  const cur = D.session.ex[ei], alts = alternatives(cur.id).filter(a => !D.session.ex.some(x => x.id === a));
  if (!alts.length) { toast("Aucune alternative adaptée disponible."); return; }
  sheet(`<h2 class="sh">Remplacer l'exercice</h2><p class="mute" style="margin-top:-6px">Au lieu de ${esc(DATA.ex[cur.id].n)}, mêmes muscles :</p>
    <div class="list">${alts.map(a => `<div role="button" tabindex="0" data-alt="${a}" style="cursor:pointer">${figCanvas(a, 52)}<div style="flex:1"><b>${esc(DATA.ex[a].n)}</b><div class="small mute">${esc(DATA.ex[a].eq)}</div></div></div>`).join('')}</div>
    ${!D.session.custom ? `<label class="f" for="swapKeep" style="margin-top:10px">Garder aussi dans le plan à l'avenir<input id="swapKeep" type="checkbox" class="sw"></label>` : ''}
    <button class="btn ghost" style="margin-top:6px" data-close>Annuler</button>`);
  $('#sbg').addEventListener('click', e => {
    const el = e.target.closest('[data-alt]'); if (!el) return;
    const a = el.dataset.alt, keep = $('#swapKeep')?.checked;
    if (keep) { const sw = D.train.swaps || (D.train.swaps = {}); const orig = Object.keys(sw).find(k => sw[k] === cur.id) || cur.id; if (orig === a) delete sw[orig]; else sw[orig] = a; planCache = {}; }
    D.session.ex[ei] = makeSessionEx(a, cur.sets.length);
    closeSheet(); commit();
  });
}
/* ---------- Meine Pläne: gespeicherte Pläne und Vorlagen nach Muskelgruppe ---------- */
function libSave(name, ex) {
  const L = D.train.saved = D.train.saved || [], clean = ex.filter(e => DATA.ex[e.id]).map(e => ({id: e.id, sets: e.sets}));
  const old = L.find(x => x.name === name);
  if (old) { old.ex = clean; old.d = Date.now(); return old; }
  const p = {id: uid(), name: String(name).slice(0, 40), ex: clean, d: Date.now()}; L.unshift(p); return p;
}
/* Vorlage für eine Muskelauswahl berechnen, ohne die eigene Auswahl zu verändern */
function presetPlan(pick) { const keep = D.train.pick; D.train.pick = pick.slice(); try { return customBase(); } finally { D.train.pick = keep; } }
/* Der Plan, der gerade angezeigt wird (eigene Auswahl oder nächster Tag im Wochenplan) */
function currentPlan() {
  if (D.train.mode === 1) { const c = D.train.pick.length ? customPlan() : null; return c ? {name: c.title, ex: c.ex} : null; }
  const days = plan(), d = days[D.train.dayIndex % days.length]; return d ? {name: d.t, ex: d.ex} : null;
}
const planSum = ex => `${fmtN("{n} exercices", ex.length)}, ${fmtN("{n} séries", ex.reduce((n, e) => n + e.sets, 0))}`;
function myPlansSheet() {
  const L = D.train.saved || [], cur = currentPlan();
  sheet(`<h2 class="sh">Mes programmes</h2>
    <p class="mute" style="margin-top:-6px">Lance tes programmes enregistrés quand tu veux. Ils s'enregistrent à la fin d'une séance modifiée, dans « Ton progrès » ou ici.</p>
    ${cur && cur.ex.length ? `<div class="card" style="padding:12px"><div class="small mute" style="font-weight:900;margin-bottom:6px">Enregistrer le programme actuel : ${esc(cur.name)}</div><div class="row" style="gap:8px"><input class="inp" id="plName" maxlength="40" value="${esc(cur.name)}" style="flex:1"><button class="btn" style="--c:var(--ind);width:auto;padding:10px 14px" id="plSave">${ic('save')}Enregistrer</button></div></div>` : ''}
    <div class="section-title">Enregistré</div>
    ${L.length ? `<div class="list">${L.map(p => `<div class="item" data-lib="${p.id}" role="button" tabindex="0">${tile('clipboard-list', 'var(--ind)')}<div style="flex:1;min-width:0"><b>${esc(p.name)}</b><div class="small mute">${planSum(p.ex)}, ${fdate(p.d)}</div></div>${ic('chevron-right', 'var(--mute)')}</div>`).join('')}</div>` : "<p class=\"small mute\">Aucun programme enregistré pour l'instant.</p>"}
    <div class="section-title">Modèles par groupe musculaire</div>
    <div class="list">${PRESETS.map((pr, i) => { const c = presetPlan(pr[1]); return `<div class="item" data-libpre="${i}" role="button" tabindex="0">${tile('dumbbell', 'var(--vio)')}<div style="flex:1;min-width:0"><b>${esc(pr[0])}</b><div class="small mute">${planSum(c.ex)}, ${fmtN("environ {n} min", c.min)}</div></div>${ic('chevron-right', 'var(--mute)')}</div>`; }).join('')}</div>
    <p class="small mute">Les modèles s'adaptent à ton matériel, ton temps et ton expérience.</p>
    <button class="btn ghost" style="margin-top:10px" data-close>Fermer</button>`);
  const sv = $('#plSave'); if (sv) sv.onclick = () => { const n = ($('#plName').value || '').trim() || cur.name; libSave(n, cur.ex); save(); toast("Programme enregistré"); myPlansSheet(); };
  document.querySelectorAll('[data-lib]').forEach(el => el.onclick = () => { const p = (D.train.saved || []).find(x => x.id === el.dataset.lib); if (p) planDetail(p, false); });
  document.querySelectorAll('[data-libpre]').forEach(el => el.onclick = () => { const pr = PRESETS[+el.dataset.libpre], c = presetPlan(pr[1]); planDetail({name: pr[0], ex: c.ex, pick: pr[1]}, true); });
}
function planDetail(p, preset) {
  const ex = p.ex.filter(e => DATA.ex[e.id]), off = ex.filter(e => !avail(e.id)).length;
  sheet(`<h2 class="sh">${esc(p.name)}</h2><p class="mute" style="margin-top:-6px">${planSum(ex)}${preset ? '' : `, ${fmtN("enregistré le {n}", fdate(p.d))}`}</p>
    <div class="list">${ex.map(e => exRow(e.id, e.sets)).join('')}</div>
    ${off ? `<p class="small" style="color:var(--ora);font-weight:800">${fmtN("{n} exercices ne correspondent pas à ton matériel.", off)}</p>` : ''}
    <button class="btn" style="--c:var(--vio);margin-top:12px" id="plStart">${ic('play')}Commencer la séance</button>
    ${preset ? `<button class="btn ghost" style="--c:var(--ind);margin-top:10px" id="plKeep">${ic('save')}Enregistrer dans « Mes programmes »</button><button class="btn ghost" style="--c:var(--teal);margin-top:10px" id="plPick">${ic('target')}Reprendre comme ma sélection</button>`
      : `<div class="row" style="gap:8px;margin-top:10px"><input class="inp" id="plRen" maxlength="40" value="${esc(p.name)}" style="flex:1"><button class="btn ghost" style="--c:var(--ind);width:auto;padding:10px 14px" id="plRenGo">${ic('pencil')}Renommer</button></div>
         <button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="plDel">${ic('trash-2')}Supprimer le programme</button>`}
    <button class="btn ghost" style="margin-top:10px" id="plBack">${ic('arrow-left')}Retour</button>`);
  $('#plStart').onclick = () => { if (D.session) { toast("Termine d'abord la séance en cours."); return; } closeSheet(); startSession(0, {title: p.name, ex, libId: preset ? null : p.id}); };
  $('#plBack').onclick = () => myPlansSheet();
  if (preset) {
    $('#plKeep').onclick = () => { libSave(p.name, ex); save(); toast("Enregistré dans « Mes programmes »"); myPlansSheet(); };
    $('#plPick').onclick = () => { D.train.mode = 1; D.train.pick = p.pick.slice(); closeSheet(); commit(); };
  } else {
    $('#plRenGo').onclick = () => { const n = ($('#plRen').value || '').trim(); if (!n) return; p.name = n.slice(0, 40); save(); toast("Renommé"); planDetail(p, false); };
    $('#plDel').onclick = () => confirmSheet(fmtN("Supprimer le programme « {n} » ?", p.name), "Supprimer", () => { D.train.saved = (D.train.saved || []).filter(x => x !== p); commit(); myPlansSheet(); });
  }
}
/* Im Training eine Übung dazunehmen, nach Muskel sortiert */
function addExSheet() {
  const s = D.session; if (!s) return;
  const have = new Set(s.ex.map(e => e.id)), groups = MUSCLES.map(([k, n]) => [n, Object.keys(MM).filter(id => avail(id) && !have.has(id) && primaryOf(id)[0] === k)]).filter(g => g[1].length);
  sheet(`<h2 class="sh">Ajouter un exercice</h2>
    ${groups.map(([n, ids]) => `<div class="section-title">${esc(n)}</div><div class="list">${ids.map(id => `<button class="row" data-addex="${id}" style="width:100%;text-align:left;background:none;border:0;padding:6px 0;gap:10px;align-items:center;color:inherit;font:inherit">${figCanvas(id, 40)}<div style="flex:1"><b style="font-size:14px">${esc(DATA.ex[id].n)}</b><div class="small mute">${esc(DATA.ex[id].eq)}</div></div>${ic('plus')}</button>`).join('')}</div>`).join('')}
    <button class="btn ghost" style="margin-top:12px" data-close>Annuler</button>`);
  document.querySelectorAll('[data-addex]').forEach(b => b.onclick = () => { s.ex.push(makeSessionEx(b.dataset.addex, 3)); closeSheet(); commit(); toast(fmtN("{n} ajouté", DATA.ex[b.dataset.addex].n)); setTimeout(() => { const sc = $('#screen'); if (sc) sc.scrollTop = sc.scrollHeight; }, 350); });
}
function finishWorkout() {
  const s = D.session, sets = [];
  /* Wurde der Ablauf geändert? Dann am Ende anbieten, ihn für nächstes Mal zu speichern */
  const now = s.ex.map(e => ({id: e.id, sets: e.sets.length})), changed = s.modKey && s.base && JSON.stringify(now) !== JSON.stringify(s.base);
  U.modPend = changed ? {key: s.modKey, ex: now} : null;
  s.ex.forEach(e => e.sets.forEach((x, i) => { if (x.done) sets.push({ex: e.id, i, w: x.w || 0, r: x.r || 0, rir: x.rir === '' || x.rir == null ? undefined : +x.rir}); }));
  if (s.deload) { D.train.deloadWeek = weekStart(Date.now()); D.train.deloadDone = weekStart(Date.now()) + 7 * DAY; D.train.deloadUntil = 0; }
  const min = Math.max(1, Math.round((Date.now() - s.start) / 60000)), vol = sets.reduce((m, x) => m + x.w * x.r, 0);
  const prev = new Set(D.workouts.filter(w => w.kind === 'kraft').flatMap(w => (w.sets || []).map(x => x.ex)));
  const records = [...new Set(sets.map(x => x.ex))].filter(id => { if (!prev.has(id)) return false; const h = exHistory(id), best = Math.max(...h.map(x => x.rm), 0), now = Math.max(...sets.filter(x => x.ex === id && x.w > 0).map(x => x.r === 1 ? x.w : x.w * (1 + x.r / 30)), 0); return now > best + .01; });
  const wk = {id: uid(), d: s.start, kind: 'kraft', title: s.title, planIndex: s.planIndex, modKey: s.modKey, min, sets, deload: !!s.deload};
  D.workouts.push(wk); hcPush([hcWorkout(wk)]);
  sortBy('workouts');
  if (!s.custom) D.train.dayIndex = (s.planIndex + 1) % plan().length;
  D.session = null; Native.cancel(2);
  commit();
  sheet(`<div style="text-align:center"><svg class="trophy" viewBox="0 0 120 120" width="130" height="130" aria-hidden="true"><circle cx="60" cy="64" r="54" fill="#d79a00"/><circle cx="60" cy="58" r="54" fill="#f6ad1f"/><path d="M38 34h44v14c0 16-10 26-22 26S38 64 38 48z" fill="#fff"/><path d="M38 40H28c0 12 6 18 14 18M82 40h10c0 12-6 18-14 18" stroke="#fff" stroke-width="5" fill="none"/><rect x="54" y="72" width="12" height="12" fill="#fff"/><rect x="44" y="84" width="32" height="8" rx="3" fill="#fff"/></svg>
    <h2>Bien joué !</h2><p class="mute" style="margin-top:-6px">${esc(s.title)} terminé</p>
    <div class="two" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:14px 0">${[[min, "Minutes", 'var(--ind)'], [sets.length, "séries", 'var(--teal)'], [fmt(burned(wk), 0), "kcal brûlées", 'var(--ora)']].map(x => `<div class="card" style="margin:0;padding:10px"><b style="font-size:20px;color:${x[2]}">${x[0]}</b><div class="small mute">${x[1]}</div></div>`).join('')}</div>
    ${records.length ? `<div class="card" style="text-align:left">${head("Nouveaux records", 'trophy', '#e2a400')}${records.map(id => `<div class="small" style="font-weight:800">${esc(DATA.ex[id].n)}</div>`).join('')}</div>` : ''}
    ${U.modPend ? `<div class="card" style="text-align:left">${head("Séance modifiée", 'pencil', 'var(--ind)')}<p class="small mute" style="margin:0 0 10px">Tu as modifié des exercices ou des séries. Le programme doit-il être ainsi la prochaine fois ?</p><button class="btn" style="--c:var(--ind)" id="modSave">${ic('save')}Enregistrer pour la prochaine fois</button></div>` : ''}
    <button class="btn" data-close style="--c:var(--teal)">Suivant</button></div>`);
  const ms = $('#modSave'); if (ms) ms.onclick = () => { const p = U.modPend; if (!p) return; if (p.key.startsWith('lib:')) { const lp = (D.train.saved || []).find(x => 'lib:' + x.id === p.key); if (lp) { lp.ex = p.ex; lp.d = Date.now(); } } else { D.train.mods = {...(D.train.mods || {}), [p.key]: p.ex}; libSave(s.title.replace(/ \(leicht\)$/, ''), p.ex); } U.modPend = null; commit(); ms.disabled = true; ms.innerHTML = ic('check') + "Enregistré"; toast("Programme enregistré, aussi dans « Mes programmes »"); };
  confetti();
}
/* Vergleich mit dem Mal davor für eine Übung dieser Einheit */
function wkTrend(w, id, ss) {
  const best = Math.max(0, ...ss.filter(s => s.w > 0 && s.r > 0).map(s => s.r === 1 ? s.w : s.w * (1 + s.r / 30))); if (!best) return '';
  const h = exHistory(id), i = h.findIndex(x => dayKey(x.d) === dayKey(w.d)); if (i <= 0) return `<div class="small" style="color:var(--ind);font-weight:800">Première fois</div>`;
  const pct = (best / h[i - 1].rm - 1) * 100;
  return `<div class="small" style="color:${pct > .5 ? 'var(--teal)' : pct < -.5 ? 'var(--ora)' : 'var(--mute)'};font-weight:800">${pct > .5 ? '+' + fmt(pct, 0) + ' % ' + "plus fort que la dernière fois" : pct < -.5 ? fmt(pct, 0) + " % par rapport à la dernière fois" : "Comme la dernière fois"}</div>`;
}
/* Eine erledigte Einheit als aktuellen Plan übernehmen */
function wkToPlan(w, by) {
  const ex = Object.entries(by).filter(([id]) => DATA.ex[id]).map(([id, ss]) => ({id, sets: Math.max(1, Math.min(10, ss.length))}));
  let key = w.modKey || (w.planIndex >= 0 ? `w${Math.min(Math.max(D.train.days, 2), 6)}:${w.planIndex}` : modKey(true));
  const m = key.match(/^w(\d):(\d+)$/), c = key.match(/^c:([^:]*):(\d+)$/);
  if (m) { D.train.mode = 0; D.train.days = +m[1]; D.train.dayIndex = +m[2]; }
  else if (c) { D.train.mode = 1; if (c[1]) D.train.pick = c[1].split('+'); D.train.cdur = +c[2]; }
  D.train.mods = {...(D.train.mods || {}), [key]: ex};
  libSave(`${w.title || "Training"} (${fdate(w.d)})`, ex);
  const off = ex.filter(e => !avail(e.id)).length;
  closeSheet(); commit(); toast(off ? fmtN("Programme enregistré. {n} exercices ne correspondent pas à ton matériel et seront ignorés.", off) : "Enregistré comme programme actuel");
}
function workoutSheet(w) {
  const by = {};
  for (const s of w.sets || []) (by[s.ex] = by[s.ex] || []).push(s);
  sheet(`<h2 class="sh">${esc(w.title || "Musculation")}</h2><p class="mute" style="margin-top:-6px">${fdate(w.d)}, ${ftime(w.d)}, ${fmt(w.min, 0)} min</p>
    <label class="f" for="f_wkcal">${ic('flame', 'var(--ora)')} Brûlé<span class="row" style="gap:6px"><input id="f_wkcal" type="text" inputmode="numeric" value="${w.kcal ?? ''}" placeholder="${burned({...w, kcal: undefined})}"><span class="small mute">kcal</span></span></label>
    <p class="small mute" style="margin-top:-4px">Laisse vide pour l'estimation (${burned({...w, kcal: undefined})} kcal) ou saisis la valeur de ta montre.</p>
    ${Object.entries(by).map(([id, ss]) => { const tr = wkTrend(w, id, ss); return `<div class="card" style="padding:12px;cursor:pointer" data-wkprog="${id}"><div class="row" style="gap:10px;align-items:center">${DATA.ex[id] ? figCanvas(id, 40) : ''}<div style="flex:1;min-width:0"><b>${esc(DATA.ex[id]?.n || id)}</b><div class="small mute">${ss.map(s => `${fmt(s.w)} kg × ${s.r}`).join(', ')}</div>${tr}</div>${ic('chevron-right', 'var(--mute)')}</div></div>`; }).join('') || "<p class=\"mute\">Aucune série enregistrée.</p>"}
    ${Object.keys(by).some(id => DATA.ex[id]) ? `<button class="btn" style="--c:var(--ind);margin-bottom:10px" id="wkPlan">${ic('save')}Enregistrer comme programme actuel</button><p class="small mute" style="margin:-4px 0 12px">Les exercices et le nombre de séries de cette séance deviennent ton programme pour ce jour et seront les prochains.</p>` : ''}
    <button class="btn ghost" style="--c:var(--pro)" id="wkDel">${ic('trash-2')}Supprimer la séance</button><button class="btn" style="margin-top:10px" data-close>Terminé</button>`);
  $('#f_wkcal').addEventListener('change', () => { const v = num($('#f_wkcal').value); w.kcal = v == null ? undefined : Math.round(v); hcPush([hcWorkout(w)]); save(); render(); });
  document.querySelectorAll('[data-wkprog]').forEach(c => c.onclick = () => { if (DATA.ex[c.dataset.wkprog]) progSheet(c.dataset.wkprog); });
  const wp = $('#wkPlan'); if (wp) wp.onclick = () => wkToPlan(w, by);
  $('#wkDel').onclick = () => confirmSheet("Supprimer la séance ?", "Supprimer", () => { D.workouts = D.workouts.filter(x => x !== w); hcDel('workout', w.id); commit(); });
}
function progSheet(id) {
  const h = exHistory(id), e = DATA.ex[id];
  sheet(`<h2 class="sh">${esc(e.n)}</h2><p class="mute" style="margin-top:-6px">Maximum estimé pour 1 répétition</p>
    ${h.length >= 2 ? `<div style="color:var(--ink)">${lineChart(h.map(x => [x.d, x.rm]), '#ec4c6a', {h: 150, dots: true})}</div><div class="row between small mute" style="margin-top:6px"><span>${fdate(h[0].d)}</span><span>${fdate(h[h.length - 1].d)}</span></div>` : "<p class=\"small mute\">À partir de 2 séances, tu verras la courbe ici.</p>"}
    <div class="card" style="margin-top:12px">${h.slice(-8).reverse().map(x => `<div class="row between" style="margin:6px 0"><span>${fdate(x.d)}</span><span class="num"><b>${fmt(x.w)} kg</b> <span class="mute">≈ ${fmt(x.rm)} kg max</span></span></div>`).join('')}</div>
    <button class="btn" data-close>Terminé</button>`);
}
function runSheet(item, tread) {
  if (item?.gps) return runDetail(item);
  tread = item ? !!item.tread : !!tread;
  formSheet({title: (item ? "Modifier la course" : "Noter une course") + (tread ? " (tapis)" : ''), col: 'var(--teal)', fields: [{id: 'd', l: "Moment", type: 'datetime', v: item ? item.d : Date.now()}, {id: 'km', l: "Distance", u: 'km', v: item?.km ?? ''}, {id: 'min', l: "Durée", u: 'min', v: item?.min ?? D.settings.runMinutes},
    tread ? {id: 'incline', l: "Inclinaison du tapis", u: '%', v: item?.incline, ph: "p. ex. 2"} : {id: 'gain', l: "Dénivelé positif", u: 'm', v: item?.gain, ph: 'optional'},
    {id: 'hr', l: "Pouls moyen", u: 'bpm', v: item?.hr, ph: 'optional'}, {id: 'kcal', l: "Brûlé", u: 'kcal', v: item?.kcal, ph: "vide = estimation"}],
    extra: "<p class=\"small mute\">L'estimation utilise la distance, l'allure, l'inclinaison ou le dénivelé et ton poids. Une valeur de ta montre est prioritaire.</p>",
    onSave: x => {
      if (!x.min) { toast("Indique la durée, s'il te plaît."); return false; }
      const e = {d: x.d, km: x.km || 0, min: x.min, hr: x.hr || undefined, kcal: x.kcal == null ? undefined : Math.round(x.kcal), tread: tread || undefined, incline: tread && x.incline ? x.incline : undefined, gain: !tread && x.gain ? Math.round(x.gain) : undefined};
      let entry = item;
      if (item) Object.assign(item, e); else { entry = {id: uid(), kind: 'lauf', ...e}; D.workouts.push(entry); }
      sortBy('workouts');
      hcPush([hcWorkout(entry)]);
    },
    onDelete: item ? () => { D.workouts = D.workouts.filter(w => w !== item); hcDel('run', item.id); } : null});
}


/* ---------- Tempo der Abnahme ---------- */
function weightTrend() {
  let t = null, prev = null;
  return D.weights.map(w => {
    if (t === null) t = w.kg;
    else { const dt = Math.max((w.d - prev) / DAY, .0001); t += (1 - Math.exp(-dt / 7)) * (w.kg - t); }
    prev = w.d;
    return {d: w.d, kg: w.kg, t};
  });
}
/* Steigung der Messwerte der letzten bis zu 28 Tage (kleinste Quadrate) */
function weeklyRate() {
  const last = lastW(); if (!last) return null;
  const pts = D.weights.filter(w => w.d >= last.d - 28 * DAY);
  if (pts.length < 3 || last.d - pts[0].d < 6 * DAY) return null;
  const xs = pts.map(p => (p.d - pts[0].d) / DAY), ys = pts.map(p => p.kg), n = pts.length;
  const mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n;
  const sxx = xs.reduce((s, x) => s + (x - mx) ** 2, 0); if (!sxx) return null;
  const slope = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0) / sxx;
  const kg = slope * 7, ref = weightTrend().slice(-1)[0].t;
  return {kg, pct: kg / ref * 100, days: Math.round(last.d - pts[0].d) / DAY};
}
/* Vergleich der fettfreien Masse (aus Körperfett) und Muskelmasse über bis zu 8 Wochen */
function leanCheck() {
  const last = lastW(); if (!last) return null;
  const withBf = D.weights.filter(w => w.bf != null && w.d >= last.d - 56 * DAY);
  if (withBf.length < 2) return null;
  const a = withBf[0], b = withBf[withBf.length - 1];
  if (b.d - a.d < 14 * DAY) return null;
  const leanA = a.kg * (1 - a.bf / 100), leanB = b.kg * (1 - b.bf / 100);
  const lost = a.kg - b.kg, leanLost = leanA - leanB;
  const muA = withBf.find(w => w.mu != null), muB = [...withBf].reverse().find(w => w.mu != null);
  return {weeks: (b.d - a.d) / DAY / 7, lost, leanLost, share: lost > .5 ? leanLost / lost : null, muLost: muA && muB && muA !== muB ? muA.mu - muB.mu : null, from: a.d};
}
function tempoCard() {
  const r = weeklyRate();
  if (!r) return `<section class="card">${head("Allure", 'gauge', 'var(--ind)')}<p class="small mute" style="margin:0">À partir de 3 mesures sur au moins une semaine, tu verras ici à quelle vitesse tu perds du poids.</p></section>`;
  const losing = r.kg < 0, p = Math.abs(r.pct);
  const col = !losing ? 'var(--mute)' : p > 1 ? 'var(--ora)' : p >= .25 ? 'var(--teal)' : 'var(--ind)';
  const g = macroGoals(), lc = leanCheck();
  let msg = '';
  if (losing && p > 1) msg = `<div class="small note" style="display:flex;gap:8px;padding:10px 12px;border-radius:12px;background:color-mix(in srgb,var(--ora) 12%,transparent);color:var(--ora);font-weight:800;margin-top:10px">${ic('triangle-alert')}<span>Plus rapide que les 0,5 à 1 % par semaine souvent recommandés. Tu perds alors facilement du muscle aussi : atteins ton objectif de protéines (${g.p} g) et fais de la musculation 2 à 3× par semaine. Si tu perds très vite, parles-en à ton médecin.</span></div>`;
  else if (losing && p >= .25) msg = `<p class="small mute" style="margin:8px 0 0">Dans la zone de 0,5 à 1 % par semaine, considérée comme bien faisable.</p>`;
  else if (!losing) msg = `<p class="small mute" style="margin:8px 0 0">Pas de perte en ce moment. Les jours isolés varient à cause de l'eau et des repas, regarde la courbe de tendance.</p>`;
  let lean = '';
  if (lc && lc.share != null && lc.lost > 0) {
    const bad = lc.leanLost > 1.5 || (lc.share > .35 && lc.leanLost > .5);
    lean = `<div style="margin-top:12px"><div class="row between small"><b>Dont masse maigre</b><b style="color:${bad ? 'var(--ora)' : 'var(--teal)'}">${fmt(Math.max(lc.share, 0) * 100, 0)} %</b></div>${bar(Math.max(lc.share, 0), bad ? 'var(--ora)' : 'var(--teal)')}<div class="small mute" style="margin-top:4px">${fmt(lc.lost)} kg de moins en ${fmt(lc.weeks, 0)} semaines, dont ${fmt(Math.max(lc.leanLost, 0))} kg de masse maigre${lc.muLost != null ? `, masse musculaire selon la balance ${lc.muLost > 0 ? '−' : '+'}${fmt(Math.abs(lc.muLost))} kg` : ''}.</div>
      ${bad ? `<div class="small note" style="display:flex;gap:8px;padding:10px 12px;border-radius:12px;background:color-mix(in srgb,var(--pro) 12%,transparent);color:var(--pro);font-weight:800;margin-top:8px">${ic('biceps-flexed')}<span>Selon la balance, tu perds beaucoup de masse maigre. Plus de protéines, de la musculation régulière et ne pas perdre trop vite aident à garder les muscles. Les balances varient, regarde la tendance sur plusieurs mesures.</span></div>` : ''}</div>`;
  }
  return `<section class="card">${head("Allure", 'gauge', 'var(--ind)', `<span class="small mute">dernière ${fmt(Math.min(r.days, 28), 0)} jours</span>`)}
    <div class="row" style="gap:10px;align-items:baseline"><span style="font-size:32px;font-weight:900;color:${col}">${r.kg > 0 ? '+' : r.kg < 0 ? '−' : ''}${fmt(Math.abs(r.kg), 2)} kg</span><span class="mute">par semaine</span></div>
    <div class="small mute">${losing ? "Cela fait" : "Plus"} ${fmt(p, 2)} % de ton poids par semaine</div>
    ${losing ? `<div style="position:relative;margin-top:12px"><div class="bar" style="--c:${col};position:relative"><span style="position:absolute;left:${.5 / 1.5 * 100}%;width:${.5 / 1.5 * 100}%;top:0;bottom:0;background:color-mix(in srgb,var(--teal) 25%,transparent)"></span><i style="width:${Math.min(p / 1.5, 1) * 100}%"></i></div><div class="row between small mute" style="margin-top:4px"><span>0 %</span><span>0,5 à 1 %</span><span>1,5 %</span></div></div>` : ''}
    ${msg}${lean}</section>`;
}
/* Dosis zum Zeitpunkt jeder Messung: Farbe pro Dosisstufe, Schild bei jedem Dosiswechsel */
const DOSE_COLS = ['#3d9cf0', '#16a896', '#8bbd2f', '#f6ad1f', '#f8832f', '#ec4c6a', '#c2185b', '#9d5cf0', '#5e48c9', '#2a7fb8'];
function doseCmp() {
  const cnt = {}; for (const i of D.inj) if (i.mg > 0) { const k = cmpOf(i); cnt[k] = (cnt[k] || 0) + (CMPS[k].cat === 'glp' ? 1000 : 1); }
  const ks = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]); if (!ks.length) return null;
  return ks.includes(U.doseCmp) ? U.doseCmp : ks[0];
}
function doseInfo(tr) {
  const k = doseCmp(); if (!k || U.doseOff) return null;
  const inj = D.inj.filter(i => cmpOf(i) === k && i.mg > 0).sort((a, b) => a.d - b.d); if (!inj.length) return null;
  const at = t => { let mg = null; for (const i of inj) { if (i.d <= t + DAY / 2) mg = i.mg; else break; } return mg; };
  const ds = tr.map(p => at(p.d)); if (!ds.some(x => x != null)) return null;
  const lv = [...new Set(ds.filter(x => x != null))].sort((a, b) => a - b);
  const col = mg => mg == null ? 'var(--mute)' : DOSE_COLS[lv.indexOf(mg) % DOSE_COLS.length];
  return {k, ds, lv, col};
}
function trendChart(col) {
  const tr = weightTrend(); if (tr.length < 2) return '';
  const di = doseInfo(tr); if (di) return doseChart(tr, di);
  const W = 320, H = 150, x0 = tr[0].d, x1 = tr[tr.length - 1].d;
  let y0 = Math.min(...tr.map(p => Math.min(p.kg, p.t))), y1 = Math.max(...tr.map(p => Math.max(p.kg, p.t)));
  const goal = D.profile?.goalKg; const pad = (y1 - y0) * .12 || 1; y0 -= pad; y1 += pad;
  const X = x => (x - x0) / (x1 - x0 || 1) * W, Y = y => H - (y - y0) / (y1 - y0) * H;
  const path = tr.map((p, i) => `${i ? 'L' : 'M'}${X(p.d).toFixed(1)},${Y(p.t).toFixed(1)}`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="width:100%;height:${H}px;display:block;overflow:visible">
    <defs><linearGradient id="tg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".28"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>
    <path d="${path}L${X(x1)},${H}L${X(x0)},${H}Z" fill="url(#tg)"/>
    ${tr.map(p => `<circle cx="${X(p.d)}" cy="${Y(p.kg)}" r="3" fill="currentColor" fill-opacity=".35" vector-effect="non-scaling-stroke"/>`).join('')}
    <path class="draw" d="${path}" fill="none" stroke="${col}" stroke-width="3.5" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>
  </svg>`;
}

function doseChart(tr, di) {
  const W = 320, H = 170, x0 = tr[0].d, x1 = tr[tr.length - 1].d;
  let y0 = Math.min(...tr.map(p => Math.min(p.kg, p.t))), y1 = Math.max(...tr.map(p => Math.max(p.kg, p.t)));
  const pad = (y1 - y0) * .14 || 1; y0 -= pad; y1 += pad * 2.2;
  const X = x => (x - x0) / (x1 - x0 || 1) * W, Y = y => H - (y - y0) / (y1 - y0) * H;
  /* Linie in Abschnitte gleicher Dosis teilen */
  const segs = []; for (let i = 1; i < tr.length; i++) { const c = di.col(di.ds[i - 1]), last = segs[segs.length - 1]; const a = `${X(tr[i - 1].d).toFixed(1)},${Y(tr[i - 1].t).toFixed(1)}`, b = `${X(tr[i].d).toFixed(1)},${Y(tr[i].t).toFixed(1)}`; if (last && last.c === c) last.d += `L${b}`; else segs.push({c, d: `M${a}L${b}`}); }
  /* Schilder nur beim Wechsel, mit Abstand, damit nichts übereinanderliegt */
  const labels = []; let lastX = -99;
  di.ds.forEach((mg, i) => { if (mg == null || (i && di.ds[i - 1] === mg)) return; const x = X(tr[i].d) / W * 100; if (x - lastX < 15 && labels.length) return; lastX = x; labels.push({x, y: Y(tr[i].t) / H * 100, mg, c: di.col(mg)}); });
  const u = CMPS[di.k].unit || 'mg';
  return `<div style="position:relative">
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="width:100%;height:${H}px;display:block;overflow:visible">
      ${tr.map((p, i) => `<circle cx="${X(p.d)}" cy="${Y(p.kg)}" r="3" fill="${di.col(di.ds[i])}" fill-opacity=".45"/>`).join('')}
      ${segs.map(s => `<path class="draw" d="${s.d}" fill="none" stroke="${s.c}" stroke-width="4" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>`).join('')}
    </svg>
    ${labels.map(l => `<span class="dosetag" style="left:${Math.min(Math.max(l.x, 9), 91)}%;top:calc(${l.y}% - 30px);background:${l.c}">${fmt(l.mg, 2)} ${u}</span>`).join('')}
  </div>
  <div class="row" style="flex-wrap:wrap;gap:6px;margin-top:10px">${di.lv.map(mg => `<span class="small" style="display:inline-flex;align-items:center;gap:5px;font-weight:800"><i style="width:12px;height:12px;border-radius:4px;background:${di.col(mg)};display:inline-block"></i>${fmt(mg, 2)} ${u}</span>`).join('')}</div>`;
}
/* Auswahl über dem Diagramm: Dosis ein/aus und welches Mittel */
function doseBar() {
  const ks = [...new Set(D.inj.filter(i => i.mg > 0).map(cmpOf))]; if (!ks.length) return '';
  return `<div class="row between" style="gap:8px;margin-bottom:8px"><span class="small mute">${U.doseOff ? "Poids et tendance" : "La couleur montre la dose à ce moment"}</span><div class="row" style="gap:6px">${!U.doseOff && ks.length > 1 ? ks.map(k => `<button class="chip preset" style="--c:${cmpCol(k)};${k === doseCmp() ? `background:${cmpCol(k)};color:#fff` : ''}" data-dosecmp="${k}">${esc(CMPS[k].s)}</button>`).join('') : ''}<button class="chip preset" style="--c:var(--vio)" id="doseTog">${ic(U.doseOff ? 'syringe' : 'eye-off')}${U.doseOff ? "Afficher la dose" : "Désactivé"}</button></div></div>`;
}
/* ---------- Spritzstellen-Karte ---------- */
const SITE_POS = {bl: [42, 41], br: [58, 41], tl: [42, 62], tr: [58, 62], al: [29, 32], ar: [71, 32]};
/* Die Figur ist von vorne gezeichnet: „links“ ist die linke Körperseite, also rechts im Bild. Deshalb gespiegelt. */
const sitePos = s => { const p = SITE_POS[s]; return p ? [100 - p[0], p[1]] : [50, 50]; };
function siteInfo() {
  const info = {}; const now = Date.now();
  /* Alter in Kalendertagen, damit „heute“ und „gestern“ zum Datum der Injektion passen */
  for (const s of SITE_IDS) { const last = [...D.inj].reverse().find(i => i.site === s && i.d <= now + DAY); info[s] = last ? Math.max(0, Math.round((dayStart(now) - dayStart(last.d)) / DAY)) : null; }
  return info;
}
function siteMap(selected, interactive) {
  const info = siteInfo(), next = nextSite();
  const body = '<circle cx="50" cy="9" r="7"/><rect x="46.5" y="15" width="7" height="5" rx="2"/><path d="M35 20Q50 16 65 20L67 34Q64 46 63 56H37Q36 46 33 34Z"/><path d="M34.5 21Q27 22 26 31L24 46q3 2 6 0L33 33Z"/><path d="M65.5 21Q73 22 74 31L76 46q-3 2-6 0L67 33Z"/><path d="M24 47 22 62q2.6 1.6 5 0L30 47Z"/><path d="M76 47l2 15q-2.6 1.6-5 0L70 47Z"/><path d="M37 55h12.4l-1 24h-9Z"/><path d="M63 55H50.6l1 24h9Z"/><path d="M39 79h9l-1 19h-6.6Z"/><path d="M61 79h-9l1 19h6.6Z"/>';
  const dots = SITE_IDS.map(s => {
    const [x, y] = sitePos(s), age = info[s], isSel = s === selected, isNext = s === next;
    const col = age === null ? 'var(--teal)' : age < 3 ? 'var(--pro)' : age < 7 ? 'var(--ora)' : 'var(--teal)';
    return `<g ${interactive ? `data-site="${esc(s)}" role="button" aria-label="${esc(siteLabel(s))}" style="cursor:pointer"` : ''}>
      ${isNext && !selected ? `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="var(--ind)" stroke-width="1.6" class="pulse"/>` : ''}
      <circle cx="${x}" cy="${y}" r="${isSel ? 5.6 : 4.4}" fill="${col}" stroke="${isSel ? 'var(--ink)' : 'var(--card)'}" stroke-width="${isSel ? 1.6 : 1.2}"/>
      ${interactive ? `<circle cx="${x}" cy="${y}" r="10" fill="transparent"/>` : ''}
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 100 100" style="width:100%;max-width:230px;display:block;margin:0 auto" role="img" aria-label="Corps avec zones d'injection"><g fill="var(--body)">${body}</g>${dots}</svg>`;
}
function siteLegend() {
  const info = siteInfo(), next = nextSite();
  return `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 12px;margin-top:10px">${SITE_IDS.map(s => { const a = info[s]; const col = a === null ? 'var(--teal)' : a < 3 ? 'var(--pro)' : a < 7 ? 'var(--ora)' : 'var(--teal)'; return `<div class="small row" style="gap:6px"><span style="width:10px;height:10px;border-radius:50%;background:${col};flex:none"></span><span style="flex:1">${esc(siteLabel(s))}</span><b class="mute">${a === null ? "libre" : daysAgo(a)}</b></div>`; }).join('')}</div>
    <div class="small" style="margin-top:10px;font-weight:900;color:var(--ind)">${ic('map-pin')} Prochaine zone : ${esc(siteLabel(next))}</div>`;
}

/* ---------- Fortschrittsfotos ---------- */
const POSES = ["Face", "Profil", "Dos"];
const idb = () => new Promise((res, rej) => { const r = indexedDB.open('reta-photos', 1); r.onupgradeneeded = () => r.result.createObjectStore('p'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const Photos = {
  native: () => IS_APP && typeof AndroidApp.photoSave === 'function',
  web: () => WEB && !!Cloud.assets,
  async save(id, dataUrl) {
    if (Photos.web()) { const r = await Cloud.assets.upload(dataUrlToBlob(dataUrl), {type: 'image/jpeg'}); return {asset: r.id}; }
    if (Photos.native()) { if (!AndroidApp.photoSave(id, dataUrl.split(',')[1])) throw new Error("Échec de l'enregistrement"); return; }
    const db = await idb(); await new Promise((res, rej) => { const t = db.transaction('p', 'readwrite'); t.objectStore('p').put(dataUrl, id); t.oncomplete = res; t.onerror = () => rej(t.error); });
  },
  async get(id) {
    const meta = (D.photos || []).find(p => p.id === id);
    if (meta && meta.asset) return '/_blob/' + meta.asset;
    if (Photos.native()) { const b = AndroidApp.photoLoadAsync ? await AndroidApp.photoLoadAsync(id) : AndroidApp.photoLoad(id); return b ? 'data:image/jpeg;base64,' + b : null; }
    const db = await idb(); return new Promise(res => { const r = db.transaction('p').objectStore('p').get(id); r.onsuccess = () => res(r.result || null); r.onerror = () => res(null); });
  },
  async del(id) {
    const meta = (D.photos || []).find(p => p.id === id);
    if (meta && meta.asset) { if (Cloud.assets) await Cloud.assets.delete(meta.asset).catch(() => {}); return; }
    if (Photos.native()) { AndroidApp.photoDelete(id); return; }
    const db = await idb(); await new Promise(res => { const t = db.transaction('p', 'readwrite'); t.objectStore('p').delete(id); t.oncomplete = res; t.onerror = res; });
  }
};
const photoCache = {};
async function hydratePhotos(root = document) {
  for (const img of root.querySelectorAll('img[data-photo]')) {
    const id = img.dataset.photo;
    if (!photoCache[id]) photoCache[id] = Photos.get(id).catch(() => null);
    const url = await photoCache[id];
    if (url) img.src = url; else img.alt = "Photo manquante";
  }
}
const photoImg = (id, style = '') => `<img data-photo="${esc(id)}" alt="Fortschrittsfoto" style="width:100%;height:100%;object-fit:cover;display:block;background:var(--soft);${style}">`;
function photosCard() {
  const list = D.photos || [];
  const byPose = POSES.map(p => list.filter(x => x.pose === p));
  return `<section class="card" style="margin-top:16px">${head("Photos de progression", 'camera', 'var(--vio)', list.length ? `<span class="small mute">${list.length} Photos</span>` : '')}
    <div class="row" style="gap:10px">${POSES.map((p, i) => { const last = byPose[i][byPose[i].length - 1]; return `<button data-posegal="${p}" style="flex:1;aspect-ratio:3/4;border-radius:14px;border:2px solid var(--line);background:var(--soft);padding:0;overflow:hidden;position:relative">${last ? photoImg(last.id) : `<span style="display:grid;place-items:center;height:100%;color:var(--mute);font-weight:800;font-size:13px">${ic('user-round')}</span>`}<span style="position:absolute;left:6px;bottom:6px;background:#000a;color:#fff;border-radius:8px;padding:2px 7px;font-size:12px;font-weight:800">${p}${byPose[i].length ? ` (${byPose[i].length})` : ''}</span></button>`; }).join('')}</div>
    ${photoMonths()}
    <div class="two" style="margin-top:12px"><button class="btn" style="--c:var(--vio)" id="addPhoto">${ic('camera')}Prendre une photo</button><button class="btn ghost" style="--c:var(--vio)" id="cmpPhoto" ${list.length >= 2 ? '' : 'disabled'}>${ic('columns-2')}Comparer</button></div>
    <p class="small mute" style="margin-bottom:0">Les photos restent uniquement dans l'appli, pas dans ta galerie.</p></section>`;
}
const monthKey = ts => { const d = new Date(ts); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`; };
const monthName = k => { const [y, m] = k.split('-').map(Number); return new Date(y, m - 1, 1).toLocaleDateString(LOC, {month: 'short', year: '2-digit'}); };
function photoMonths() {
  const list = D.photos || [], nowK = monthKey(Date.now());
  const months = [...new Set(list.map(p => monthKey(p.d)))].sort().reverse();
  const missing = !months.includes(nowK);
  const banner = list.length && missing ? `<div class="gbox" style="--c:var(--vio);margin-top:12px">${ic('calendar-plus')}<span><b>Photo du mois pour ${new Date().toLocaleDateString(LOC, {month: 'long'})} manque.</b> Idéalement chaque mois les trois vues, même lumière, même heure.</span></div>` : '';
  if (!months.length) return '';
  return `${banner}<div class="section-title" style="margin-top:14px">Mois après mois</div><div class="pmonths">${months.map(k => { const ps = list.filter(p => monthKey(p.d) === k), front = ps.find(p => p.pose === "Face") || ps[0], kg = ps.find(p => p.kg)?.kg; return `<button data-pmonth="${k}">${photoImg(front.id)}<span><b>${monthName(k)}</b>${kg ? `<small>${fmt(kg)} kg</small>` : ''}<small>${ps.length} ${ps.length === 1 ? "Photo" : "Photos"}</small></span></button>`; }).join('')}</div>`;
}
function photoMonthSheet(k) {
  const ps = (D.photos || []).filter(p => monthKey(p.d) === k);
  const [y, m] = k.split('-').map(Number);
  sheet(`<h2 class="sh">${new Date(y, m - 1, 1).toLocaleDateString(LOC, {month: 'long', year: 'numeric'})}</h2>
    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">${POSES.map(pose => { const p = ps.filter(x => x.pose === pose).pop(); return `<button ${p ? `data-photoview="${p.id}"` : `data-mpose="${pose}"`} style="aspect-ratio:3/4;border:2px solid var(--line);padding:0;border-radius:12px;overflow:hidden;position:relative;background:var(--soft)">${p ? photoImg(p.id) : `<span style="display:grid;place-items:center;height:100%;color:var(--mute)">${ic('camera')}</span>`}<span style="position:absolute;left:4px;bottom:4px;background:#000a;color:#fff;border-radius:6px;padding:1px 6px;font-size:11px;font-weight:800">${pose}</span></button>`; }).join('')}</div>
    <button class="btn" style="--c:var(--vio);margin-top:12px" id="pmCmp" ${D.photos.length >= 2 ? '' : 'disabled'}>${ic('columns-2')}Comparer avec un autre mois</button><button class="btn ghost" style="margin-top:10px" data-close>Terminé</button>`);
  hydratePhotos($('#overlay'));
  $('#sbg').addEventListener('click', e => { const b = e.target.closest('[data-photoview]'); if (b) photoView(b.dataset.photoview); const c = e.target.closest('[data-mpose]'); if (c) photoCaptureSheet(c.dataset.mpose); });
  $('#pmCmp').onclick = () => compareSheet(ps[0]?.pose, ps.find(p => p.pose === (ps[0]?.pose))?.id);
}
function photoCaptureSheet(pose = "Face") {
  U.facing = U.facing || 'environment';
  if (WEB) return webProgressSheet(pose);
  sheet(`<h2 class="sh">Photo de progression</h2>
    <div class="seg" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:10px" id="poseSeg">${POSES.map(p => `<button aria-pressed="${p === pose}" data-pose="${p}">${p}</button>`).join('')}</div>
    <div class="cam"><video playsinline muted style="${U.facing === 'user' ? 'transform:scaleX(-1)' : ''}"></video><div class="msg" id="camMsg">Démarrage de la caméra …</div><div id="countdown" style="position:absolute;inset:0;display:grid;place-items:center;color:#fff;font-size:90px;font-weight:900;text-shadow:0 2px 10px #000;pointer-events:none"></div></div>
    <div class="row" style="gap:8px"><button class="btn" style="--c:var(--vio)" id="snapP">${ic('camera')}Prendre</button><button class="btn ghost" style="--c:var(--vio);width:auto;padding:14px" id="timerP" aria-label="Avec retardateur de 10 secondes">${ic('timer')}10 s</button><button class="btn ghost" style="--c:var(--vio);width:auto;padding:14px" id="flipP" aria-label="Changer de caméra">${ic('switch-camera')}</button></div>
    <label class="btn ghost" style="--c:var(--vio);margin-top:10px">${ic('image')}Depuis la galerie<input type="file" accept="image/*" id="pickP" hidden></label>`);
  let cur = pose;
  $('#poseSeg').onclick = e => { const b = e.target.closest('[data-pose]'); if (!b) return; cur = b.dataset.pose; document.querySelectorAll('#poseSeg button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  const video = $('.cam video');
  const start = async () => {
    stopCamera();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({video: {facingMode: {ideal: U.facing}, width: {ideal: 1600}, height: {ideal: 1600}}, audio: false});
      U.stream = stream; video.srcObject = stream; await video.play().catch(() => {});
      const m = $('#camMsg'); if (m) m.textContent = '';
    } catch (e) { const m = $('#camMsg'); if (m) m.textContent = "Caméra non disponible. Choisis une image dans la galerie."; }
  };
  start();
  const store = async dataUrl => {
    const id = 'p' + uid();
    let extra;
    try { extra = await Photos.save(id, dataUrl); } catch (e) { toast("La photo n'a pas pu être enregistrée."); return; }
    photoCache[id] = Promise.resolve(dataUrl);
    (D.photos = D.photos || []).push({id, d: Date.now(), pose: cur, kg: lastW()?.kg, ...(extra || {})});
    D.photos.sort((a, b) => a.d - b.d);
    closeSheet(); commit(); toast(`Photo «${cur} » enregistrée`);
  };
  const snap = () => {
    if (!U.stream || !video.videoWidth) { toast("Caméra pas encore prête"); return; }
    const k = Math.min(1, 1400 / Math.max(video.videoWidth, video.videoHeight)), cv = document.createElement('canvas');
    cv.width = Math.round(video.videoWidth * k); cv.height = Math.round(video.videoHeight * k);
    const c = cv.getContext('2d'); if (U.facing === 'user') { c.translate(cv.width, 0); c.scale(-1, 1); }
    c.drawImage(video, 0, 0, cv.width, cv.height);
    Native.vibrate(40); store(cv.toDataURL('image/jpeg', .85));
  };
  $('#snapP').onclick = snap;
  $('#timerP').onclick = () => {
    let n = 10; const el = $('#countdown');
    const step = () => { if (!$('#countdown')) return; if (n === 0) { el.textContent = ''; snap(); return; } el.textContent = n; if (n <= 3) Native.vibrate(60); n--; setTimeout(step, 1000); };
    step();
  };
  $('#flipP').onclick = () => { U.facing = U.facing === 'user' ? 'environment' : 'user'; video.style.transform = U.facing === 'user' ? 'scaleX(-1)' : ''; start(); };
  $('#pickP').onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => store(shrink(im, 1400)); im.src = r.result; }; r.readAsDataURL(f); };
}
function poseGallery(pose) {
  const list = (D.photos || []).filter(p => p.pose === pose).reverse();
  sheet(`<h2 class="sh">${pose}</h2>${list.length ? `<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">${list.map(p => `<button data-photoview="${p.id}" style="aspect-ratio:3/4;border:0;padding:0;border-radius:12px;overflow:hidden;position:relative">${photoImg(p.id)}<span style="position:absolute;left:4px;bottom:4px;background:#000a;color:#fff;border-radius:6px;padding:1px 5px;font-size:11px;font-weight:800">${new Date(p.d).toLocaleDateString(LOC, {day: 'numeric', month: 'short'})}</span></button>`).join('')}</div>` : "<p class=\"mute\">Pas encore de photos dans cette vue.</p>"}
    <button class="btn" style="--c:var(--vio);margin-top:12px" id="galAdd">${ic('camera')}Prendre une photo</button><button class="btn ghost" style="margin-top:10px" data-close>Terminé</button>`);
  hydratePhotos($('#overlay'));
  $('#galAdd').onclick = () => photoCaptureSheet(pose);
  $('#sbg').addEventListener('click', e => { const b = e.target.closest('[data-photoview]'); if (b) photoView(b.dataset.photoview); });
}
function photoView(id) {
  const p = (D.photos || []).find(x => x.id === id); if (!p) return;
  sheet(`<div style="border-radius:16px;overflow:hidden;max-height:62vh">${photoImg(id, 'object-fit:contain;max-height:62vh')}</div>
    <div class="row between" style="margin:12px 0"><div><b>${p.pose}</b><div class="small mute">${fdate(p.d)}${p.kg ? `, ${fmt(p.kg)} kg` : ''}</div></div><button class="iconbtn" id="phDel" aria-label="Supprimer la photo">${ic('trash-2', 'var(--pro)')}</button></div>
    <button class="btn" id="phBack">Retour</button>`);
  hydratePhotos($('#overlay'));
  $('#phBack').onclick = () => poseGallery(p.pose);
  $('#phDel').onclick = () => confirmSheet("Supprimer la photo ?", "Supprimer", async () => { await Photos.del(id); delete photoCache[id]; D.photos = D.photos.filter(x => x.id !== id); commit(); });
}
function compareSheet(pose, bId) {
  const avail = POSES.filter(p => (D.photos || []).filter(x => x.pose === p).length >= 2);
  pose = pose && avail.includes(pose) ? pose : avail[0];
  if (!pose) { toast("Prends au moins 2 photos dans la même vue."); return; }
  const list = D.photos.filter(x => x.pose === pose);
  const opts = list.map(p => [p.id, `${new Date(p.d).toLocaleDateString(LOC, {day: 'numeric', month: 'short', year: '2-digit'})}${p.kg ? `, ${fmt(p.kg)} kg` : ''}`]);
  sheet(`<h2 class="sh">Avant et après</h2>
    <div class="seg" style="grid-template-columns:repeat(${POSES.length},minmax(0,1fr));margin-bottom:10px">${POSES.map(p => `<button aria-pressed="${p === pose}" data-cmppose="${p}" ${avail.includes(p) ? '' : 'disabled style="opacity:.4"'}>${p}</button>`).join('')}</div>
    <div class="chips" style="margin-bottom:6px">${[[1, "Il y a 1 mois"], [3, "Il y a 3 mois"], [6, "Il y a 6 mois"], [0, "Première photo"]].map(x => `<button class="chip preset" style="--c:var(--vio)" data-cmpm="${x[0]}">${x[1]}</button>`).join('')}</div>
    ${fieldHtml({id: 'cA', l: "Avant", type: 'select', v: list[0].id, options: opts})}${fieldHtml({id: 'cB', l: "Après", type: 'select', v: list.some(x => x.id === bId) ? bId : list[list.length - 1].id, options: opts})}
    <div id="cmpBox" style="position:relative;aspect-ratio:3/4;border-radius:16px;overflow:hidden;background:var(--soft)">
      <div style="position:absolute;inset:0" id="cmpB"></div><div style="position:absolute;inset:0" id="cmpA"></div>
      <div id="cmpLine" style="position:absolute;top:0;bottom:0;width:3px;background:#fff;box-shadow:0 0 6px #0008;left:50%"></div>
      <span style="position:absolute;left:8px;top:8px;background:#000a;color:#fff;border-radius:8px;padding:2px 8px;font-size:12px;font-weight:800">Avant</span><span style="position:absolute;right:8px;top:8px;background:#000a;color:#fff;border-radius:8px;padding:2px 8px;font-size:12px;font-weight:800">Après</span>
    </div>
    <input type="range" id="cmpR" min="0" max="100" value="50" style="width:100%;margin:14px 0;accent-color:var(--vio)" aria-label="Curseur avant après">
    <p class="small mute" id="cmpInfo"></p><button class="btn" data-close>Terminé</button>`);
  const upd = () => {
    const a = $('#f_cA').value, b = $('#f_cB').value, r = $('#cmpR').value;
    $('#cmpA').innerHTML = photoImg(a); $('#cmpB').innerHTML = photoImg(b);
    $('#cmpA').style.clipPath = `inset(0 ${100 - r}% 0 0)`; $('#cmpLine').style.left = r + '%';
    hydratePhotos($('#cmpBox'));
    const pa = list.find(x => x.id === a), pb = list.find(x => x.id === b);
    $('#cmpInfo').textContent = pa && pb ? `${Math.round(Math.abs(pb.d - pa.d) / DAY)} jours d'écart${pa.kg && pb.kg ? `, ${pb.kg - pa.kg > 0 ? '+' : ''}${fmt(pb.kg - pa.kg)} kg` : ''}` : '';
  };
  $('#f_cA').onchange = upd; $('#f_cB').onchange = upd;
  $('#cmpR').oninput = () => { const r = $('#cmpR').value; $('#cmpA').style.clipPath = `inset(0 ${100 - r}% 0 0)`; $('#cmpLine').style.left = r + '%'; };
  document.querySelectorAll('[data-cmppose]').forEach(b => b.onclick = () => compareSheet(b.dataset.cmppose));
  document.querySelectorAll('[data-cmpm]').forEach(b => b.onclick = () => {
    const after = list.find(x => x.id === $('#f_cB').value) || list[list.length - 1], mo = +b.dataset.cmpm;
    let pick = list[0];
    if (mo) { const target = after.d - mo * 30.4 * DAY; pick = list.filter(x => x.d < after.d).reduce((best, x) => !best || Math.abs(x.d - target) < Math.abs(best.d - target) ? x : best, null) || list[0]; }
    $('#f_cA').value = pick.id; upd();
  });
  upd();
}

/* ---------- Training feiner: Aufwärmen und leichtere Woche ---------- */
function warmupSets(id, work) {
  const e = DATA.ex[id]; if (!e || !e.co || e.bw || !work) return [];
  const step = wStep(e), r = x => Math.max(Math.round(x / step) * step, step);
  return [[.5, 10], [.75, 5]].map(([f, reps]) => ({w: r(work * f), r: reps})).filter((s, i, a) => s.w < work && (i === 0 || s.w > a[i - 1].w));
}
/* Leichtere Woche: nach 6 Trainingswochen mit Krafttraining (einstellbar) eine Woche mit weniger Sätzen und etwas weniger Gewicht */
function deloadState() {
  const every = D.train.deloadEvery;
  if (!every) return {on: !!(D.train.deloadUntil > Date.now()), manual: true, every: 0};
  const strength = D.workouts.filter(w => w.kind === 'kraft');
  if (!strength.length) return {on: false, weeks: 0, every};
  const anchor = Math.max(D.train.deloadDone || 0, strength[0].d);
  const weeksSet = new Set(strength.filter(w => w.d >= weekStart(anchor)).map(w => weekStart(w.d)));
  const thisWeek = weekStart(Date.now());
  const weeks = [...weeksSet].filter(w => w < thisWeek).length;
  const manual = D.train.deloadUntil && D.train.deloadUntil > Date.now();
  if (D.train.deloadWeek === thisWeek) return {on: true, manual, weeks, every};
  return {on: !!manual || weeks >= every - 1, manual, weeks, every};
}

const deloadSets = n => Math.max(n - 1, 2);
/* Gewicht bleibt auch in der leichteren Woche, nur weniger Sätze und mehr Reserve */
const deloadW = (id, w) => w;
function deloadBanner() {
  const st = deloadState(); if (!st.on) return '';
  return `<section class="card" style="border-color:color-mix(in srgb,var(--teal) 50%,var(--line))">${head("Semaine plus légère", 'battery-charging', 'var(--teal)')}
    <p style="margin:0 0 10px">${st.manual ? "Tu as intégré une semaine plus légère." : `Vers ${st.weeks} semaines d'entraînement, une semaine de récupération est prévue.`} Cette semaine : 1 série de moins par exercice, même charge, mais 3 à 4 rép. en réserve. Ensuite on repart avec des forces fraîches.</p>
    <button class="chip preset" style="--c:var(--mute)" id="deloadSkip">M'entraîner normalement cette semaine</button></section>`;
}
function fineCard() {
  const st = deloadState();
  const next = st.every ? Math.max(st.every - 1 - (st.weeks || 0), 0) : null;
  return `<section class="card">${head("Réglages fins", 'settings-2', 'var(--ind)')}
    ${opt('warmup', [[1, "Afficher"], [0, "Désactivé"]], "Séries d'échauffement avant les gros exercices")}
    ${opt('rir', [[1, "Noter"], [0, "Désactivé"]], "Répétitions restantes (réserve) par série")}
    ${opt('restMul', [[1, "Normal"], [1.5, "Plus long"], [2, "Avec partenaire"]], "Repos entre les séries")}
    <p class="small mute" style="margin:-6px 0 12px">${fmtN("Gros exercices : {n}", restLabel(120))}, ${fmtN("petits exercices : {n}", restLabel(75))}. Avec un partenaire vous alternez, donc c'est deux fois plus long.</p>
    ${opt('deloadEvery', [[6, "Toutes les 6 sem."], [8, "Toutes les 8 sem."], [0, "Désactivé"]], "Semaine plus légère pour récupérer")}
    <p class="small mute" style="margin:0">La réserve, c'est : combien de répétitions propres aurais-tu encore pu faire ? Pour prendre du muscle, 0 à 3 c'est bien. L'appli augmente le poids plus vite si tu as souvent beaucoup de réserve.</p>
    ${st.every && !st.on ? `<div class="row between" style="margin-top:10px"><span class="small mute">${next === 0 ? "La semaine prochaine est une semaine plus légère." : `Semaine plus légère dans environ ${next} ${next === 1 ? "Semaine" : "semaines"}.`}</span><button class="chip preset" style="--c:var(--teal)" id="deloadNow">L'intégrer maintenant</button></div>` : ''}
  </section>`;
}


/* ---------- Web-App: Helfer ---------- */
function dataUrlToBlob(u) {
  const [head, b64] = u.split(','), mime = (head.match(/data:([^;]+)/) || [])[1] || 'image/jpeg';
  const bin = atob(b64), arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], {type: mime});
}
const blobToDataUrl = b => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = rej; r.readAsDataURL(b); });
const loadImage = file => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = r.result; }; r.onerror = rej; r.readAsDataURL(file); });
function sampleError(e) {
  const c = e && e.code;
  if (c === 'not_granted') return "Claude n'a pas été autorisé pour cette appli. Tu pourras l'autoriser à la prochaine ouverture.";
  if (c === 'rate_limited') return "Trop de demandes en ce moment ou ta limite d'utilisation est atteinte. Réessaie plus tard.";
  if (c === 'image_rejected') return "L'image n'a pas marché. Prends une autre photo (JPEG ou PNG).";
  if (c === 'invalid_json') return "La réponse était incomplète. Réessaie.";
  if (c === 'session_expired') return "Reconnecte-toi à Claude, s'il te plaît.";
  if (c === 'sampling_disabled' || c === 'capability_disabled') return "Claude n'est pas disponible dans cette vue.";
  return (e && e.message) || "Erreur inconnue. Réessaie.";
}
function webPhotoSheet() {
  sheet(`<h2 class="sh">Photo du repas</h2>
    <label class="btn" style="--c:var(--ora)">${ic('camera')}Prendre une photo<input type="file" accept="image/*" capture="environment" id="wpCam" hidden></label>
    <label class="btn ghost" style="--c:var(--ora);margin-top:10px">${ic('image')}Depuis la galerie<input type="file" accept="image/*" id="wpPick" hidden></label>
    <div id="wpPrev" style="margin-top:12px"></div>
    <textarea id="photoNote" placeholder="Facultatif : qu'y a-t-il dessus ou combien ? p. ex. « grosse portion, avec huile d'olive »" style="min-height:64px;margin-top:10px"></textarea>
    <button class="btn" style="--c:var(--ora)" id="wpGo" disabled>${ic('sparkles')}Analyser</button>
    <p class="small mute">Claude estime les valeurs nutritionnelles via ton compte Claude.</p>`);
  let img = null;
  const take = async e => {
    const f = e.target.files[0]; if (!f) return;
    try { img = shrink(await loadImage(f)); } catch (x) { toast("L'image n'a pas pu être lue"); return; }
    $('#wpPrev').innerHTML = `<img src="${img}" alt="Photo sélectionnée" style="width:100%;max-height:240px;object-fit:cover;border-radius:16px">`;
    $('#wpGo').disabled = false;
  };
  $('#wpCam').onchange = take; $('#wpPick').onchange = take;
  $('#wpGo').onclick = () => { if (img) analyze($('#photoNote').value, img); };
}
function webProgressSheet(pose) {
  let cur = pose;
  sheet(`<h2 class="sh">Photo de progression</h2>
    <div class="seg" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:12px" id="poseSeg">${POSES.map(p => `<button aria-pressed="${p === pose}" data-pose="${p}">${p}</button>`).join('')}</div>
    <label class="btn" style="--c:var(--vio)">${ic('camera')}Prendre une photo<input type="file" accept="image/*" capture="environment" id="ppCam" hidden></label>
    <label class="btn ghost" style="--c:var(--vio);margin-top:10px">${ic('user-round')}Caméra selfie<input type="file" accept="image/*" capture="user" id="ppSelf" hidden></label>
    <label class="btn ghost" style="--c:var(--vio);margin-top:10px">${ic('image')}Depuis la galerie<input type="file" accept="image/*" id="ppPick" hidden></label>
    <p class="small mute">${Photos.web() ? "Les photos sont stockées en privé dans le stockage en ligne de cette appli." : "Les photos restent uniquement dans ce navigateur."}</p>`);
  $('#poseSeg').onclick = e => { const b = e.target.closest('[data-pose]'); if (!b) return; cur = b.dataset.pose; document.querySelectorAll('#poseSeg button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  const take = async e => {
    const f = e.target.files[0]; if (!f) return;
    let url; try { url = shrink(await loadImage(f), 1400); } catch (x) { toast("L'image n'a pas pu être lue"); return; }
    const id = 'p' + uid(); let extra;
    sheet("<h2 class=\"sh\">Enregistrement de la photo</h2><div class=\"spinner\" role=\"status\" aria-label=\"Chargement\"></div>");
    try { extra = await Photos.save(id, url); } catch (x) { closeSheet(); toast("La photo n'a pas pu être enregistrée."); return; }
    photoCache[id] = Promise.resolve(url);
    (D.photos = D.photos || []).push({id, d: Date.now(), pose: cur, kg: lastW()?.kg, ...(extra || {})});
    D.photos.sort((a, b) => a.d - b.d);
    closeSheet(); commit(); toast(`Photo «${cur} » enregistrée`);
  };
  $('#ppCam').onchange = take; $('#ppSelf').onchange = take; $('#ppPick').onchange = take;
}
/* Barcode aus einem Foto lesen (im Browser gibt es keine Live-Kamera) */
async function decodeBarcode(im) {
  if ('BarcodeDetector' in window) {
    try { const r = await new BarcodeDetector({formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128']}).detect(im); if (r[0]?.rawValue) return r[0].rawValue; } catch (e) {}
  }
  if (!window.ZXing) return null;
  const hints = new Map();
  hints.set(ZXing.DecodeHintType.POSSIBLE_FORMATS, [ZXing.BarcodeFormat.EAN_13, ZXing.BarcodeFormat.EAN_8, ZXing.BarcodeFormat.UPC_A, ZXing.BarcodeFormat.UPC_E, ZXing.BarcodeFormat.CODE_128]);
  hints.set(ZXing.DecodeHintType.TRY_HARDER, true);
  const reader = new ZXing.MultiFormatReader(); reader.setHints(hints);
  const w0 = im.naturalWidth || im.width, h0 = im.naturalHeight || im.height;
  for (const max of [1600, 1000, 2400]) for (const rot of [0, 90]) {
    const k = Math.min(1, max / Math.max(w0, h0)), w = Math.round(w0 * k), h = Math.round(h0 * k);
    const cv = document.createElement('canvas'), c = cv.getContext('2d', {willReadFrequently: true});
    if (rot) { cv.width = h; cv.height = w; c.translate(h, 0); c.rotate(Math.PI / 2); } else { cv.width = w; cv.height = h; }
    c.drawImage(im, 0, 0, w, h);
    for (const Bin of [ZXing.HybridBinarizer, ZXing.GlobalHistogramBinarizer]) {
      try { const r = reader.decode(new ZXing.BinaryBitmap(new Bin(new ZXing.HTMLCanvasElementLuminanceSource(cv)))); if (r) return r.getText(); } catch (e) {}
    }
  }
  return null;
}
function webScanSheet() {
  sheet(`<h2 class="sh">Code-barres</h2><p class="mute" style="margin-top:-6px">Photographie le code-barres de près et net, ou saisis le numéro.</p>
    <label class="btn" style="--c:var(--ind)">${ic('scan-barcode')}Photographier le code-barres<input type="file" accept="image/*" capture="environment" id="bcCam" hidden></label>
    <label class="btn ghost" style="--c:var(--ind);margin-top:10px">${ic('image')}Photo de la galerie<input type="file" accept="image/*" id="bcPick" hidden></label>
    <p class="small mute" id="bcMsg"></p>
    <label class="f" for="f_code">Saisir le numéro<span class="row" style="gap:6px"><input id="f_code" type="text" inputmode="numeric" placeholder="4000000000000"><button class="round" id="codeGo" aria-label="Rechercher">${ic('search')}</button></span></label>`);
  const take = async e => {
    const f = e.target.files[0]; if (!f) return;
    $('#bcMsg').textContent = "Lecture du code-barres …";
    let code = null; try { code = await decodeBarcode(await loadImage(f)); } catch (x) {}
    if (!code) { $('#bcMsg').textContent = "Aucun code-barres reconnu. Reprends la photo plus près et bien droit, ou saisis le numéro."; return; }
    lookup(code);
  };
  $('#bcCam').onchange = take; $('#bcPick').onchange = take;
  $('#codeGo').onclick = () => { const c = $('#f_code').value.replace(/\D/g, ''); if (c.length < 6) { toast("Saisis le numéro sous le code-barres, s'il te plaît."); return; } lookup(c); };
}
async function webLookup(code) {
  if (!Cloud.sample) { sheet(`<h2 class="sh">Recherche indisponible</h2><p class="mute">La recherche de produits passe par ton compte Claude, ce n'est pas possible ici pour le moment.</p><button class="btn" style="--c:var(--teal)" id="toManual">${ic('pencil')}Noter manuellement</button>`); $('#toManual').onclick = () => foodSheet(null); return; }
  const search = !!Cloud.limits?.webSearch;
  const prompt = `Trouve les valeurs nutritionnelles de l'aliment avec le code-barres (EAN/GTIN) ${code}${search ? ", p. ex. via Open Food Facts ou le fabricant" : ''}.
Antworte nur mit JSON in diesem Format:
{"found":true,"name":"Produktname","brand":"Marke","kcal_100g":63,"protein_100g":11,"carbs_100g":4,"fat_100g":0.2,"serving_g":150,"source":"https://..."}
Werte pro 100 g. Wenn du das Produkt nicht sicher findest: {"found":false}.`;
  try {
    const r = await Cloud.sample.json(prompt, search ? {webSearch: true} : {});
    if (!sheetOpen()) return;
    if (!r || !r.found || !(Number(r.kcal_100g) >= 0)) throw {code: 'notfound'};
    const num2 = v => Math.max(Number(String(v ?? 0).replace(',', '.')) || 0, 0);
    const name = [String(r.name || "Produit"), r.brand ? `(${String(r.brand)})` : ''].filter(Boolean).join(' ');
    portionSheet(name, {kcal: num2(r.kcal_100g), p: num2(r.protein_100g), c: num2(r.carbs_100g), f: num2(r.fat_100g)}, num2(r.serving_g) || 100);
    const src = String(r.source || '');
    if (src.startsWith('https://') && $('#portOut')) { const a = document.createElement('a'); a.href = src; a.target = '_blank'; a.rel = 'noopener'; a.className = 'small'; a.textContent = "Voir la source"; a.style.cssText = 'display:block;margin:-4px 0 10px'; $('#portOut').after(a); }
    const note = document.createElement('p'); note.className = 'small mute'; note.textContent = "Valeurs issues d'une recherche en ligne, compare avec l'emballage."; $('#portSave').after(note);
  } catch (e) {
    if (!sheetOpen()) return;
    sheet(`<h2 class="sh">Introuvable</h2><p class="mute">${e && e.code && e.code !== 'notfound' ? esc(sampleError(e)) : `Pour ${esc(code)} aucune valeur nutritionnelle fiable n'a été trouvée.`} Tu peux noter le produit manuellement ou faire analyser le tableau nutritionnel par photo.</p><button class="btn" style="--c:var(--teal)" id="toManual">${ic('pencil')}Noter manuellement</button><button class="btn ghost" style="--c:var(--ora);margin-top:10px" id="toPhoto">${ic('camera')}Photographier le tableau nutritionnel</button>`);
    $('#toManual').onclick = () => foodSheet(null); $('#toPhoto').onclick = photoSheet;
  }
}
/* Ladeanzeige und Speicherhinweis der Web-App */
function cloudBanner() {
  if (!WEB) return '';
  if (Cloud.state === 'loading') return `<section class="card empty"><div class="spinner" role="status" aria-label="Chargement"></div><p>Chargement de tes données …</p></section>`;
  if (Cloud.state === 'slow') return `<section class="card empty"><div class="spinner" role="status" aria-label="Chargement"></div><p>Le stockage en ligne ne répond pas encore. Tes données apparaîtront dès que la connexion sera établie.</p></section>`;
  if (Cloud.state === 'local') return `<div class="small" style="display:flex;gap:8px;padding:10px 12px;border-radius:12px;background:color-mix(in srgb,var(--ora) 12%,transparent);color:var(--ora);font-weight:800;margin-bottom:12px">${ic('cloud-off')}<span>Pas de stockage en ligne dans cette vue : les modifications restent uniquement dans ce navigateur. Connecte-toi à Claude pour tout enregistrer sur tous tes appareils.</span></div>`;
  return '';
}

/* ---------- GPS-Lauf ---------- */
const hav = (la1, lo1, la2, lo2) => { const r = 6371000, p1 = la1 * Math.PI / 180, p2 = la2 * Math.PI / 180, dp = p2 - p1, dl = (lo2 - lo1) * Math.PI / 180; const a = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2; return 2 * r * Math.asin(Math.min(1, Math.sqrt(a))); };
/* Energie nach den ACSM-Formeln für Gehen und Laufen, ohne Grundumsatz.
   Sauerstoff in ml pro kg: waagerecht 0,1 (Gehen) bis 0,2 (Laufen) pro Meter, bergauf 1,8 bis 0,9 pro Höhenmeter. 1 l O2 sind etwa 5 kcal. */
const hCost = v => v <= 100 ? .1 : v >= 134 ? .2 : .1 + .1 * (v - 100) / 34;
const vCost = v => v <= 100 ? 1.8 : v >= 134 ? .9 : 1.8 - .9 * (v - 100) / 34;
const runKcal = (distM, gainM, mpm, kg) => kg * .005 * (hCost(mpm) * distM + vCost(mpm) * Math.max(gainM, 0));
const paceStr = secPerKm => { if (!secPerKm || !isFinite(secPerKm) || secPerKm > 3600) return '–:–'; const s = Math.round(secPerKm); return `${Math.floor(s / 60)}:${pad2(s % 60)}`; };
const durStr = sec => { sec = Math.max(Math.round(sec || 0), 0); const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return h ? `${h}:${pad2(m)}:${pad2(s)}` : `${m}:${pad2(s)}`; };

/* Punkte: [Zeit ms, Breite, Länge, Höhe, Genauigkeit, Abschnitt] */
function runCalc(pts, kg, src, auto) {
  const thr = src === 'baro' ? 1.5 : 4, k = src === 'baro' ? 1 : .25;
  let dist = 0, mt = 0, gain = 0, loss = 0, kcal = 0, autoMs = 0, anc = null, alt = null, ref = null, lastT = null, lastSeg = null, v = 150;
  const series = [], splits = []; let sMt = 0, sGain = 0, next = 1000;
  for (const p of pts) {
    const [t, la, lo, al, acc, sg] = p;
    if (lastT != null && sg === lastSeg) mt += Math.max(0, (t - lastT) / 1000);
    lastT = t; lastSeg = sg;
    if (la == null || acc > 30) continue;
    if (al != null && !isNaN(al)) {
      alt = alt == null ? al : alt + k * (al - alt);
      if (ref == null) ref = alt;
      else if (alt - ref >= thr) { const g = alt - ref; gain += g; sGain += g; kcal += kg * .005 * vCost(v) * g; ref = alt; }
      else if (ref - alt >= thr) { loss += ref - alt; ref = alt; }
    }
    if (!anc || anc.sg !== sg) anc = {t, la, lo, sg};
    else {
      const d = hav(anc.la, anc.lo, la, lo), dt = (t - anc.t) / 1000;
      if (d >= 4) {
        if (dt <= 0 || d / dt <= 12) { if (dt > 0) v = d / dt * 60; dist += d; kcal += kg * .005 * hCost(v) * d; }
        /* Auto-Pause: nach mehr als 10 s Stillstand zählt die übrige Standzeit nicht */
        if (auto && t - anc.t > 10000) { const x = t - anc.t - 3000; autoMs += x; mt -= x / 1000; }
        anc = {t, la, lo, sg};
      }
    }
    while (dist >= next) { splits.push({sec: mt - sMt, gain: sGain}); sMt = mt; sGain = 0; next += 1000; }
    series.push([mt, dist, la, lo, alt]);
  }
  const last = series[series.length - 1];
  let pace = null, grade = null;
  if (last) {
    let i = series.length - 1; while (i > 0 && last[0] - series[i - 1][0] <= 30) i--;
    const dd = last[1] - series[i][1], dtt = last[0] - series[i][0];
    if (dd > 15 && dtt > 0) pace = dtt / (dd / 1000);
    let j = series.length - 1; while (j > 0 && last[1] - series[j][1] < 100) j--;
    if (last[4] != null && series[j][4] != null && last[1] - series[j][1] >= 50) grade = (last[4] - series[j][4]) / (last[1] - series[j][1]) * 100;
  }
  return {dist, mt, gain, loss, kcal, splits, part: {sec: mt - sMt, gain: sGain, m: dist - (next - 1000)}, series, pace, grade, autoMs, lastMove: anc ? anc.t : null, lastSeg};
}
function downsample(series, max = 300) {
  if (series.length <= max) return series.map(roundPt);
  const step = series.length / max, out = [];
  for (let i = 0; i < max - 1; i++) out.push(roundPt(series[Math.floor(i * step)]));
  out.push(roundPt(series[series.length - 1]));
  return out;
}
const roundPt = p => [Math.round(p[0]), Math.round(p[1]), +p[2].toFixed(5), +p[3].toFixed(5), p[4] == null ? null : +p[4].toFixed(1)];
/* Schnellste Zeit über eine Strecke innerhalb eines Laufs (wie die Bestleistungen bei Strava) */
function bestDist(r, m) {
  if (!r || r.length < 2 || r[r.length - 1][1] < m) return null;
  let best = Infinity, j = 0;
  for (let i = 0; i < r.length; i++) {
    while (j < r.length && r[j][1] - r[i][1] < m) j++;
    if (j >= r.length) break;
    const t = (r[j][0] - r[i][0]) * m / (r[j][1] - r[i][1]);
    if (t < best) best = t;
  }
  return isFinite(best) ? best : null;
}
const best5k = r => bestDist(r, 5000);
const BEST = [[1000, '1 km'], [5000, '5 km'], [10000, '10 km'], [21097, "Semi-marathon"], [42195, "Marathon"]];
/* Einstellungen des laufenden Laufs (Ziel, Auto-Pause), auch über einen Neustart der App */
const RunCfg = {
  get() { try { return JSON.parse(localStorage.getItem('reta.runcfg') || 'null') || {}; } catch (e) { return {}; } },
  set(o) { try { localStorage.setItem('reta.runcfg', JSON.stringify(o)); } catch (e) {} },
  clear() { try { localStorage.removeItem('reta.runcfg'); } catch (e) {} }
};
/* Aktive Laufzeit: ohne Pausen und ohne Auto-Pause */
function runMoving(c) {
  const st = RunGPS.st, cfg = RunGPS.cfg || {};
  let ms = RunGPS.moving() - (c.autoMs || 0);
  if (cfg.auto && st?.active && !st.paused && c.lastMove && Date.now() - c.lastMove > 10000) ms -= Date.now() - c.lastMove - 3000;
  return Math.max(ms, 0) / 1000;
}
const runStill = c => { const st = RunGPS.st; return !!(RunGPS.cfg?.auto && st?.active && !st.paused && c.lastMove && Date.now() - c.lastMove > 10000); };

/* Aufzeichnung: in der App nativ (läuft auch bei gesperrtem Bildschirm), sonst im Browser */
const RUN_LS = 'reta.run';
const RunGPS = {
  pts: [], st: null, watch: null, wake: null, spoken: 1,
  native: () => IS_APP && typeof AndroidApp.runState === 'function',
  perm() {
    if (!this.native()) return Promise.resolve(!!navigator.geolocation);
    return new Promise(res => {
      window.__runPerm = ok => { window.__runPerm = null; res(!!ok); };
      let r = 'asking'; try { r = AndroidApp.runPermission(); } catch (e) {}
      if (r === 'granted') { window.__runPerm = null; res(true); } else if (r === 'denied') { window.__runPerm = null; res(false); }
    });
  },
  cfg: null,
  start(voice, cfg = {}) {
    this.pts = []; this.spoken = 1; this.cfg = {...cfg, said: {}}; RunCfg.set(this.cfg);
    if (this.native()) { AndroidApp.runStart(JSON.stringify({voice, auto: !!cfg.auto, goalKm: cfg.km || 0, goalMin: cfg.min || 0, lang: LOC, km: "kilomètre", time: "Temps", last: "Dernier kilomètre", avg: "Moyenne", perkm: "par kilomètre", goal: "Objectif atteint", half: "Mi-parcours", h1: "heure", h2: "heures", m1: "minute", m2: "Minutes", s1: "seconde", s2: "secondes", run: "Course en cours", pause: "Course en pause"})); this.poll(); return; }
    this.st = {active: true, paused: false, start: Date.now(), pausedMs: 0, pausedAt: 0, stoppedAt: 0, src: 'gps', acc: -1, voice};
    this.webSave(); this.webWatch();
  },
  pause() { if (this.native()) AndroidApp.runPause(); else if (this.st?.active && !this.st.paused) { this.st.paused = true; this.st.pausedAt = Date.now(); this.webSave(); } this.poll(); },
  resume() {
    if (this.native()) AndroidApp.runResume();
    else if (this.st?.active) { if (this.st.paused) { this.st.pausedMs += Date.now() - this.st.pausedAt; this.st.paused = false; this.st.pausedAt = 0; this.st.seg = (this.st.seg || 0) + 1; } this.webSave(); this.webWatch(); }
    this.poll();
  },
  stop() {
    if (this.native()) AndroidApp.runStop();
    else if (this.st) { const s = this.st; if (s.paused) { s.pausedMs += Date.now() - s.pausedAt; s.pausedAt = 0; } s.active = false; s.paused = false; s.stoppedAt = Date.now(); this.webSave(); this.webUnwatch(); }
    this.poll();
  },
  clear() { if (this.native()) AndroidApp.runClear(); else { try { localStorage.removeItem(RUN_LS); } catch (e) {} this.webUnwatch(); } this.pts = []; this.st = null; this.cfg = null; RunCfg.clear(); },
  voice(on) { if (this.native()) { try { AndroidApp.runVoice(on); } catch (e) {} } if (this.st) this.st.voice = on; if (!this.native()) this.webSave(); },
  poll() {
    if (!this.cfg) this.cfg = RunCfg.get();
    if (this.native()) {
      let s; try { s = JSON.parse(AndroidApp.runState(this.pts.length)); } catch (e) { return; }
      if ((s.n || 0) < this.pts.length) { this.pts = []; try { s = JSON.parse(AndroidApp.runState(0)); } catch (e) { return; } }
      this.pts.push(...(s.pts || [])); delete s.pts; this.st = s.start ? s : null;
      return;
    }
    if (!this.st) { try { const o = JSON.parse(localStorage.getItem(RUN_LS) || 'null'); if (o && o.start) { this.pts = o.pts || []; delete o.pts; this.st = o; if (o.active && !o.paused) this.webWatch(); } } catch (e) {} }
  },
  webSave() { try { localStorage.setItem(RUN_LS, JSON.stringify({...this.st, pts: this.pts})); } catch (e) {} },
  webWatch() {
    if (this.watch != null || !navigator.geolocation) return;
    try { navigator.wakeLock?.request('screen').then(l => { this.wake = l; }).catch(() => {}); } catch (e) {}
    this.watch = navigator.geolocation.watchPosition(p => {
      const s = this.st; if (!s) return;
      s.acc = p.coords.accuracy; s.err = '';
      if (!s.active || s.paused) return;
      this.pts.push([p.timestamp || Date.now(), p.coords.latitude, p.coords.longitude, p.coords.altitude, p.coords.accuracy, s.seg || 0]);
      /* Spätestens alle 3 Sekunden sichern, damit beim Schließen kaum etwas verloren geht */
      if (!this.savedAt || Date.now() - this.savedAt > 3000) { this.savedAt = Date.now(); this.webSave(); }
    }, e => { if (this.st) this.st.err = e.code === 1 ? 'denied' : 'unavailable'; }, {enableHighAccuracy: true, maximumAge: 0, timeout: 30000});
  },
  webUnwatch() { if (this.watch != null) navigator.geolocation.clearWatch(this.watch); this.watch = null; try { this.wake?.release(); } catch (e) {} this.wake = null; },
  total() { const s = this.st; if (!s || !s.start) return 0; return Math.max((s.active ? Date.now() : s.stoppedAt || Date.now()) - s.start, 0); },
  moving() { const s = this.st; if (!s || !s.start) return 0; const now = Date.now(), end = s.active ? now : s.stoppedAt || now; return Math.max(end - s.start - (s.pausedMs || 0) - (s.paused ? now - s.pausedAt : 0), 0); },
  has() { return !!(this.st && this.st.start && (this.st.active || this.pts.length || this.st.stoppedAt)); }
};

async function runGo() {
  RunGPS.poll();
  if (RunGPS.st?.active) { U.runOpen = true; return runLive(); }
  if (RunGPS.st && !RunGPS.st.active && RunGPS.st.start) return runSummary();
  if (!RunGPS.native() && !navigator.geolocation) return sheet(`<h2 class="sh">Pas de GPS</h2><p class="mute">Il n'y a pas de position ici. Note la course manuellement.</p><button class="btn" data-close>OK</button>`);
  const ok = await RunGPS.perm();
  if (!ok) return sheet(`<h2 class="sh">Position non autorisée</h2><p class="mute">Pour enregistrer, l'appli a besoin de ta position, seulement pendant la course. Autorise-la dans les réglages de ton téléphone sous Applis, OpenReta, Position.</p><button class="btn" data-close>OK</button>`);
  runStartSheet();
}
/* Vor dem Start: Ziel, Auto-Pause und Ansage wählen, dann 3, 2, 1 */
function runStartSheet() {
  const s = D.settings, g = s.runGoal || {t: 'free'};
  const KM = [3, 5, 10, 21.1], MIN = [20, 30, 45, 60];
  const draw = () => {
    const t = g.t || 'free';
    sheet(`<h2 class="sh">${ic('footprints')} Démarrer la course</h2>
      <div class="small mute" style="font-weight:900;margin-bottom:6px">Objectif</div>
      <div class="rgoal">${[['free', "Libre", 'infinity', 'var(--ind)'], ['km', "Parcours", 'flag', 'var(--teal)'], ['min', "Temps", 'timer', 'var(--ora)']].map(([k, l, i, c]) => `<button data-rgt="${k}" aria-pressed="${t === k}" style="--c:${c}">${ic(i)}<b>${l}</b></button>`).join('')}</div>
      ${t === 'km' ? `<div class="chips" style="margin-bottom:10px">${KM.map(v => `<button class="chip preset${g.km === v ? ' on' : ''}" data-rgv="${v}" style="--c:${g.km === v ? 'var(--teal)' : 'var(--mute)'}">${fmt(v, v % 1 ? 1 : 0)} km</button>`).join('')}</div>` : ''}
      ${t === 'min' ? `<div class="chips" style="margin-bottom:10px">${MIN.map(v => `<button class="chip preset${g.min === v ? ' on' : ''}" data-rgv="${v}" style="--c:${g.min === v ? 'var(--ora)' : 'var(--mute)'}">${v} min</button>`).join('')}</div>` : ''}
      <label class="f" for="rgAuto" style="align-items:center"><span style="flex:1"><b>${ic('circle-pause', 'var(--ind)')} Pause auto</b><span class="small mute" style="display:block;font-weight:600">Si tu restes immobile plus de 10 secondes, par ex. à un feu, le chrono s'arrête.</span></span><input type="checkbox" class="sw" id="rgAuto" ${s.runAuto !== false ? 'checked' : ''}></label>
      <label class="f" for="rgVoice" style="align-items:center"><span style="flex:1"><b>${ic('volume-2', 'var(--teal)')} Annonce vocale</b><span class="small mute" style="display:block;font-weight:600">À chaque kilomètre : distance, temps, dernier kilomètre et allure moyenne${t !== 'free' ? ", plus la mi-parcours et l'objectif" : ''}.</span></span><input type="checkbox" class="sw" id="rgVoice" ${s.runVoice !== false ? 'checked' : ''}></label>
      <button class="btn" style="--c:var(--teal);margin-top:12px;font-size:18px" id="rgGo">${ic('play')}Go</button>`);
    document.querySelectorAll('[data-rgt]').forEach(b => b.onclick = () => { g.t = b.dataset.rgt; if (g.t === 'km' && !g.km) g.km = 5; if (g.t === 'min' && !g.min) g.min = 30; draw(); });
    document.querySelectorAll('[data-rgv]').forEach(b => b.onclick = () => { g[g.t] = +b.dataset.rgv; draw(); });
    $('#rgGo').onclick = () => {
      s.runAuto = $('#rgAuto').checked; s.runVoice = $('#rgVoice').checked; s.runGoal = {...g}; save();
      const cfg = {auto: s.runAuto, km: g.t === 'km' ? g.km : 0, min: g.t === 'min' ? g.min : 0};
      closeSheet(); runCountdown(() => { RunGPS.start(s.runVoice, cfg); Native.vibrate(120); U.runOpen = true; runLive(); });
    };
  };
  draw();
}
/* Ziel erreicht: kurze Feier über der Live-Ansicht, der Lauf läuft weiter */
function runGoalParty(cfg, mv, dist) {
  const el = document.createElement('div'); el.className = 'goalparty';
  el.innerHTML = `<div class="gp-card"><div class="gp-ring">${ic('trophy')}</div><b>Objectif atteint !</b><span>${cfg.km ? fmtN("{n} km en", fmt(dist / 1000, 2)) + ' ' + durStr(mv) : `${durStr(mv)}, ${fmt(dist / 1000, 2)} km`}</span><small>Continue ou termine quand tu veux.</small></div>`;
  document.body.appendChild(el); icons();
  try { confetti(); } catch (e) {}
  const off = () => { el.classList.add('out'); setTimeout(() => el.remove(), 350); };
  el.onclick = off; setTimeout(off, 4200);
}
function runCountdown(done) {
  const el = document.createElement('div'); el.id = 'runCount'; el.className = 'runcount'; document.body.appendChild(el);
  let n = 3;
  const step = () => {
    if (n === 0) { el.remove(); done(); return; }
    el.innerHTML = `<div class="cd-ring" style="--i:${3 - n}"><b>${n}</b></div><span>${n === 3 ? "Prépare-toi" : n === 2 ? "Calage du GPS" : "C'est parti"}</span><small>Touche pour passer</small>`; Native.vibrate(40); n--; setTimeout(step, 1000);
  };
  el.onclick = () => { n = 0; };
  step();
}

/* Live-Ansicht während des Laufs */
function runLive() {
  closeSheet();
  let el = $('#runLive');
  if (!el) { el = document.createElement('div'); el.id = 'runLive'; document.body.appendChild(el); }
  const voice = RunGPS.st?.voice !== false;
  el.innerHTML = `<div class="rl-top"><button class="round" id="rlMin" aria-label="Réduire">${ic('chevron-down')}</button><span id="rlGps" class="chip" style="--c:var(--mute)">${ic('satellite')}GPS</span><button class="round" id="rlVoice" aria-label="Annonce vocale" aria-pressed="${voice}">${ic(voice ? 'volume-2' : 'volume-x')}</button></div>
    <div style="text-align:center;margin:6px 0 2px"><div class="small mute" style="font-weight:900">KILOMETER</div><div class="num" id="rlKm" style="font-size:76px;font-weight:900;line-height:1">0,00</div></div>
    <div id="rlGoal" style="margin:6px 4px 2px"></div>
    <div class="rl-grid">
      <div><span>Temps actif</span><b id="rlTime">0:00</b></div><div><span>Temps total</span><b id="rlTotal" style="color:var(--mute)">0:00</b></div>
      <div><span>Allure actuelle</span><b id="rlPace">–:–</b></div><div><span>Allure moy.</span><b id="rlAvg">–:–</b></div>
      <div><span>Calories</span><b id="rlKcal" style="color:var(--ora)">0</b></div><div><span>Dénivelé ↑</span><b id="rlGain">0 m</b><small id="rlGrade" class="small mute"></small></div>
    </div>
    <div id="rlRoute" class="card" style="padding:8px;margin:12px 0"></div>
    <div id="rlSplits"></div>
    <div class="rl-ctrl" id="rlCtrl"></div>`;
  icons(); runTick(true);
  $('#rlMin').onclick = () => { U.runOpen = false; el.remove(); runTick(true); };
  $('#rlVoice').onclick = () => { const on = !(RunGPS.st?.voice !== false); RunGPS.voice(on); D.settings.runVoice = on; save(); const b = $('#rlVoice'); b.setAttribute('aria-pressed', on); b.innerHTML = ic(on ? 'volume-2' : 'volume-x'); icons(); toast(on ? "Annonce à chaque kilomètre activée" : "Annonce désactivée"); };
}
let runCtrlKey = '';
function runTick(force) {
  if (!RunGPS.st && !force) { if (!$('#runPill') && !$('#runLive')) return; }
  RunGPS.poll();
  const st = RunGPS.st, live = $('#runLive');
  let pill = $('#runPill');
  if (!st || !st.start) { live?.remove(); pill?.remove(); return; }
  if (!st.active) { live?.remove(); pill?.remove(); if (!U.runSummaryShown && !sheetOpen()) { U.runSummaryShown = true; runSummary(); } return; }
  const cfg = RunGPS.cfg || {}, c = runCalc(RunGPS.pts, weightAt(Date.now()), st.src, cfg.auto), mv = runMoving(c), still = runStill(c);
  const say = t => { try { const u = new SpeechSynthesisUtterance(t); u.lang = LOC; speechSynthesis.speak(u); } catch (e) {} };
  const spk = sec => `${Math.floor(sec / 60)} ${"Minutes"} ${Math.round(sec % 60)} ${"secondes"}`;
  if (!RunGPS.native() && st.voice !== false && c.dist >= RunGPS.spoken * 1000) { const km = RunGPS.spoken++, sp = c.splits[km - 1]; say(`${km} ${"kilomètre"}. ${"Temps"} ${spk(mv)}.${sp ? ` ${"Dernier kilomètre"} ${spk(sp.sec)}.` : ''} ${"Moyenne"} ${spk(mv / km)} ${"par kilomètre"}.`); }
  const goalPart = cfg.km ? c.dist / (cfg.km * 1000) : cfg.min ? mv / (cfg.min * 60) : null;
  if (goalPart != null && cfg.said && st.voice !== false && !st.paused) {
    if (goalPart >= 1 && !cfg.said.goal) { cfg.said.goal = cfg.said.half = 1; RunCfg.set(cfg); Native.vibrate(300); if (!RunGPS.native()) say(`${"Objectif atteint"}. ${"Temps"} ${spk(mv)}.`); runGoalParty(cfg, mv, c.dist); }
    else if (goalPart >= .5 && !cfg.said.half) { cfg.said.half = 1; RunCfg.set(cfg); if (!RunGPS.native()) say("Mi-parcours"); }
  }
  if (!live) {
    if (!pill) { pill = document.createElement('button'); pill.id = 'runPill'; pill.onclick = () => { U.runOpen = true; runLive(); }; document.body.appendChild(pill); }
    pill.innerHTML = `${ic(st.paused ? 'pause' : 'footprints')}<b>${fmt(c.dist / 1000, 2)} km</b><span>${durStr(mv)}</span>`; icons();
    return;
  }
  pill?.remove();
  const set = (id, v) => { const e = $('#' + id); if (e && e.textContent !== v) e.textContent = v; };
  set('rlKm', (c.dist / 1000).toLocaleString(LOC, {minimumFractionDigits: 2, maximumFractionDigits: 2}));
  set('rlTime', durStr(mv)); set('rlTotal', durStr(RunGPS.total() / 1000)); set('rlPace', st.paused ? "Pause" : still ? "Pause auto" : paceStr(c.pace));
  const gl = $('#rlGoal');
  if (gl) {
    if (goalPart == null) gl.innerHTML = '';
    else { const left = cfg.km ? `${fmt(Math.max(cfg.km - c.dist / 1000, 0), 2)} km` : durStr(Math.max(cfg.min * 60 - mv, 0)); const pc = Math.min(goalPart, 1), done = goalPart >= 1, lbl = `${ic(done ? 'trophy' : cfg.km ? 'flag' : 'timer')} ${fmtN("Objectif {n}", cfg.km ? fmt(cfg.km, cfg.km % 1 ? 1 : 0) + ' km' : cfg.min + ' min')}|${done ? "Réussi !" : fmtN("encore {n}", left)}|${done}`;
      if (gl.dataset.h !== lbl) { gl.dataset.h = lbl; const [a, b2] = lbl.split('|'); gl.innerHTML = `<div class="row between small" style="font-weight:900;margin-bottom:6px"><span>${a}</span><span${done ? ' style="color:var(--teal)"' : ''}>${b2}</span></div><div class="gtrack${done ? ' done' : ''}"><div class="gfill"></div><span class="grun">${ic(done ? 'party-popper' : 'footprints')}</span><span class="gflag">${ic('flag')}</span></div>`; icons(); }
      gl.style.setProperty('--p', (pc * 100).toFixed(1) + '%'); }
  } set('rlAvg', c.dist > 50 ? paceStr(mv / (c.dist / 1000)) : '–:–');
  set('rlKcal', fmt(c.kcal, 0)); set('rlGain', fmt(c.gain, 0) + ' m'); set('rlGrade', c.grade == null ? '' : `Inclinaison ${c.grade > 0 ? '+' : ''}${fmt(c.grade, 1)} %`);
  const acc = st.acc, gps = $('#rlGps');
  if (gps) { const [t, col] = st.err === 'denied' ? ["Position bloquée", 'var(--pro)'] : acc == null || acc < 0 ? ["Recherche GPS …", 'var(--ora)'] : acc > 30 ? [`GPS faible (±${Math.round(acc)} m)`, 'var(--ora)'] : [`GPS bon (±${Math.round(acc)} m)`, 'var(--teal)']; if (gps.dataset.t !== t) { gps.dataset.t = t; gps.style.setProperty('--c', col); gps.innerHTML = ic('satellite') + esc(t); icons(); } }
  const key = st.paused ? 'p' : 'r';
  if (key !== runCtrlKey || force || !$('#rlCtrl').children.length) {
    runCtrlKey = key;
    $('#rlCtrl').innerHTML = st.paused
      ? `<button class="btn" style="--c:var(--teal)" id="rlResume">${ic('play')}Suivant</button><button class="btn" style="--c:var(--pro)" id="rlStop">${ic('square')}Terminer</button>`
      : `<button class="btn" style="--c:var(--ora)" id="rlPause">${ic('pause')}Pause</button>`;
    icons();
    const b1 = $('#rlPause'), b2 = $('#rlResume'), b3 = $('#rlStop');
    if (b1) b1.onclick = () => { RunGPS.pause(); Native.vibrate(40); runTick(true); };
    if (b2) b2.onclick = () => { RunGPS.resume(); Native.vibrate(40); runTick(true); };
    if (b3) b3.onclick = () => confirmSheet("Terminer la course ?", "Terminer", () => { RunGPS.stop(); U.runSummaryShown = true; $('#runLive')?.remove(); runSummary(); }, 'var(--pro)');
  }
  const now = Date.now();
  if (force || !U.runDrawn || now - U.runDrawn > 4000) {
    U.runDrawn = now;
    $('#rlRoute').innerHTML = c.series.length > 1 ? routeSVG(c.series, 150) : `<p class="small mute" style="text-align:center;margin:40px 0">${st.paused ? "En pause" : "Le parcours apparaît dès que tu commences à courir."}</p>`;
    const sp = c.splits.slice(-3).map((s, i, a) => [c.splits.length - a.length + i + 1, s]);
    $('#rlSplits').innerHTML = sp.length ? `<div class="card" style="padding:10px 14px">${sp.reverse().map(([n, s]) => `<div class="row between" style="margin:4px 0"><b>kilomètre ${n}</b><span class="num">${paceStr(s.sec)} min/km${s.gain >= 1 ? `, ↑ ${fmt(s.gain, 0)} m` : ''}</span></div>`).join('')}</div>` : '';
  }
}

/* Strecke ohne Kartenhintergrund, eingefärbt nach Tempo */
/* Linienstücke der Strecke, eingefärbt nach Tempo im Vergleich zum Median */
function routePaths(pts, P) {
  const paces = [];
  for (let i = 1; i < pts.length; i++) { const dd = pts[i][1] - pts[i - 1][1], dt = pts[i][0] - pts[i - 1][0]; paces.push(dd > 0 ? dt / dd : null); }
  const sorted = paces.filter(x => x).sort((a, b) => a - b), med = sorted[Math.floor(sorted.length / 2)] || 1;
  const colOf = p => p == null ? 'var(--mute)' : p < med * .95 ? 'var(--teal)' : p > med * 1.06 ? 'var(--ora)' : 'var(--ind)';
  let paths = '', cur = null, d = '';
  for (let i = 1; i < pts.length; i++) {
    const col = colOf(paces[i - 1]), [x0, y0] = P(i - 1), [x1, y1] = P(i);
    if (col !== cur) { if (d) paths += `<path d="${d}" stroke="${cur}"/>`; cur = col; d = `M${x0.toFixed(1)},${y0.toFixed(1)}`; }
    d += `L${x1.toFixed(1)},${y1.toFixed(1)}`;
  }
  if (d) paths += `<path d="${d}" stroke="${cur}"/>`;
  return paths;
}
function routeSVG(series, h = 180, small = false) {
  const pts = series.filter(p => p[2] != null);
  if (pts.length < 2) return '';
  const lat0 = pts.reduce((s, p) => s + p[2], 0) / pts.length, kx = Math.cos(lat0 * Math.PI / 180);
  const xs = pts.map(p => p[3] * kx), ys = pts.map(p => -p[2]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const W = small ? h : 320, pad = small ? 4 : 14, span = Math.max(maxX - minX, maxY - minY, 1e-6);
  const sc = Math.min((W - 2 * pad) / (maxX - minX || span), (h - 2 * pad) / (maxY - minY || span));
  const ox = (W - (maxX - minX) * sc) / 2, oy = (h - (maxY - minY) * sc) / 2;
  const P = i => [(xs[i] - minX) * sc + ox, (ys[i] - minY) * sc + oy];
  const paths = routePaths(pts, P);
  const [sx, sy] = P(0), [ex, ey] = P(pts.length - 1);
  return `<svg viewBox="0 0 ${W} ${h}" style="width:${small ? h + 'px' : '100%'};height:${h}px;display:block;flex:none" role="img" aria-label="Parcours">
    ${small ? `<rect width="${W}" height="${h}" rx="10" fill="var(--soft)"/>` : `<defs><pattern id="rg" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="var(--line)" stroke-width="1"/></pattern></defs><rect width="${W}" height="${h}" rx="12" fill="url(#rg)"/>`}
    <g fill="none" stroke-width="${small ? 2.5 : 4.5}" stroke-linecap="round" stroke-linejoin="round">${paths}</g>
    <circle cx="${sx}" cy="${sy}" r="${small ? 3 : 6}" fill="var(--teal)" stroke="var(--card)" stroke-width="2"/><circle cx="${ex}" cy="${ey}" r="${small ? 3 : 6}" fill="var(--pro)" stroke="var(--card)" stroke-width="2"/>
  </svg>`;
}
/* Strecke auf einer OpenStreetMap-Karte (nur wenn eingeschaltet, weil dafür Kartenkacheln geladen werden) */
const mercX = (lo, z) => (lo + 180) / 360 * 256 * 2 ** z;
const mercY = (la, z) => { const r = la * Math.PI / 180; return (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * 256 * 2 ** z; };
function routeMap(series, h = 220) {
  const pts = series.filter(p => p[2] != null);
  if (pts.length < 2) return '';
  const W = 320, pad = 22;
  let z = 18, minX, maxX, minY, maxY;
  for (; z > 2; z--) {
    const xs = pts.map(p => mercX(p[3], z)), ys = pts.map(p => mercY(p[2], z));
    minX = Math.min(...xs); maxX = Math.max(...xs); minY = Math.min(...ys); maxY = Math.max(...ys);
    if (maxX - minX <= W - 2 * pad && maxY - minY <= h - 2 * pad) break;
  }
  const ox = (minX + maxX) / 2 - W / 2, oy = (minY + maxY) / 2 - h / 2, n = 2 ** z;
  const P = i => [mercX(pts[i][3], z) - ox, mercY(pts[i][2], z) - oy];
  let tiles = '';
  for (let tx = Math.floor(ox / 256); tx <= Math.floor((ox + W) / 256); tx++) for (let ty = Math.floor(oy / 256); ty <= Math.floor((oy + h) / 256); ty++) {
    if (ty < 0 || ty >= n) continue;
    tiles += `<image href="https://tile.openstreetmap.org/${z}/${((tx % n) + n) % n}/${ty}.png" x="${(tx * 256 - ox).toFixed(1)}" y="${(ty * 256 - oy).toFixed(1)}" width="256" height="256"/>`;
  }
  const [sx, sy] = P(0), [ex, ey] = P(pts.length - 1);
  return `<svg viewBox="0 0 ${W} ${h}" style="width:100%;height:auto;display:block;border-radius:12px;background:var(--soft)" role="img" aria-label="Parcours sur la carte">
    <defs><clipPath id="mapclip"><rect width="${W}" height="${h}" rx="12"/></clipPath></defs><g clip-path="url(#mapclip)">${tiles}
    <g fill="none" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">${routePaths(pts, P)}</g>
    <circle cx="${sx}" cy="${sy}" r="6" fill="var(--teal)" stroke="#fff" stroke-width="2"/><circle cx="${ex}" cy="${ey}" r="6" fill="var(--pro)" stroke="#fff" stroke-width="2"/>
    <rect x="${W - 112}" y="${h - 15}" width="112" height="15" fill="#fff" fill-opacity=".8"/><text x="${W - 4}" y="${h - 4}" text-anchor="end" font-size="9" fill="#333">© Contributeurs OpenStreetMap</text></g></svg>`;
}
/* Strecke mit Umschalter: einfache Linie oder Karte */
function routeBox(series) {
  const map = !!D.settings.runMap;
  return `<div class="card" style="padding:8px;margin-top:12px"><div class="row between" style="margin:0 0 6px"><b class="small" style="padding-left:4px">Parcours</b><button class="chip preset" style="--c:var(--ind)" data-runmap="1">${ic(map ? 'route' : 'map')}${map ? "Sans carte" : "Afficher la carte"}</button></div><div class="rbox" data-series='${esc(JSON.stringify(series.filter(p => p[2] != null).map(p => [Math.round(p[0]), Math.round(p[1]), p[2], p[3]])))}'>${map ? routeMap(series) : routeSVG(series, 190)}</div>${routeLegend()}${map ? '' : "<p class=\"small mute\" style=\"margin:6px 0 0\">La carte charge des images de OpenStreetMap. OpenStreetMap apprend ainsi dans quelle zone se trouve le parcours.</p>"}</div>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-runmap]'); if (!b) return;
  e.stopPropagation();
  D.settings.runMap = !D.settings.runMap; save();
  const card = b.closest('.card'), box = card.querySelector('.rbox');
  let series = []; try { series = JSON.parse(box.dataset.series); } catch (er) {}
  card.outerHTML = routeBox(series); icons();
}, true);
const routeLegend = () => `<div class="chips" style="margin-top:6px">${chip("plus vite", '', 'var(--teal)')}${chip('normal', '', 'var(--ind)')}${chip("plus lentement", '', 'var(--ora)')}</div>`;

function runStatsHtml(o) {
  return `<div class="rl-grid" style="margin-top:4px">${o.map(([l, v, col]) => `<div><span>${l}</span><b${col ? ` style="color:${col}"` : ''}>${v}</b></div>`).join('')}</div>`;
}
function splitsHtml(sp, part) {
  if (!sp.length && !(part && part.m > 50)) return '';
  const rows = sp.map((s, i) => ({n: `${i + 1}`, sec: s[0] ?? s.sec, gain: s[1] ?? s.gain, pace: s[0] ?? s.sec}));
  if (part && part.m > 50) rows.push({n: `${fmt(sp.length + part.m / 1000, 2)}`, sec: part.sec, gain: part.gain, pace: part.sec / (part.m / 1000)});
  const fast = Math.min(...rows.map(r => r.pace)), slow = Math.max(...rows.map(r => r.pace));
  return `<div class="card" style="padding:12px 14px">${head("kilomètre", 'flag', 'var(--ind)')}${rows.map(r => `<div class="row" style="gap:10px;margin:7px 0"><b class="num" style="width:38px">${r.n}</b><div style="flex:1">${bar(slow > fast ? .35 + .65 * (slow - r.pace) / (slow - fast) : 1, r.pace === fast ? 'var(--teal)' : 'var(--ind)')}</div><b class="num" style="width:58px;text-align:right">${paceStr(r.pace)}</b><span class="small mute num" style="width:48px;text-align:right">${r.gain >= 1 ? '↑' + fmt(r.gain, 0) : ''}</span></div>`).join('')}<p class="small mute" style="margin:6px 0 0">Allure en min/km, à droite le dénivelé positif.</p></div>`;
}
function elevHtml(series) {
  const s = series.filter(p => p[4] != null);
  if (s.length < 3) return '';
  const alts = s.map(p => p[4]), lo = Math.min(...alts);
  return `<div class="card" style="padding:12px 14px">${head("Profil d'altitude", 'mountain', 'var(--teal)', `<span class="small mute">${fmt(Math.max(...alts) - lo, 0)} m d'écart</span>`)}<div style="color:var(--ink)">${lineChart(s.map(p => [p[1] / 1000, p[4] - lo]), '#16a896', {h: 110})}</div><div class="row between small mute"><span>0 km</span><span>${fmt(s[s.length - 1][1] / 1000, 1)} km</span></div></div>`;
}

/* Nach dem Lauf: Zusammenfassung, speichern oder verwerfen */
function runSummary() {
  RunGPS.poll();
  const st = RunGPS.st; if (!st) return;
  $('#runLive')?.remove(); $('#runPill')?.remove();
  const kg = weightAt(st.start), c = runCalc(RunGPS.pts, kg, st.src, RunGPS.cfg?.auto), sec = runMoving(c), tot = RunGPS.total() / 1000;
  sheet(`<h2 class="sh">Course terminée</h2><p class="mute" style="margin-top:-6px">${fdate(st.start)}, ${ftime(st.start)}</p>
    ${runStatsHtml([["Distance", `${fmt(c.dist / 1000, 2)} km`], ["Temps", durStr(sec)], ["Allure moy.", c.dist > 50 ? paceStr(sec / (c.dist / 1000)) + ' /km' : '–'], ["Calories", `${fmt(c.kcal, 0)} kcal`, 'var(--ora)'], ["Dénivelé", `↑ ${fmt(c.gain, 0)}  ↓ ${fmt(c.loss, 0)} m`], ["kilomètre", `${c.splits.length}`]])}
    ${tot - sec > 30 ? `<p class="small mute" style="margin:8px 0 0">${fmtN("Temps total avec pauses : {n}", durStr(tot))}</p>` : ''}
    ${c.series.length > 1 ? routeBox(c.series) : ''}
    ${splitsHtml(c.splits.map(s => [s.sec, s.gain]), c.part)}${elevHtml(c.series)}
    ${c.dist < 50 ? "<p class=\"small mute\">Presque aucune distance enregistrée. Le GPS était-il activé et avais-tu une vue dégagée sur le ciel ?</p>" : ''}
    <button class="btn" style="--c:var(--teal)" id="runSave">${ic('check')}Enregistrer</button>
    <button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="runDrop">${ic('trash-2')}Jeter</button>`, {lock: true});
  $('#runSave').onclick = () => {
    const w = {id: uid(), kind: 'lauf', gps: true, d: st.start, km: +(c.dist / 1000).toFixed(2), min: +(sec / 60).toFixed(1), sec: Math.round(sec), tot: Math.round(tot), gain: Math.round(c.gain), loss: Math.round(c.loss), ek: Math.round(c.kcal), sp: c.splits.map(s => [Math.round(s.sec), Math.round(s.gain)]), r: downsample(c.series)};
    const prs = runPRs(w);
    D.workouts.push(w); sortBy('workouts'); RunGPS.clear(); U.runSummaryShown = false;
    hcPush([hcWorkout(w)]); closeSheet(); U.tab = 'train'; U.sub = 'lauf'; commit(); confetti();
    toast(prs.length ? `${"Nouveau record"}: ${prs.join(', ')}` : `${fmt(w.km, 2)} km enregistrés, ${fmt(w.ek, 0)} kcal brûlées`);
  };
  $('#runDrop').onclick = () => confirmSheet("Jeter la course ? L'enregistrement sera supprimé.", "Jeter", () => { RunGPS.clear(); U.runSummaryShown = false; render(); });
}

/* Neue Bestzeiten eines Laufs gegenüber allen bisherigen */
function runPRs(w) {
  const old = runsAll(), out = [];
  for (const [m, l] of BEST) {
    const t = bestDist(w.r, m); if (!t) continue;
    const prev = old.map(r => bestDist(r.r, m)).filter(Boolean);
    if (prev.length && t < Math.min(...prev) - .5) out.push(`${l} ${durStr(t)}`);
  }
  if (old.length && w.km > Math.max(...old.map(r => r.km || 0)) + .05) out.push(fmtN("course la plus longue {n}", `${fmt(w.km, 2)} km`));
  return out;
}
/* GPX-Datei, z. B. für Strava oder Komoot. Zeiten ohne Pausen ab dem Start. */
function runGPX(w) {
  const pts = (w.r || []).filter(p => p[2] != null), x = v => String(v).replace(/[<&"]/g, '');
  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="OpenReta" xmlns="http://www.topografix.com/GPX/1/1">
<trk><name>${x((w.tread ? "Tapis de course" : "Course") + ' ' + fdate(w.d))}</name><type>running</type><trkseg>
${pts.map(p => `<trkpt lat="${p[2]}" lon="${p[3]}">${p[4] != null ? `<ele>${p[4]}</ele>` : ''}<time>${new Date(w.d + p[0] * 1000).toISOString()}</time></trkpt>`).join('\n')}
</trkseg></trk></gpx>`;
}

/* Gespeicherter GPS-Lauf */
function runDetail(w) {
  const r = w.r || [], sp = w.sp || [], fast = sp.length ? Math.min(...sp.map(s => s[0])) : null, b5 = best5k(r);
  sheet(`<h2 class="sh">${w.tread ? "Tapis de course" : "Course"}</h2><p class="mute" style="margin-top:-6px">${fdate(w.d)}, ${ftime(w.d)}</p>
    ${runStatsHtml([["Distance", `${fmt(w.km, 2)} km`], ["Temps", durStr(w.sec || w.min * 60)], ["Allure moy.", w.km ? paceStr((w.sec || w.min * 60) / w.km) + ' /km' : '–'], ["Calories", `${fmt(burned(w), 0)} kcal`, 'var(--ora)'], ["Dénivelé", `↑ ${fmt(w.gain || 0, 0)} m  ↓ ${fmt(w.loss || 0, 0)} m`], ["Km le plus rapide", fast ? paceStr(fast) : '–']])}
    ${BEST.some(([m]) => bestDist(r, m)) ? `<div class="chips" style="margin-top:10px">${BEST.map(([m, l]) => { const t = bestDist(r, m); return t ? chip(`${l}: ${durStr(t)}`, 'trophy', 'var(--carb)') : ''; }).join('')}</div><p class="small mute" style="margin:4px 0 0">Segments les plus rapides de cette course.</p>` : ''}
    ${w.tot && w.sec && w.tot - w.sec > 30 ? `<p class="small mute" style="margin:8px 0 0">${fmtN("Temps total avec pauses : {n}", durStr(w.tot))}</p>` : ''}
    ${r.length > 1 ? routeBox(r) : ''}
    ${splitsHtml(sp)}${elevHtml(r)}
    <label class="f" for="f_rkcal">${ic('flame', 'var(--ora)')} Brûlé<span class="row" style="gap:6px"><input id="f_rkcal" type="text" inputmode="numeric" value="${w.kcal ?? ''}" placeholder="${burned({...w, kcal: undefined})}"><span class="small mute">kcal</span></span></label>
    <p class="small mute" style="margin-top:-4px">Laisse vide pour l'estimation d'après la distance, l'allure, le dénivelé et ton poids, ou saisis la valeur de ta montre.</p>
    <button class="btn" data-close>Terminé</button>
    ${r.length > 1 ? `<button class="btn ghost" style="--c:var(--ind);margin-top:10px" id="runGpx">${ic('download')}Exporter en GPX</button>` : ''}
    <button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="runDel">${ic('trash-2')}Supprimer</button>`);
  $('#f_rkcal').addEventListener('change', () => { const v = num($('#f_rkcal').value); w.kcal = v == null ? undefined : Math.round(v); hcPush([hcWorkout(w)]); save(); render(); });
  const gx = $('#runGpx'); if (gx) gx.onclick = () => Native.save(`OpenReta-course-${new Date(w.d).toISOString().slice(0, 10)}.gpx`, 'application/gpx+xml', runGPX(w));
  $('#runDel').onclick = () => confirmSheet("Vraiment supprimer la course ?", "Supprimer", () => { D.workouts = D.workouts.filter(x => x !== w); hcDel('run', w.id); commit(); });
}

/* Laufbereich */
function runRecords(runs) {
  if (!runs.length) return '';
  const longest = runs.reduce((a, r) => (r.km || 0) > (a.km || 0) ? r : a, runs[0]);
  const splits = runs.flatMap(r => (r.sp || []).map(s => ({s: s[0], r})));
  const fastKm = splits.length ? splits.reduce((a, x) => x.s < a.s ? x : a) : null;
  const bests = BEST.map(([m, l]) => { const xs = runs.map(r => ({t: bestDist(r.r, m), r})).filter(x => x.t); return xs.length ? ['trophy', fmtN("{n} le plus rapide", l), durStr(xs.reduce((a, x) => x.t < a.t ? x : a).t), xs.reduce((a, x) => x.t < a.t ? x : a).r] : null; }).filter(Boolean);
  const avgs = runs.filter(r => r.km >= 3).map(r => ({p: (r.sec || r.min * 60) / r.km, r}));
  const avg = avgs.length ? avgs.reduce((a, x) => x.p < a.p ? x : a) : null;
  const climb = runs.reduce((a, r) => (r.gain || 0) > (a.gain || 0) ? r : a, runs[0]);
  const rows = [
    ['ruler', "Course la plus longue", longest.km ? `${fmt(longest.km, 2)} km` : null, longest],
    ['zap', "Kilomètre le plus rapide", fastKm ? `${paceStr(fastKm.s)} min` : null, fastKm?.r],
    ...bests,
    ['gauge', "Meilleure allure moy. dès 3 km", avg ? `${paceStr(avg.p)} /km` : null, avg?.r],
    ['mountain', "Plus de dénivelé", climb.gain ? `${fmt(climb.gain, 0)} m` : null, climb]
  ].filter(x => x[2]);
  if (!rows.length) return '';
  return `<section class="card">${head("Tes records", 'trophy', 'var(--carb)')}${rows.map(x => `<div class="item" data-run="${x[3].id}" role="button" tabindex="0">${tile(x[0], 'var(--carb)')}<div style="flex:1"><b>${x[1]}</b><div class="small mute">${fdate(x[3].d)}</div></div><b class="num">${x[2]}</b></div>`).join('')}</section>`;
}
function runWeeks() {
  const wk = weekStart(Date.now()), weeks = Array.from({length: 8}, (_, i) => { const s = wk - (7 - i) * 7 * DAY; return {s, km: D.workouts.filter(w => w.kind === 'lauf' && w.d >= s && w.d < s + 7 * DAY).reduce((a, w) => a + (w.km || 0), 0)}; });
  const max = Math.max(...weeks.map(w => w.km), 1);
  return `<div style="display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:6px;align-items:end;height:84px;margin-top:12px">${weeks.map((w, i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end"><span class="small num" style="font-size:10px;font-weight:900;color:var(--mute)">${w.km ? fmt(toU(w.km, 'km'), w.km < 10 ? 1 : 0) : ''}</span><div style="width:100%;max-width:24px;border-radius:7px;background:${i === 7 ? 'var(--teal)' : 'color-mix(in srgb,var(--teal) 45%,transparent)'};height:${Math.max(w.km / max * 52, w.km ? 5 : 2)}px"></div><span class="small mute" style="font-size:10px">${i === 7 ? "maintenant" : 'KW' + kw(w.s)}</span></div>`).join('')}</div>`;
}
const kw = ts => { const d = new Date(ts); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + 3 - (d.getDay() + 6) % 7); const w1 = new Date(d.getFullYear(), 0, 4); return 1 + Math.round(((d - w1) / DAY - 3 + (w1.getDay() + 6) % 7) / 7); };

/* ---------- Übersichten, Ziele, Verlauf und Entwicklung ---------- */
const runsAll = () => D.workouts.filter(w => w.kind === 'lauf');
const runSec = r => r.sec || (r.min || 0) * 60;
const monthStart = ts => { const d = new Date(ts); return new Date(d.getFullYear(), d.getMonth(), 1).getTime(); };
const yearStart = ts => new Date(new Date(ts).getFullYear(), 0, 1).getTime();
const addMonths = (ts, n) => { const d = new Date(ts); return new Date(d.getFullYear(), d.getMonth() + n, 1).getTime(); };
function runBuckets(per) {
  const now = Date.now(), runs = runsAll();
  let list;
  if (per === 'm') list = Array.from({length: 12}, (_, i) => { const s = addMonths(monthStart(now), i - 11); return {s, e: addMonths(s, 1), l: new Date(s).toLocaleDateString(LOC, {month: 'narrow'})}; });
  else if (per === 'y') { const y0 = runs.length ? new Date(runs[0].d).getFullYear() : new Date().getFullYear(), y1 = new Date().getFullYear(); list = []; for (let y = Math.max(y0, y1 - 5); y <= y1; y++) list.push({s: new Date(y, 0, 1).getTime(), e: new Date(y + 1, 0, 1).getTime(), l: String(y).slice(2)}); }
  else { const wk = weekStart(now); list = Array.from({length: 8}, (_, i) => { const s = wk - (7 - i) * 7 * DAY; return {s, e: s + 7 * DAY, l: fmtN("S{n}", kw(s))}; }); }
  return list.map(b => { const rs = runs.filter(r => r.d >= b.s && r.d < b.e); return {...b, n: rs.length, km: sum(rs, 'km'), sec: rs.reduce((a, r) => a + runSec(r), 0), gain: sum(rs, 'gain'), kcal: rs.reduce((a, r) => a + burned(r), 0)}; });
}
function runOverview() {
  const per = U.runPer || 'w', bs = runBuckets(per), cur = bs[bs.length - 1], max = Math.max(...bs.map(b => b.km), 1);
  const title = {w: "Cette semaine", m: "Ce mois-ci", y: "Cette année"}[per];
  const tiles = [[fmt(toU(cur.km, 'km'), 1), uName('km')], [String(cur.n), "Courses"], [durStr(cur.sec), "Temps"], [cur.km > .2 ? paceStr(cur.sec / toU(cur.km, 'km')) : '–:–', 'Ø /' + uName('km')]];
  return `<section class="card">${head("Aperçu", 'chart-column', 'var(--ind)')}
    <div class="seg" id="runPer" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:10px">${[['w', "Semaine"], ['m', "Mois"], ['y', "Année"]].map(([k, l]) => `<button data-runper="${k}" aria-pressed="${k === per}">${l}</button>`).join('')}</div>
    <div class="small mute" style="font-weight:900;margin-bottom:6px">${title}</div>
    <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px">${tiles.map(t => `<div style="background:var(--soft);border-radius:12px;padding:8px 4px;text-align:center"><b class="num" style="font-size:18px">${t[0]}</b><div class="small mute">${t[1]}</div></div>`).join('')}</div>
    <div class="small mute" style="margin-top:6px">${fmtN("{n} m de dénivelé positif", fmt(cur.gain, 0))}, ${fmtN("{n} kcal", fmt(cur.kcal, 0))}</div>
    <div style="display:grid;grid-template-columns:repeat(${bs.length},minmax(0,1fr));gap:5px;align-items:end;height:96px;margin-top:12px">${bs.map((b, i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end"><span class="small num" style="font-size:10px;font-weight:800">${b.km ? fmt(toU(b.km, 'km'), b.km < 10 ? 1 : 0) : ''}</span><div style="width:100%;max-width:26px;border-radius:7px 7px 3px 3px;background:${i === bs.length - 1 ? 'var(--teal)' : 'color-mix(in srgb,var(--teal) 40%,transparent)'};height:${Math.max(b.km / max * 64, b.km ? 4 : 2)}px;transition:height .4s"></div><span class="small mute" style="font-size:10px;white-space:nowrap">${b.l}</span></div>`).join('')}</div>
  </section>`;
}
function runGoals() {
  const s = D.settings, g = [['w', "Semaine", s.goalKmW, weekStart(Date.now())], ['m', "Mois", s.goalKmM, monthStart(Date.now())], ['y', "Année", s.goalKmY, yearStart(Date.now())]].filter(x => x[2] > 0);
  const runs = runsAll();
  const rows = g.map(([k, l, goal, from]) => { const km = sum(runs.filter(r => r.d >= from), 'km'), p = Math.min(km / goal, 1); return `<div style="margin:10px 0"><div class="row between"><b>${l}</b><span class="num small"><b>${fmt(toU(km, 'km'), 1)}</b> <span data-nounit>${fmtN("sur {n}", fmt(toU(goal, 'km'), 0))} ${uName('km')}</span>${p >= 1 ? ` ${ic('circle-check', 'var(--teal)')}` : ''}</span></div>${bar(p, p >= 1 ? 'var(--teal)' : 'var(--ind)')}</div>`; }).join('');
  return `<section class="card">${head("Objectifs de course", 'target', 'var(--teal)', `<button class="chip preset" style="--c:var(--teal)" id="runGoalsEdit">${ic('pencil')}${g.length ? "Modifier" : "Définir"}</button>`)}
    ${rows || "<p class=\"small mute\" style=\"margin:0\">Définis tes propres objectifs en kilomètres, p. ex. 15 km par semaine ou 500 km par an. L'appli te montre où tu en es.</p>"}</section>`;
}
function runGoalsSheet() {
  const s = D.settings;
  formSheet({title: "Objectifs de course", col: 'var(--teal)', top: "<p class=\"small mute\" style=\"margin-top:-6px\">En kilomètres. Vide ou 0 signifie : pas d'objectif.</p>",
    fields: [{id: 'gw', l: "Par semaine", u: 'km', v: s.goalKmW || ''}, {id: 'gm', l: "Par mois", u: 'km', v: s.goalKmM || ''}, {id: 'gy', l: "Par an", u: 'km', v: s.goalKmY || ''}],
    onSave: x => { s.goalKmW = Math.max(+x.gw || 0, 0); s.goalKmM = Math.max(+x.gm || 0, 0); s.goalKmY = Math.max(+x.gy || 0, 0); toast("Objectifs enregistrés"); }});
}
function runProgress() {
  const runs = runsAll().filter(r => r.km >= 1 && runSec(r) > 0).slice(-30);
  if (runs.length < 3) return '';
  const pts = runs.map(r => [r.d, runSec(r) / r.km / 60]);
  const recent = runs.slice(-5), before = runs.slice(-10, -5);
  const avg = rs => rs.reduce((a, r) => a + runSec(r), 0) / Math.max(sum(rs, 'km'), .1);
  let trend = '';
  if (before.length >= 3) { const d = avg(before) - avg(recent); trend = Math.abs(d) < 3 ? "Ton allure est restée la même sur tes dernières courses." : d > 0 ? fmtN("Tes 5 dernières courses étaient en moyenne {n} secondes par kilomètre plus rapides que les 5 d'avant.", Math.round(d)) : fmtN("Tes 5 dernières courses étaient en moyenne {n} secondes par kilomètre plus lentes que les 5 d'avant. C'est normal, p. ex. avec des courses tranquilles.", Math.round(-d)); }
  const long = runs.map(r => [r.d, r.km]);
  return `<section class="card">${head("Ton évolution", 'trending-up', 'var(--ind)')}
    <div class="small mute" style="font-weight:900">Allure moy. par course (min/km, plus bas = plus rapide)</div>
    <div style="color:var(--ink)">${lineChart(pts, '#6166f5', {h: 110})}</div>
    <div class="small mute" style="font-weight:900;margin-top:10px">Distance par course (km)</div>
    <div style="color:var(--ink)">${lineChart(long, '#16a896', {h: 90})}</div>
    ${trend ? `<p class="small" style="margin:8px 0 0">${trend}</p>` : ''}</section>`;
}
function runHistorySheet() {
  const runs = runsAll().slice().reverse(), groups = [];
  for (const r of runs) { const k = monthStart(r.d); let g = groups[groups.length - 1]; if (!g || g.k !== k) groups.push(g = {k, rs: []}); g.rs.push(r); }
  sheet(`<h2 class="sh">Toutes les courses</h2><p class="mute" style="margin-top:-6px">${fmtN("{n} courses", runs.length)}, ${fmt(sum(runs, 'km'), 1)} km</p>
    ${groups.map(g => `<div class="section-title row between"><span>${new Date(g.k).toLocaleDateString(LOC, {month: 'long', year: 'numeric'})}</span><span class="small mute">${fmt(sum(g.rs, 'km'), 1)} km</span></div>${g.rs.map(runItem).join('')}`).join('')}
    <button class="btn" data-close>Terminé</button>`);
}
const runItem = r => `<div class="item" data-run="${r.id}" role="button" tabindex="0">${r.r && r.r.length > 1 ? routeSVG(r.r, 44, true) : tile(r.tread ? 'move-up-right' : 'footprints', 'var(--teal)')}<div style="flex:1;min-width:0"><b>${fdate(r.d)}</b><div class="small mute">${durStr(runSec(r))}${r.km ? `, ${paceStr(runSec(r) / r.km)} /km` : ''}${r.gain ? `, ↑ ${fmt(r.gain, 0)} m` : ''}${r.tread ? ", tapis" : ''}, ${fmt(burned(r), 0)} kcal</div></div><b class="num">${fmt(r.km || 0, 2)} km</b></div>`;

/* ---------- Andere Aktivitäten (EMS, Rad, Schwimmen …) ---------- */
/* MET-Werte grob nach dem Compendium of Physical Activities. Verbrannt wird (MET − 1) × kg × Stunden, also ohne Grundumsatz. */
const ACTS = [
  ["Électrostimulation (EMS)", 'zap', 5.5, 20], ["Vélo, tranquille", 'bike', 4, 45], ["Vélo, soutenu", 'bike', 8, 45], ["Spinning", 'bike', 8.5, 45],
  ["Natation, tranquille", 'waves', 6, 30], ["Natation, soutenue", 'waves', 9.8, 30], ["Marche", 'footprints', 3.5, 45], ["Randonnée", 'mountain', 6, 90],
  ["Football", 'trophy', 7, 60], ["Tennis ou padel", 'circle-dot', 7, 60], ["Basket", 'circle-dot', 6.5, 60], ["Boxe, arts martiaux", 'swords', 9, 60],
  ["HIIT ou circuit", 'timer', 8, 30], ["Vélo elliptique", 'activity', 5, 30], ["Rameur", 'ship', 7, 30], ["Monter les escaliers", 'trending-up', 9, 20],
  ["Corde à sauter", 'repeat', 11, 15], ["Danse", 'music', 5, 60], ["Yoga", 'flower-2', 2.5, 60], ["Pilates", 'person-standing', 3, 45]
];
const actByName = n => ACTS.find(a => a[0].toLowerCase() === String(n || '').toLowerCase());
const actKcal = (met, min, kg = weightAt(Date.now())) => Math.round(Math.max(met - 1, 0) * kg * min / 60);

function actView() {
  const list = D.workouts.filter(w => w.kind === 'akt').slice(-15).reverse(), kg = weightAt(Date.now());
  return `<section class="card">${head("Autres activités", 'sparkles', 'var(--vio)')}
      <p class="small mute" style="margin-top:0">EMS, vélo, natation, foot et tout le reste. Les calories comptent dans « Brûlé ».</p>
      <div class="two" style="gap:10px"><button class="btn" style="--c:var(--vio)" id="actChat">${ic('message-circle')}Par chat</button><button class="btn" style="--c:var(--ind)" id="actPaste">${ic('clipboard-paste')}Réponse IA</button></div>
      <p class="small mute" style="margin:8px 0 0">« Réponse IA » : colle une réponse de Claude, ChatGPT ou d'une autre IA, l'appli reprend les valeurs.</p>
    </section>
    <section class="card">${head("Choix rapide", 'list', 'var(--ind)', "<span class=\"small mute\">Estimation pour toi</span>")}
      <div class="acts">${ACTS.map((a, i) => `<button data-act="${i}">${ic(a[1])}<b>${esc(a[0])}</b><span>${a[3]} min, env. ${actKcal(a[2], a[3], kg)} kcal</span></button>`).join('')}</div>
    </section>
    ${list.length ? `<section class="card">${head("Récents", 'history', 'var(--vio)')}${list.map(w => `<div class="item" data-aedit="${w.id}" role="button" tabindex="0">${tile(w.icon || actByName(w.title)?.[1] || 'sparkles', 'var(--vio)')}<div style="flex:1"><b>${esc(w.title || "Activité")}</b><div class="small mute">${fdate(w.d)}, ${fmt(w.min || 0, 0)} min</div></div><b class="num" style="color:var(--ora)">${fmt(burned(w), 0)} kcal</b></div>`).join('')}</section>` : ''}`;
}
function actSheet(item, preset) {
  const a = preset || actByName(item?.title);
  formSheet({title: item ? "Modifier l'activité" : "Noter une activité", col: 'var(--vio)', fields: [
    {id: 'title', l: "Quoi", type: 'text', v: item?.title ?? a?.[0] ?? '', ph: "p. ex. séance EMS"}, {id: 'd', l: "Moment", type: 'datetime', v: item ? item.d : Date.now()},
    {id: 'min', l: "Durée", u: 'min', v: item?.min ?? a?.[3] ?? 30}, {id: 'kcal', l: "Brûlé", u: 'kcal', v: item?.kcal, ph: a ? "vide = estimation" : "p. ex. 200"}],
    extra: `<p class="small mute">${a || item?.met ? "Laisse vide pour l'estimation d'après la durée et le poids. Une valeur de ta montre ou de ta salle est prioritaire." : "Sans valeur, l'appli estime environ 4 kcal par minute pour un effort moyen. Par chat, c'est plus précis."}</p>`,
    onSave: x => {
      if (!x.title) { toast("Indique ce que tu as fait, s'il te plaît."); return false; }
      if (!x.min) { toast("Indique la durée, s'il te plaît."); return false; }
      const pa = actByName(x.title) || a;
      const e = {d: x.d, title: x.title, min: x.min, kcal: x.kcal == null ? undefined : Math.round(x.kcal), met: pa?.[2] ?? item?.met ?? 5, icon: pa?.[1] ?? item?.icon};
      let entry = item;
      if (item) Object.assign(item, e); else { entry = {id: uid(), kind: 'akt', ...e}; D.workouts.push(entry); }
      sortBy('workouts'); hcPush([hcWorkout(entry)]);
    },
    onDelete: item ? () => { D.workouts = D.workouts.filter(w => w !== item); hcDel('workout', item.id); } : null});
}
function actChatSheet() {
  if (!aiReady()) return noKeySheet('sport');
  sheet(`<h2 class="sh">Sport par chat</h2><p class="mute" style="margin-top:-6px">Écris ce que tu as fait, idéalement avec la durée et l'intensité.</p>
    <textarea id="actText" placeholder="p. ex. 20 min d'EMS, niveau moyen, puis 15 min de vélo"></textarea>
    <button class="btn" style="--c:var(--vio)" id="actGo">${ic('sparkles')}Estimer les calories</button>`);
  $('#actText').focus();
  $('#actGo').onclick = () => { const t = $('#actText').value.trim(); if (!t) { toast("Écris quelque chose, s'il te plaît."); return; } actAnalyze(t); };
}
/* ---------- KI-Anbieter: Google Gemini (kostenloser Tarif) oder Anthropic Claude, jeweils mit eigenem Schlüssel ---------- */
const GEMINI_FREE = ['gemini-3.5-flash', 'gemini-2.5-flash', 'gemini-3-flash-preview'];
const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/';
const OPENAI_DEFAULT = 'gpt-6-luna';
const AI_PROVS = ['gemini', 'openai', 'anthropic'];
const AI_KEYS = {gemini: 'geminiKey', openai: 'openaiKey', anthropic: 'apiKey'};
const AI_MODELS = {gemini: 'geminiModel', openai: 'openaiModel', anthropic: 'model'};
/* Für Essens- und Sportschätzungen reicht ein schnelles Modell. Das spart viele Sekunden pro Foto. */
const AI_DEFAULT = {gemini: GEMINI_FREE[0], openai: OPENAI_DEFAULT, anthropic: 'claude-haiku-5-5'};
/* Schnellmodus: lange Denkphasen der Modelle abschalten. Lehnt ein Modell die Einstellung ab, wird ohne sie wiederholt und das gemerkt. */
/* Schnellste Denkstufe je Modell: von der schnellsten an probieren, was das Modell ablehnt, wird für dieses Gerät gemerkt */
const AI_FAST = (() => { try { return JSON.parse(localStorage.getItem('openreta.aifast') || '{}') || {}; } catch (e) { return {}; } })();
const fastKeep = () => { try { localStorage.setItem('openreta.aifast', JSON.stringify(AI_FAST)); } catch (e) {} };
const gemLevels = m => /2\.5/.test(m) ? [{thinkingBudget: 0}, null] : /flash/.test(m) ? (/3\.[7-9]-flash(?!-lite)/.test(m) ? [{thinkingLevel: 'low'}, null] : [{thinkingLevel: 'minimal'}, {thinkingLevel: 'low'}, null]) : [{thinkingLevel: 'low'}, null];
const oaiLevels = () => [{effort: 'none'}, {effort: 'minimal'}, {effort: 'low'}, null];
/* Sekunden unter dem Ladekreis, damit man sieht, dass noch etwas passiert */
function aiTick() {
  const el = $('.sheet .spinner + p'); if (!el) return;
  const t0 = Date.now(), base = el.textContent;
  const iv = setInterval(() => { if (!el.isConnected) return clearInterval(iv); const s = Math.round((Date.now() - t0) / 1000); el.textContent = s < 3 ? base : `${base} ${s} s`; }, 1000);
}
/* Probiert die Stufen der Reihe nach, bis eine angenommen wird */
async function aiTry(key, levels, send) {
  let i = Math.min(AI_FAST[key] || 0, levels.length - 1), res, data;
  for (;;) {
    res = await send(levels[i]); data = await res.json().catch(() => ({}));
    if (i < levels.length - 1 && fastErr(res.status, data?.error?.message)) { i++; AI_FAST[key] = i; fastKeep(); continue; }
    return {res, data};
  }
}
const fastErr = (st, t) => st === 400 && !/api.?key|credit|billing/i.test(String(t || '')) && /thinking|reasoning|effort|budget|level|unknown name|invalid/i.test(String(t || ''));
const AI = {
  prov: () => AI_PROVS.includes(D.settings.aiProvider) ? D.settings.aiProvider : 'anthropic',
  key: (p = AI.prov()) => D.settings[AI_KEYS[p]] || '',
  model: (p = AI.prov()) => D.settings[AI_MODELS[p]] || AI_DEFAULT[p],
  ready: () => WEB ? !!Cloud.sample : !!AI.key(),
  name: (p = AI.prov()) => ({gemini: 'Google Gemini', openai: 'OpenAI', anthropic: 'Anthropic Claude'})[p]
};
function aiError(status, text, prov) {
  const t = String(text || '');
  if (prov === 'gemini') {
    if (/API key not valid|API_KEY_INVALID|invalid api key/i.test(t) || status === 401) return new Error("La clé est incorrecte.");
    if (status === 403) return new Error("Cette clé n'a pas le droit d'utiliser l'API Gemini. Crée-en une nouvelle dans Google AI Studio.");
    if (status === 404) return new Error("Ce modèle n'existe pas. Vérifie-le sous « Avancé ».");
    if (status === 429) return new Error("La limite gratuite est atteinte pour le moment. Attends un peu ou réessaie demain.");
    if (/location is not supported|User location/i.test(t)) return new Error("Gemini n'est pas disponible dans ton pays pour le moment.");
  } else if (prov === 'openai') {
    if (status === 401) return new Error("La clé est incorrecte.");
    if (status === 404 || /model.*(not exist|not found)/i.test(t)) return new Error("Ce modèle n'existe pas. Vérifie-le sous « Avancé ».");
    if (status === 429 && /quota|billing/i.test(t)) return new Error("Pas de crédit. Recharge chez OpenAI sous Billing.");
    if (status === 429) return new Error("Trop de demandes en ce moment. Réessaie dans un instant.");
  } else {
    if (status === 401) return new Error("La clé est incorrecte.");
    if (status === 404) return new Error("Ce modèle n'existe pas. Vérifie-le sous « Avancé ».");
    if (status === 400 && /credit/i.test(t)) return new Error("Pas de crédit. Recharge sous Billing.");
    if (status === 429) return new Error("Trop de demandes en ce moment. Réessaie dans un instant.");
  }
  return new Error(t || `Erreur ${status}`);
}
/* Schickt Text und optional ein Foto (Data-URL) und gibt die Textantwort zurück */
async function aiText(prompt, image, maxTokens = 1200, o = {}) {
  const prov = o.prov || AI.prov(), key = o.key ?? AI.key();
  if (prov === 'gemini') {
    const model = o.model || D.settings.geminiModel || GEMINI_FREE[0], parts = [];
    if (image) parts.push({inline_data: {mime_type: 'image/jpeg', data: image.split(',')[1]}});
    parts.push({text: prompt});
    const cfg = {maxOutputTokens: Math.max(maxTokens * 3, 2048)};
    if (o.json) cfg.responseMimeType = 'application/json';
    const send = c => xfetch(`${GEMINI_URL}models/${encodeURIComponent(model)}:generateContent`, {method: 'POST', headers: {'content-type': 'application/json', 'x-goog-api-key': key}, body: JSON.stringify({contents: [{role: 'user', parts}], generationConfig: c})});
    const {res, data} = await aiTry('g:' + model, gemLevels(model), lv => send(lv ? {...cfg, thinkingConfig: lv} : cfg));
    if (!res.ok) throw aiError(res.status, data?.error?.message, 'gemini');
    const c = data.candidates?.[0], out = (c?.content?.parts || []).filter(p => p.text && !p.thought).map(p => p.text).join('');
    if (!out && (data.promptFeedback?.blockReason || /SAFETY|PROHIBITED/.test(c?.finishReason || ''))) throw new Error("Gemini a refusé la demande. Essaie de la formuler autrement.");
    return out;
  }
  if (prov === 'openai') {
    const content = [{type: 'input_text', text: prompt}];
    if (image) content.unshift({type: 'input_image', image_url: image});
    const m = o.model || AI.model('openai'), body = {model: m, max_output_tokens: Math.max(maxTokens * 3, 2048), input: [{role: 'user', content}]};
    const send = b => xfetch('https://api.openai.com/v1/responses', {method: 'POST', headers: {'content-type': 'application/json', authorization: 'Bearer ' + key}, body: JSON.stringify(b)});
    const {res, data} = await aiTry('o:' + m, oaiLevels(), lv => send(lv ? {...body, reasoning: lv} : body));
    if (!res.ok) throw aiError(res.status, data?.error?.message || data?.error?.code, 'openai');
    if (data.output_text) return data.output_text;
    return (data.output || []).filter(x => x.type === 'message').flatMap(x => x.content || []).filter(c => c.type === 'output_text' && c.text).map(c => c.text).join('');
  }
  const content = [];
  if (image) content.push({type: 'image', source: {type: 'base64', media_type: 'image/jpeg', data: image.split(',')[1]}});
  content.push({type: 'text', text: prompt});
  const res = await xfetch('https://api.anthropic.com/v1/messages', {method: 'POST', headers: {'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true'}, body: JSON.stringify({model: o.model || D.settings.model || AI_DEFAULT.anthropic, max_tokens: maxTokens, messages: [{role: 'user', content}]})});
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw aiError(res.status, data?.error?.message, 'anthropic');
  return (data.content || []).filter(c => c.type === 'text').map(c => c.text).join('');
}
/* Sucht ein passendes Gemini-Modell, bevorzugt eins aus dem kostenlosen Tarif */
async function geminiPick(key) {
  const res = await xfetch(`${GEMINI_URL}models?pageSize=200`, {headers: {'x-goog-api-key': key}});
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw aiError(res.status, data?.error?.message, 'gemini');
  const names = (data.models || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent')).map(m => String(m.name).replace(/^models\//, ''));
  const free = GEMINI_FREE.find(n => names.includes(n));
  if (free) return free;
  const ver = n => parseFloat((n.match(/gemini-(\d+(?:\.\d+)?)/) || [])[1]) || 0;
  return names.filter(n => /flash/.test(n) && !/lite|image|tts|live|audio|embed|thinking/.test(n)).sort((a, b) => ver(b) - ver(a) || a.length - b.length)[0] || null;
}
/* Sucht ein passendes OpenAI-Modell, bevorzugt ein günstiges */
async function openaiPick(key) {
  const res = await xfetch('https://api.openai.com/v1/models', {headers: {authorization: 'Bearer ' + key}});
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw aiError(res.status, data?.error?.message, 'openai');
  const ids = (data.data || []).map(m => String(m.id)).filter(n => /^gpt-/.test(n) && !/audio|realtime|tts|transcribe|search|image|codex|instruct|cyber|\d{4}-\d{2}-\d{2}/.test(n));
  const ver = n => parseFloat((n.match(/^gpt-(\d+(?:\.\d+)?)/) || [])[1]) || 0;
  const by = re => ids.filter(n => re.test(n)).sort((a, b) => ver(b) - ver(a) || a.length - b.length)[0];
  return by(/luna/) || by(/mini/) || by(/terra/) || by(/./) || null;
}
async function aiJSON(prompt) {
  if (WEB && Cloud.sample) return Cloud.sample.json(prompt);
  const out = await aiText(prompt, null, 900, {json: true});
  const m = out.match(/\{[\s\S]*\}/); if (!m) throw new Error("Aucune valeur reconnue.");
  return JSON.parse(m[0]);
}
async function actAnalyze(text) {
  sheet(`<h2 class="sh">Analyse en cours</h2><div class="spinner" role="status" aria-label="Chargement"></div><p class="mute" style="text-align:center">Un instant …</p>`);
  aiTick();
  const p = D.profile || {}, kg = weightAt(Date.now());
  const prompt = `Tu estimes la dépense calorique pour une appli de fitness. Personne : ${p.sex === 'w' ? "femme" : "homme"}${age() ? `, ${age()} ans` : ''}, ${fmt(kg, 1)} kg${p.height ? `, ${p.height} cm` : ''}. Infos de l'utilisateur : ${text}
Réponds uniquement en JSON, sans autre texte, dans ce format : {"items":[{"name":"Séance EMS","minutes":20,"kcal":150}],"hint":"courte remarque en français, p. ex. à quel point l'estimation est sûre"} Les kcal sont les calories brûlées activement, sans le métabolisme de base, pour la durée indiquée. Une entrée par activité, noms en français. Si la durée manque, suppose une durée habituelle et dis-le dans le hint.`;
  try {
    const r = await aiJSON(prompt);
    const n = v => Math.max(Number(String(v ?? 0).replace(',', '.')) || 0, 0);
    if (sheetOpen()) actResultSheet((r?.items || []).map(i => ({n: String(i.name || "Activité"), min: n(i.minutes), kcal: n(i.kcal)})), String(r?.hint || ''));
  } catch (e) {
    if (sheetOpen()) sheet(`<h2 class="sh">Ça n'a pas marché</h2><p class="mute">${esc(WEB ? sampleError(e) : e.message === 'Failed to fetch' ? "Pas de connexion. Vérifie ton internet." : e.message)}</p><button class="btn" data-close>OK</button>`);
  }
}
function actResultSheet(items, hint, after) {
  const row = (it, i) => `<div class="ai-item" data-act-i="${i}"><div class="row" style="gap:8px"><input type="checkbox" class="sw" data-k="on" checked aria-label="Appliquer"><input class="name" data-k="n" value="${esc(it.n)}" aria-label="Activité"></div><div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr))">${[['min', "Minutes"], ['kcal', 'kcal']].map(([k, l]) => `<label>${l}<input data-k="${k}" inputmode="decimal" value="${it[k] ? fmt(it[k], 0) : ''}"></label>`).join('')}</div></div>`;
  sheet(`<h2 class="sh">Sport reconnu</h2>${items.length ? items.map(row).join('') : "<p class=\"mute\">Aucune activité reconnue.</p>"}
    ${hint ? `<p class="small mute">${esc(hint)}</p>` : ''}
    ${fieldHtml({id: 'ad', l: "Moment", type: 'datetime', v: Date.now()})}
    <button class="btn" style="--c:var(--vio)" id="actSave" ${items.length ? '' : 'disabled'}>${ic('check')}Noter</button>
    <p class="small mute">Les valeurs sont des estimations. Tu peux les modifier avant d'enregistrer.</p>`);
  $('#actSave').onclick = () => {
    const d = readField({id: 'ad', type: 'datetime'});
    const rows = [...document.querySelectorAll('[data-act-i]')].map(el => { const g = k => el.querySelector(`[data-k=${k}]`); return {on: g('on').checked, n: g('n').value.trim() || "Activité", min: num(g('min').value) || 0, kcal: num(g('kcal').value)}; }).filter(x => x.on);
    const added = rows.map(x => { const a = actByName(x.n); return {id: uid(), kind: 'akt', d, title: x.n, min: x.min || 30, kcal: x.kcal == null ? undefined : Math.round(x.kcal), met: a?.[2] || 5, icon: a?.[1]}; });
    D.workouts.push(...added); sortBy('workouts'); hcPush(added.map(hcWorkout));
    closeSheet(); commit(); toast(`${added.length} ${added.length === 1 ? "Activité" : "activités"}, ${fmt(added.reduce((s, w) => s + burned(w), 0), 0)} kcal`);
    if (after) after();
  };
}

/* ---------- Antworten von KIs übernehmen (Claude, ChatGPT, Gemini …) ---------- */
const Clip = {
  async read() {
    try {
      if (IS_APP && AndroidApp.clipReadAsync) return await AndroidApp.clipReadAsync();
      if (IS_APP && AndroidApp.clipRead) return AndroidApp.clipRead();
      return await navigator.clipboard.readText();
    } catch (e) { return null; }
  },
  async write(t) {
    try { if (IS_APP && AndroidApp.clipWrite) { AndroidApp.clipWrite(t); return true; } await navigator.clipboard.writeText(t); return true; } catch (e) {}
    try { const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok; } catch (e) { return false; }
  }
};
const aiPrompt = () => `Quand je te donne un repas (photo ou texte) ou une activité sportive : estime les valeurs et écris en plus, à la fin de ta réponse, exactement une ligne dans ce format dans un bloc de code : RETA:{"essen":[{"n":"Nom","g":grammes,"kcal":calories,"p":protéines en g,"c":glucides en g,"f":lipides en g}],"sport":[{"n":"Activité","min":minutes,"kcal":calories brûlées activement sans métabolisme de base}]} Laisse de côté "essen" ou "sport" s'il n'y en a pas. Uniquement des nombres, pas d'unités. Je pèse ${fmt(weightAt(Date.now()), 1)} kg.`;

/* KI fragen in drei Schritten: Frage mit einem Tipp an ChatGPT, Claude oder Gemini schicken, Antwort kopieren, die App liest sie selbst aus */
const AIAPPS = [['chatgpt', 'ChatGPT', 'https://chatgpt.com/?q=', '#10a37f'], ['claude', 'Claude', 'https://claude.ai/new?q=', '#d97757'], ['gemini', 'Gemini', 'https://gemini.google.com/app', '#4b7bec']];
const askPrompt = (ctx, what) => aiPrompt() + '\n\n' + (what
  ? (ctx === 'sport' ? "Ce que j'ai fait : " : "Ce que j'ai mangé : ") + what
  : (ctx === 'sport' ? "Je t'écris tout de suite ce que j'ai fait." : "Je t'envoie tout de suite une photo ou je t'écris ce que j'ai mangé."));
const looksLikeAnswer = t => !!t && /RETA|kcal|kalorien|calor/i.test(t) && !(U.aiPend && (t === U.aiPend.prompt || t.includes(U.aiPend.prompt.slice(0, 60))));
/* Kommt man aus der KI-App zurück, schaut die App einmal kurz in die Zwischenablage */
/* Offene KI-Frage auch über einen Neustart merken: das iPhone lädt eine Homescreen-App beim Zurückkommen oft neu */
function aiPendSet(p) {
  U.aiPend = p;
  try { if (p) localStorage.setItem('openreta.aipend', JSON.stringify({ctx: p.ctx, t: p.t, prompt: p.prompt, what: p.what || '', tab: p.tab || ''})); else localStorage.removeItem('openreta.aipend'); } catch (e) {}
}
try { const p = JSON.parse(localStorage.getItem('openreta.aipend') || 'null'); if (p && Date.now() - p.t < 30 * 60e3) U.aiPend = p; else localStorage.removeItem('openreta.aipend'); } catch (e) {}
/* Zurück aus der KI-App: Ohne automatisches Auslesen (iPhone, Web) wieder genau im Fenster „KI fragen“ landen,
   auf dem Tab, von dem man losging, mit Schritt 2 „Antwort einfügen“ ganz oben */
function aiBack() {
  const p = U.aiPend; if (!p || Date.now() - p.t > 30 * 60e3 || (IS_APP && !IOS && AndroidApp.clipRead)) return;
  if (Date.now() - p.t < 1500) return;
  const b = $('#pClip');
  if (b) { b.scrollIntoView({block: 'center', behavior: 'smooth'}); b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge'); return; }
  if (sheetOpen()) return;
  const tab = p.tab || (p.ctx === 'sport' ? '' : 'food');
  if (tab && !D.session && U.tab !== tab && ['home', 'inj', 'train', 'body', 'food'].includes(tab)) { U.tab = tab; try { render(); } catch (e) {} }
  pasteSheet(p.ctx, p);
}
/* iPhone-Homescreen-App: Beim Zurückkommen aus der KI einmal frisch laden. Die offene Frage ist gespeichert,
   danach erscheint direkt „Antwort übernehmen“. So kann keine weiße Seite stehen bleiben. */
let hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { hiddenAt = Date.now(); return; }
  const away = hiddenAt ? Date.now() - hiddenAt : 0;
  if (!IS_APP && IOSWEB && U.aiPend && away > 1500) {
    let last = 0; try { last = +sessionStorage.getItem('openreta.aireload') || 0; } catch (e) {}
    if (Date.now() - last > 10000) { try { sessionStorage.setItem('openreta.aireload', Date.now()); save(); } catch (e) {} location.reload(); return; }
  }
  if (U.aiPend) setTimeout(aiBack, 450);
});
[1500, 2600, 4500].forEach(ms => setTimeout(() => { if (U.aiPend && !$('#pClip')) aiBack(); }, ms));
function aiCatch() {
  const p = U.aiPend; if (!p || Date.now() - p.t > 30 * 60e3 || !(IS_APP && !IOS && AndroidApp.clipRead)) return;
  let t = null; try { t = AndroidApp.clipRead(); } catch (e) {}
  if (!looksLikeAnswer(t) || t === p.seen) return;
  p.seen = t; aiPendSet(null); Native.vibrate(30); importText(t, p.ctx);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && U.aiPend) [350, 1000, 2200].forEach(ms => setTimeout(aiCatch, ms)); });
window.addEventListener('focus', () => { if (U.aiPend) setTimeout(aiCatch, 200); });

function pasteSheet(ctx, back) {
  const sport = ctx === 'sport', auto = IS_APP && !IOS && AndroidApp.clipRead;
  const step1 = `<div class="aistep"><span class="aino">1</span><div style="flex:1">
      <b>${sport ? "Qu'as-tu fait ?" : "Qu'as-tu mangé ?"}</b>
      <textarea id="aiWhat" placeholder="${sport ? "p. ex. 45 min de foot, puis 20 min de vélo" : "p. ex. 2 œufs, 1 tranche de pain complet avec du beurre, café au lait"}" style="min-height:64px;margin:6px 0 4px"></textarea>
      <div class="small mute">${sport ? "Tu peux aussi laisser vide et l'écrire directement dans l'appli IA." : "Pour une photo, laisse vide et ajoute l'image dans l'appli IA."}</div>
      <div class="aiapps">${AIAPPS.map(a => `<button data-aiapp="${a[0]}" style="--c:${a[3]}">${ic(a[0] === 'gemini' ? 'sparkle' : a[0] === 'claude' ? 'asterisk' : 'message-circle')}<span>${a[1]}</span></button>`).join('')}</div>
      <div class="small mute">La question avec le format est envoyée et aussi copiée, par sécurité.</div>
    </div></div>`;
  const step2 = `<div class="aistep"><span class="aino">2</span><div style="flex:1">
      <b>Copie la réponse et reviens</b>
      <div class="small mute" style="margin:2px 0 8px">${back ? (sport ? "Tu as demandé à l'IA pour ton sport." : "Tu as demandé à l'IA pour ton repas.") + " Copie la réponse là-bas, puis touche ici." : auto ? "L'appli reconnaît ensuite toute seule la réponse copiée." : "Puis colle-la ici."}</div>
      <button class="btn" style="--c:var(--vio)" id="pClip">${ic('clipboard-paste')}Coller la réponse</button>
      <details class="cimore"><summary>${ic('pencil')}Coller à la main</summary>
        <textarea id="pText" placeholder="Colle ici la réponse de l'IA (appui long, Coller)" style="min-height:110px"></textarea>
        <button class="btn" style="--c:var(--vio);margin-top:8px" id="pGo">${ic('wand-sparkles')}Reprendre les valeurs</button>
      </details>
      ${auto ? `<div class="gbox" style="--c:var(--teal);margin-top:6px">${ic('share-2')}<span>Encore plus rapide : dans l'appli IA, touche Partager sur la réponse et choisis OpenReta.</span></div>` : ''}
    </div></div>`;
  const pro = `<details class="cimore" style="margin-top:4px"><summary>${ic('settings-2')}Pour les pros : instructions permanentes</summary>
      <p class="small mute">Tu envoies les instructions une fois à l'IA (p. ex. dans ChatGPT sous « Personnaliser » ou dans un projet Claude). Ensuite elle ajoute toujours une ligne RETA, reconnue de façon fiable. Les réponses normales avec kcal, protéines etc. marchent aussi sans.</p>
      <button class="btn ghost" style="--c:var(--teal)" id="pPrompt">${ic('copy')}Copier les instructions pour l'IA</button>
    </details>`;
  sheet(back
    ? `<h2 class="sh">${ic('sparkles')} Reprendre la réponse</h2>${step2}
      <details class="cimore" style="margin-top:4px"><summary>${ic('rotate-ccw')}Renvoyer à l'IA</summary>${step1}</details>${pro}
      <button class="btn ghost" style="margin-top:10px" id="pCancel">Annuler</button>`
    : `<h2 class="sh">${ic('sparkles')} Demander à l'IA</h2>
      <p class="mute" style="margin-top:-6px">Demande à ChatGPT, Claude ou Gemini. L'appli lit ensuite les valeurs toute seule.</p>${step1}${step2}${pro}`);
  if (back && back.what) $('#aiWhat').value = back.what;
  const cx = $('#pCancel'); if (cx) cx.onclick = () => { aiPendSet(null); closeSheet(); };
  if (back) setTimeout(() => { const b = $('#pClip'); if (b) { b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge'); } }, 350);
  document.querySelectorAll('[data-aiapp]').forEach(b => b.onclick = async () => {
    const a = AIAPPS.find(x => x[0] === b.dataset.aiapp), q = askPrompt(ctx, ($('#aiWhat').value || '').trim()), url = a[0] === 'gemini' ? a[2] : a[2] + encodeURIComponent(q);
    aiPendSet({ctx, t: Date.now(), prompt: q, what: ($('#aiWhat').value || '').trim(), tab: D.session ? '' : U.tab});
    if (!IS_APP) {
      /* Web-App: alles sofort im selben Tipp, ohne Warten. Ein echter Link öffnet die KI in Safari bzw. der KI-App,
         statt die Homescreen-App selbst wegzunavigieren (danach blieb sie auf dem iPhone weiß). */
      try { navigator.clipboard.writeText(q).catch(() => {}); } catch (e) {}
      const l = document.createElement('a'); l.href = url; l.target = '_blank'; l.rel = 'noopener noreferrer'; document.body.appendChild(l); l.click(); l.remove();
    } else { await Clip.write(q); Native.url(url); }
    toast(a[0] === 'gemini' ? "Question copiée. Colle-la dans Gemini et envoie." : "La question est aussi copiée, au cas où elle ne serait pas déjà remplie.");
  });
  $('#pClip').onclick = async () => {
    const t = await Clip.read();
    if (looksLikeAnswer(t)) { aiPendSet(null); importText(t, ctx); }
    else if (t && U.aiPend && t.includes(U.aiPend.prompt.slice(0, 60))) toast("Le presse-papiers contient encore la question. Copie d'abord la réponse de l'IA.");
    else { toast("Pas de réponse dans le presse-papiers. Colle le texte à la main."); const d = $('#pText')?.closest('details'); if (d) d.open = true; }
  };
  $('#pGo').onclick = () => { const t = $('#pText').value.trim(); if (!t) { toast("Colle d'abord la réponse, s'il te plaît."); return; } aiPendSet(null); importText(t, ctx); };
  $('#pPrompt').onclick = async () => toast(await Clip.write(aiPrompt()) ? "Instructions copiées. Colle-les dans l'IA." : "La copie n'a pas marché.");
  if (auto && !U.aiPend) { try { const t = AndroidApp.clipRead(); if (t && /RETA/.test(t)) { const ta = $('#pText'); ta.value = t; ta.closest('details').open = true; } } catch (e) {} }
}
function importText(text, ctx) {
  const r = parseAI(text, ctx);
  if (!r.food.length && !r.sport.length) {
    sheet(`<h2 class="sh">Aucune valeur trouvée</h2><p class="mute">Le texte ne contient pas de calories que l'appli peut attribuer. Vérifie que toute la réponse est copiée, ou demande à l'IA une liste avec kcal, protéines, glucides et lipides.</p>
      <textarea id="pText" style="min-height:120px">${esc(text)}</textarea><button class="btn" style="--c:var(--vio)" id="pGo">${ic('wand-sparkles')}Réessayer</button>`);
    $('#pGo').onclick = () => importText($('#pText').value, ctx);
    return;
  }
  const sport = r.sport.length ? () => actResultSheet(r.sport, r.food.length ? '' : "Repris de la réponse IA. Vérifie rapidement les valeurs.") : null;
  if (r.food.length) resultSheet(r.food, "Repris de la réponse IA. Vérifie rapidement les valeurs." + (r.sport.length ? " Ensuite vient le sport." : ''), null, sport);
  else sport();
}
window.__shared = t => { if (t) { closeSheet(); importText(String(t), null); } };

/* Zahlen wie „1.200“, „2,5“, „600–700“ (Mittelwert) */
const NUMRE = '(\\d{1,3}(?:\\.\\d{3})+(?![\\d,])|\\d+(?:[.,]\\d+)?)';
const RANGE = NUMRE + '(?:\\s*(?:–|—|-|bis|to)\\s*' + NUMRE + ')?';
const APPROX = '(?:ca\\.?|circa|~|≈|etwa|rund|ungefähr|approx\\.?)?\\s*';
function pnum(a, b) {
  const f = s => s == null ? null : /^\d{1,3}(\.\d{3})+$/.test(s) ? +s.replace(/\./g, '') : +s.replace(',', '.');
  const x = f(a), y = f(b);
  return y != null && !isNaN(y) && y >= x ? (x + y) / 2 : x;
}
const LBL = {p: '(?:eiwei(?:ß|ss)|proteine?|\\bew\\b)', c: '(?:kohlenhydrate?|\\bkh\\b|carbs?|carbohydrates?)', f: '(?:fett(?!s)|\\bfat\\b)'};
const SPORTRE = /(training|trainiert|joggen|\blauf|radfahr|fahrrad|\bbike|schwimm|\bems\b|workout|verbrann|verbrenn|verbrauch|burn|aktivität|\bsport|yoga|pilates|tanzen|fu(ß|ss)ball|tennis|padel|wander|spazier|boxen|crossfit|hiit|spinning|rudern|zumba|klettern|skifahr|squash|basketball|volleyball|handball|seilspring|treppen)/i;
const TOTALRE = /(gesamt|summe|total|insgesamt|zusammen)/i;

function fieldsOf(line) {
  const s = line, o = {}, spans = [];
  const grab = (re, k, mult = 1) => { const m = s.match(re); if (m && o[k] == null) { o[k] = pnum(m[1], m[2]) * mult; spans.push(m[0]); } };
  grab(new RegExp(APPROX + RANGE + '\\s*(?:kcal|kilokalorien|kalorien|calories|cal)\\b', 'i'), 'kcal');
  grab(new RegExp('(?:kcal|kalorien|calories|energie|energy|brennwert)\\s*(?:\\(kcal\\))?\\s*[:=–-]?\\s*' + APPROX + RANGE + '(?!\\s*kj)', 'i'), 'kcal');
  const valueFirst = Object.values(LBL).some(l => new RegExp(RANGE + '\\s*g\\s*' + l, 'i').test(s));
  for (const k of ['p', 'c', 'f']) {
    if (valueFirst) grab(new RegExp(APPROX + RANGE + '\\s*g\\s*' + LBL[k], 'i'), k);
    grab(new RegExp(LBL[k] + '\\s*[:=–-]?\\s*' + APPROX + RANGE + '\\s*g?', 'i'), k);
  }
  grab(new RegExp(RANGE + '\\s*(?:min|minuten|minutes|mins)\\b', 'i'), 'min');
  grab(new RegExp(RANGE + '\\s*(?:h|std\\.?|stunden?|hours?)\\b', 'i'), 'min', 60);
  let rest = s; for (const x of spans) rest = rest.replace(x, ' ');
  const gm = rest.match(new RegExp(APPROX + RANGE + '\\s*(?:g|gramm|grams|ml)\\b', 'i'));
  if (gm) { o.g = pnum(gm[1], gm[2]); rest = rest.replace(gm[0], ' '); }
  return o;
}
function nameOf(line) {
  let t = line.replace(/[*_#`>|]/g, ' ').replace(/^\s*(?:[-•·–]|\d+[.)])\s*/, '').trim();
  const cut = t.search(/[:=]|\s[–—-]\s|\(|\d/);
  if (cut > 0) t = t.slice(0, cut);
  t = t.replace(/\b(ca|circa|etwa|rund|ungefähr)\.?\s*$/i, '').replace(/[\s,;:–—-]+$/, '').trim();
  if (!t || /^(kcal|kalorien|calories|energie|eiwei(ß|ss)|protein|kohlenhydrate?|kh|fett|fat|carbs?|menge|portion|dauer|zeit|nährwerte|makros)$/i.test(t)) return '';
  return t.length > 60 ? t.slice(0, 60) : t;
}
function balancedJSON(text, from) {
  const i = text.indexOf('{', from); if (i < 0) return null;
  let depth = 0, str = false, esc2 = false;
  for (let j = i; j < text.length; j++) {
    const ch = text[j];
    if (str) { if (esc2) esc2 = false; else if (ch === '\\') esc2 = true; else if (ch === '"') str = false; continue; }
    if (ch === '"') str = true; else if (ch === '{') depth++; else if (ch === '}') { depth--; if (!depth) return text.slice(i, j + 1); }
  }
  return null;
}
function fromJSON(o, ctx) {
  const n = v => { const x = num(String(v ?? '').replace(/[^\d,.-]/g, '')); return x == null ? null : Math.max(x, 0); };
  const pick = (x, ks) => { for (const k of ks) if (x[k] != null) return x[k]; return null; };
  let food = o.essen || o.food || o.foods || o.mahlzeit || null, sport = o.sport || o.aktivitaeten || o.activities || o.aktivitäten || null;
  if (!food && !sport && Array.isArray(o.items)) { const hasMacro = o.items.some(i => i.protein != null || i.p != null || i.carbs != null || i.fat != null); if (hasMacro || ctx !== 'sport') food = o.items; else sport = o.items; }
  return {
    food: (food || []).map(i => ({n: String(pick(i, ['n', 'name', 'lebensmittel']) || "Aliment"), g: n(pick(i, ['g', 'grams', 'gramm', 'menge'])) || 0, kcal: n(pick(i, ['kcal', 'kalorien', 'calories'])) || 0, p: n(pick(i, ['p', 'protein', 'eiweiss', 'eiweiß'])) || 0, c: n(pick(i, ['c', 'carbs', 'kh', 'kohlenhydrate'])) || 0, f: n(pick(i, ['f', 'fat', 'fett'])) || 0})),
    sport: (sport || []).map(i => ({n: String(pick(i, ['n', 'name', 'aktivitaet', 'activity']) || "Activité"), min: n(pick(i, ['min', 'minutes', 'minuten', 'dauer'])) || 0, kcal: n(pick(i, ['kcal', 'kalorien', 'calories'])) || 0}))
  };
}
function parseAI(text, ctx) {
  text = String(text || '').replace(/\r/g, '');
  /* 1) RETA-Zeile oder JSON aus einem Code-Block */
  const starts = []; let m; const re = /RETA\s*:/gi; while ((m = re.exec(text))) starts.push(m.index);
  for (const i of starts) { const j = balancedJSON(text, i); if (j) { try { const r = fromJSON(JSON.parse(j), ctx); if (r.food.length || r.sport.length) return r; } catch (e) {} } }
  for (let i = text.indexOf('{'); i >= 0; i = text.indexOf('{', i + 1)) { const j = balancedJSON(text, i); if (!j) break; try { const r = fromJSON(JSON.parse(j), ctx); if (r.food.length || r.sport.length) return r; } catch (e) {} }
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  const items = [], totals = [];
  /* 2) Markdown-Tabellen */
  const rows = lines.filter(l => l.startsWith('|')).map(l => l.replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
  if (rows.length >= 2) {
    const hdr = rows[0].map(h => h.toLowerCase()), col = {};
    hdr.forEach((h, i) => {
      const k = /kcal|kalorien|calories|energie/.test(h) ? 'kcal' : /eiwei|protein/.test(h) ? 'p' : /kohlenhydrat|carb|\bkh\b/.test(h) ? 'c' : /fett|\bfat\b/.test(h) ? 'f' : /dauer|minuten|\bmin\b|duration/.test(h) ? 'min' : /menge|gramm|portion|gewicht|amount|^g$|\(g\)/.test(h) ? 'g' : /lebensmittel|zutat|speise|gericht|komponente|name|item|food|produkt|aktivit|sport|übung|mahlzeit|was/.test(h) ? 'n' : null;
      if (k && col[k] == null) col[k] = i;
    });
    if (col.kcal != null) {
      for (const r of rows.slice(1)) {
        if (r.every(c => /^:?-{2,}:?$/.test(c) || !c)) continue;
        const v = k => { if (col[k] == null) return null; const mm = (r[col[k]] || '').match(new RegExp(RANGE)); return mm ? pnum(mm[1], mm[2]) : null; };
        const nm = (r[col.n ?? 0] || '').replace(/[*_`]/g, '').trim();
        const it = {n: nm, kcal: v('kcal'), p: v('p'), c: v('c'), f: v('f'), g: v('g'), min: v('min'), line: r.join(' ')};
        if (it.kcal == null) continue;
        (TOTALRE.test(nm) ? totals : items).push(it);
      }
    }
  }
  /* 3) Freitext: eine Zeile pro Lebensmittel oder Werte über mehrere Zeilen verteilt */
  if (!items.length) {
    let pending = '', cur = null;
    for (const raw of lines) {
      if (raw.startsWith('|') || /^```/.test(raw)) continue;
      const f = fieldsOf(raw), nm = nameOf(raw), isTotal = TOTALRE.test(raw.slice(0, 40));
      const hasMacro = f.p != null || f.c != null || f.f != null;
      if (f.kcal == null && !hasMacro && f.min == null) { if (nm && nm.length <= 60 && /[a-zäöüß]/i.test(nm)) { pending = nm; cur = null; } continue; }
      if (isTotal && f.kcal != null) { totals.push({n: "Repas", ...f, line: raw}); cur = null; continue; }
      if (f.kcal != null) {
        if (nm && !(cur && cur.kcal == null && !nm)) { cur = {n: nm, ...f, line: raw}; items.push(cur); pending = ''; }
        else if (cur && cur.kcal == null) Object.assign(cur, Object.fromEntries(Object.entries(f).filter(([k]) => cur[k] == null)), {line: cur.line + ' ' + raw});
        else { cur = {n: pending || '', ...f, line: (pending || '') + ' ' + raw}; items.push(cur); pending = ''; }
      } else if (cur && !TOTALRE.test(cur.n)) {
        for (const [k, v] of Object.entries(f)) if (cur[k] == null) cur[k] = v;
        cur.line += ' ' + raw;
      } else if (pending || nm) { cur = {n: nm || pending, ...f, line: raw}; items.push(cur); pending = ''; }
    }
  }
  const list = (items.filter(i => i.kcal != null).length ? items : totals).filter(i => i.kcal != null && i.kcal > 0);
  const food = [], sport = [];
  for (const i of list) {
    const macros = i.p != null || i.c != null || i.f != null, sportish = SPORTRE.test((i.n || '') + ' ' + (i.line || ''));
    const isSport = !macros && (ctx === 'sport' ? true : ctx === 'food' ? sportish && i.min != null : sportish || (i.min != null && i.g == null));
    if (isSport) {
      let nm = i.n || '';
      if (nm.length < 4 || /^(bei|mit|für|du|ich|das|die|der|ein|eine|wenn|hier|etwa|also|in|nach|beim|dein|deine)\b/i.test(nm)) { const mm = (i.line || '').match(new RegExp('\\S*' + SPORTRE.source + '\\S*', 'i')); nm = mm ? mm[0].replace(/[^\wäöüÄÖÜß-]/g, '').replace(/^\w/, c => c.toUpperCase()) : "Activité"; }
      sport.push({n: nm, min: i.min || 0, kcal: i.kcal});
    }
    else food.push({n: i.n || "Repas", g: i.g || 0, kcal: i.kcal, p: i.p || 0, c: i.c || 0, f: i.f || 0});
  }
  return {food, sport};
}
window.__parseAI = parseAI;

/* KI-Verbindung: Google Gemini (kostenlos bis zu einem Limit) oder Anthropic Claude, mit eigenem Schlüssel */
function apiSheet(prov) {
  const s = D.settings, cur = AI.prov(), on = !!AI.key();
  prov = prov || (on ? cur : 'gemini');
  const g = prov === 'gemini', oa = prov === 'openai', isCur = prov === cur && on;
  const steps = oa
    ? `<ol class="gsteps"><li><span>Sur <b>platform.openai.com</b> et connecte-toi.</span></li><li><span>Sous <b>Billing</b> ajoute un peu de crédit.</span></li><li><span>Sous <b>API keys</b> touche « Create new secret key » et copie la clé.</span></li><li><span>Colle-le ici et touche « Connecter ».</span></li></ol><button class="chip preset" style="--c:var(--ind);margin:0 0 12px" id="akOpen">${ic('external-link')}Ouvrir la plateforme OpenAI</button>`
    : g
    ? `<ol class="gsteps"><li><span><b>aistudio.google.com/apikey</b> et connecte-toi avec ton compte Google.</span></li><li><span>Touche « Créer une clé API » (Create API key) et copie la clé.</span></li><li><span>Colle-le ici et touche « Connecter ».</span></li></ol><button class="chip preset" style="--c:var(--ind);margin:0 0 12px" id="akOpen">${ic('external-link')}Ouvrir Google AI Studio</button>`
    : `<ol class="gsteps"><li><span>Sur <b>console.anthropic.com</b> et connecte-toi.</span></li><li><span>Sous <b>Billing</b> ajoute un peu de crédit.</span></li><li><span>Sous <b>API Keys</b> touche « Create Key » et copie le code.</span></li><li><span>Colle-le ici et touche « Connecter ».</span></li></ol><button class="chip preset" style="--c:var(--ind);margin:0 0 12px" id="akOpen">${ic('external-link')}Ouvrir la console Anthropic</button>`;
  sheet(`<div style="text-align:center"><span class="stepico" style="--c:${on ? 'var(--teal)' : 'var(--ind)'}">${ic(on ? 'plug-zap' : 'plug')}</span></div>
    <h2 class="sh" style="text-align:center;margin:10px 0 2px">Connecter l'IA</h2>
    <p class="small mute" style="text-align:center;margin:0 0 12px">${on ? fmtN("Connecté à {n}. La photo, le chat repas et le chat sport sont activés.", AI.name(cur)) : "Facultatif. Sans clé, tout le reste fonctionne, et « Coller la réponse IA » marche toujours."}</p>
    <div class="seg" id="akProv" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:10px">${AI_PROVS.map(p => `<button data-p="${p}" aria-pressed="${p === prov}">${{gemini: 'Gemini', openai: 'OpenAI', anthropic: 'Claude'}[p]}</button>`).join('')}</div>
    ${oa ? gBox("Un abonnement ChatGPT ne couvre pas ça. La clé fonctionne avec ton propre crédit chez OpenAI. Le modèle standard pas cher coûte en général quelques centimes par mois.", 'var(--ind)', 'info') : g ? gBox("Gratuit jusqu'à une limite quotidienne, il suffit d'un compte Google. Important : avec l'offre gratuite, Google peut utiliser tes saisies et tes photos pour améliorer ses produits. N'envoie donc rien que tu ne veux pas partager.", 'var(--teal)', 'gift') : gBox("Un abonnement Claude ne couvre pas ça. La clé fonctionne avec ton propre crédit chez Anthropic, en général quelques euros par mois.", 'var(--ind)', 'info')}
    ${isCur ? '' : steps}
    <label class="f" for="f_akey">Clé API<span class="row" style="gap:6px;flex:1;justify-content:flex-end"><input id="f_akey" class="wide" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${g ? 'AIza...' : oa ? 'sk-...' : 'sk-ant-...'}" value="${esc(AI.key(prov))}" style="width:100%;max-width:220px"><button class="round" id="akPaste" aria-label="Coller">${ic('clipboard-paste')}</button></span></label>
    <details class="cimore"><summary>${ic('settings-2')}Avancé</summary>${fieldHtml({id: 'amodel', l: "Modèle", type: 'text', v: AI.model(prov)})}${g || oa ? "<p class=\"small mute\" style=\"margin-top:0\">Si l'appli ne trouve pas le modèle, elle en cherche automatiquement un qui convient.</p>" : ''}</details>
    <div id="akMsg"></div>
    <button class="btn" style="--c:var(--teal)" id="akSave">${ic('plug-zap')}${isCur ? "Enregistrer et tester" : "Connecter"}</button>
    ${isCur ? `<button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="akOff">${ic('unplug')}Déconnecter</button>` : ''}
    <p class="small mute">${fmtN("La clé reste uniquement sur cet appareil et est envoyée directement à {n}. Traite-la comme un mot de passe.", g ? 'Google' : oa ? 'OpenAI' : 'Anthropic')}</p>`);
  $('#akProv').onclick = e => { const b = e.target.closest('[data-p]'); if (b && b.dataset.p !== prov) apiSheet(b.dataset.p); };
  const open = $('#akOpen'); if (open) open.onclick = () => Native.url(g ? 'https://aistudio.google.com/apikey' : oa ? 'https://platform.openai.com/api-keys' : 'https://console.anthropic.com/settings/keys');
  $('#akPaste').onclick = async () => { const t = await Clip.read(); if (t) $('#f_akey').value = t.trim(); else toast("Presse-papiers vide ou bloqué."); };
  const msg = (t, col, icn) => { $('#akMsg').innerHTML = gBox(t, col, icn); icons(); };
  $('#akSave').onclick = async () => {
    const key = $('#f_akey').value.trim();
    let model = $('#f_amodel').value.trim() || AI_DEFAULT[prov];
    if (!key) { msg("Colle d'abord la clé, s'il te plaît.", 'var(--ora)', 'triangle-alert'); return; }
    /* Schlüssel verrät den Anbieter: sk-ant- ist Anthropic, AIza ist Google, sonst sk- ist OpenAI */
    const kp = key.startsWith('sk-ant-') ? 'anthropic' : key.startsWith('AIza') ? 'gemini' : key.startsWith('sk-') ? 'openai' : prov;
    if (kp !== prov) { if (model === AI.model(prov)) model = AI.model(kp); prov = kp; }
    const gg = prov === 'gemini';
    msg("Test de la connexion …", 'var(--ind)', 'loader');
    const test = m => aiText("Réponds uniquement par OK.", null, 20, {prov, key, model: m});
    try {
      try { await test(model); }
      catch (e) {
        if (prov === 'anthropic' || !/Modell/.test(e.message)) throw e;
        const pick = gg ? await geminiPick(key) : await openaiPick(key);
        if (!pick) throw new Error("Aucun modèle adapté trouvé.");
        model = pick; await test(model);
      }
      Object.assign(s, {[AI_KEYS[prov]]: key, [AI_MODELS[prov]]: model, aiProvider: prov});
      save();
      msg(fmtN("Connecté à {n}. La photo, le chat et le chat sport sont maintenant activés.", AI.name(prov)), 'var(--teal)', 'circle-check'); Native.vibrate(40);
      setTimeout(() => { if (sheetOpen()) apiSheet(); }, 1200);
    } catch (e) { msg(e.message === 'Failed to fetch' ? "Pas de connexion. Vérifie ton internet." : e.message, 'var(--pro)', 'circle-x'); }
  };
  const off = $('#akOff'); if (off) off.onclick = () => confirmSheet("Déconnecter l'IA ? La clé sera supprimée de cet appareil.", "Déconnecter", () => { s[AI_KEYS[prov]] = ''; save(); toast("Déconnecté"); });
}

/* ---------- Anfänger-Guide: kurz, sortiert, ohne Dosisempfehlungen ---------- */
/* Grundlage: Beginner's Guide 2026 aus r/Retatrutide (Studien TRIUMPH-1 u. a.), vereinfacht. */
const skinSVG = () => `<svg viewBox="0 0 320 150" style="width:100%;height:auto;display:block" role="img" aria-label="Angle d'injection : aiguille courte à la verticale, aiguille longue en oblique dans le pli cutané">
  <rect x="0" y="40" width="320" height="10" rx="2" fill="#f2b8a0"/><rect x="0" y="50" width="320" height="58" fill="#f9dc8c"/><rect x="0" y="108" width="320" height="42" fill="#e58a8a"/>
  <text x="6" y="47" font-size="9" font-weight="800" fill="#7a3d2a">Peau</text><text x="6" y="82" font-size="11" font-weight="900" fill="#8a6a10">Graisse : c'est ici que ça doit aller</text><text x="6" y="134" font-size="11" font-weight="900" fill="#fff">Muscle : pas ici</text>
  <g><rect x="96" y="2" width="14" height="26" rx="3" fill="#6166f5"/><rect x="101" y="28" width="4" height="40" fill="#555"/><circle cx="103" cy="70" r="5" fill="#9d5cf0" opacity=".8"/>
  <text x="103" y="-2" text-anchor="middle" font-size="0">.</text><text x="118" y="18" font-size="10" font-weight="900" fill="currentColor">4 mm : à la verticale</text></g>
  <path d="M180 40 Q215 6 250 40" fill="#f2b8a0" stroke="#e29a80" stroke-width="2"/><path d="M186 40 Q215 14 244 40 Z" fill="#f9dc8c"/>
  <g transform="rotate(45 228 52)"><rect x="221" y="-8" width="14" height="30" rx="3" fill="#6166f5"/><rect x="226" y="22" width="4" height="36" fill="#555"/></g>
  <circle cx="212" cy="68" r="5" fill="#9d5cf0" opacity=".8"/>
  <text x="250" y="18" font-size="10" font-weight="900" fill="currentColor">8 à 13 mm :</text><text x="250" y="30" font-size="10" font-weight="900" fill="currentColor">Pli cutané, 45°</text>
</svg>`;
const gSteps = list => `<ol class="gsteps">${list.map(x => `<li><span>${x}</span></li>`).join('')}</ol>`;
const gList = (list, icon = 'check', col = 'var(--teal)') => `<ul class="glist">${list.map(x => `<li>${ic(icon, col)}<span>${x}</span></li>`).join('')}</ul>`;
const gBox = (txt, col = 'var(--ind)', icon = 'info') => `<div class="gbox" style="--c:${col}">${ic(icon)}<span>${txt}</span></div>`;

const GUIDE = [
  ['shield-alert', 'var(--pro)', "Avant de commencer", "Ce que tu dois savoir sur le rétatrutide", () => `
    ${gBox("Le rétatrutide est <b>non autorisé</b>. Ce que tu achètes n'est pas contrôlé : la quantité, la pureté, voire le principe actif lui-même peuvent être différents (parfois c'est du tirzépatide ou seulement de l'excipient).", 'var(--pro)', 'triangle-alert')}
    ${gList(["Stylos et seringues préremplis : tu ne sais pas ce qu'il y a dedans, en quelle quantité, avec quoi et quand ça a été reconstitué.", "Signes d'arnaque : quelqu'un t'écrit en premier, frais supplémentaires (douane, assurance, « caution »), pression sur le temps, offres qui semblent trop faciles.", "Dis à ton médecin et à ton pharmacien que tu en prends. Ils ne peuvent tenir compte que de ce qu'ils savent.", "Les infos des réseaux sociaux ne remplacent pas les études. En cas de doute, renseigne-toi ou demande à un médecin."], 'circle-alert', 'var(--pro)')}`],
  ['shopping-basket', 'var(--ind)', "Ce qu'il te faut", "Liste d'achats avant la première fois", () => `
    ${gList(["<b>Seringues à insuline U-100</b> (100 unités = 1 ml), idéalement avec une aiguille fine et courte", "<b>Eau bactériostatique</b> (eau BAC) pour la reconstitution", "<b>Tampons d'alcool</b>, plein de", "<b>Collecteur d'aiguilles</b> pour les aiguilles usagées", "Facultatif : <b>Filtre seringue 0,22 µm</b> et un flacon stérile vide"], 'package-check', 'var(--ind)')}
    ${gBox("L'eau stérile normale ne contient pas de conservateur. Pour un flacon que tu piques plusieurs fois, prends donc de l'eau BAC.")}`],
  ['flask-conical', 'var(--vio)', "Reconstituer la poudre", "Bien mélanger la poudre et l'eau BAC", () => `
    ${SCENES.mix()}
    ${gSteps(["Lave-toi les mains, nettoie ton plan de travail.", "Essuie les deux bouchons (poudre et eau BAC) à l'alcool, laisse sécher un peu.", "Aspire la quantité d'eau BAC voulue.", "Laisse-la couler lentement le long de la paroi en verre dans le flacon de poudre, ne la projette pas directement sur la poudre.", "<b>Ne pas secouer</b>, fais seulement tourner doucement ou laisse reposer jusqu'à ce que tout soit limpide.", "Écris la date sur le flacon et ajoute-le dans l'appli comme nouveau flacon."])}
    ${gBox("<b>La quantité d'eau ne change rien à la quantité de principe actif.</b> 10 mg restent 10 mg. Plus d'eau signifie seulement plus d'unités par dose (plus facile à mesurer précisément). Moins d'eau : moins de liquide par injection. Le seul point important, c'est d'indiquer la quantité dans l'appli.", 'var(--teal)', 'droplets')}`],
  ['calculator', 'var(--vio)', "Les unités ne sont pas des mg", "Le calcul le plus important, expliqué simplement", () => `
    ${SCENES.units()}
    ${gBox("Les unités mesurent du <b>liquide</b>, pas du principe actif. Selon le mélange, 20 unités peuvent faire 1, 2 ou 4 mg. Parle donc toujours en mg, pas en unités.", 'var(--ora)', 'triangle-alert')}
    <div class="gcalc"><div><b>1</b><span>mg ÷ ml d'eau</span><em>= mg par ml</em></div><div><b>2</b><span>Dose ÷ mg par ml</span><em>= ml</em></div><div><b>3</b><span>ml × 100</span><em>= unités</em></div></div>
    <p class="small mute" style="margin:8px 0">Exemple de calcul, pas une recommandation de dose : 10 mg dans 2 ml = 5 mg/ml. 1 mg ÷ 5 = 0,2 ml = 20 unités.</p>
    ${gBox("C'est ce que fait le <b>Calculateur Reta</b> et chaque injection dans l'appli, automatiquement. Pour vérifier, calcule à l'envers : unités ÷ 100 × mg/ml = ta dose.", 'var(--teal)', 'sparkles')}
    <button class="btn ghost" style="--c:var(--vio);margin-top:10px" id="gCalc">${ic('calculator')}Vers le calculateur Reta</button>`],
  ['eye', 'var(--teal)', "Limpide ou trouble ?", "Comment reconnaître un bon flacon", () => `
    ${SCENES.clear()}
    <p class="small mute" style="margin:4px 0 8px">Limpide et incolore, c'est bien. Quelques bulles ou un léger trouble, c'est OK si ça redevient limpide après quelques minutes. S'il reste trouble, avec des flocons, des points ou une couleur : à jeter.</p>
    ${gList(["Trouble en sortant du frigo ? Laisse-le 15 à 30 minutes à température ambiante, fais-le tourner doucement. Ne pas chauffer, ne pas secouer.", "N'aspire que lorsqu'il est limpide.", "Un filtre ne sauve pas un flacon trouble. Limpide ne veut pas non plus automatiquement dire propre.", "Trouble après congélation : à jeter."])}`],
  ['refrigerator', 'var(--fat)', "Conservation", "Frigo oui, congélateur non", () => `
    ${SCENES.fridge()}
    ${gList(["<b>Reconstitué :</b> au frigo, 2 à 8 °C, à l'abri de la lumière, pas dans la porte. Se conserve généralement des semaines à des mois.", "<b>Ne pas congeler</b>une fois reconstitué. Dans les tests, ça a fait perdre plus de principe actif.", "<b>La poudre</b> (pas encore reconstituée) est la plus stable : au frais, au sec, à l'abri de la lumière.", "Avant chaque prélèvement, essuie le bouchon et utilise <b>une nouvelle aiguille à chaque fois</b> .", "Pique le bouchon à la verticale et lentement, à un endroit différent à chaque fois. Sinon des morceaux de caoutchouc peuvent tomber dans le flacon."], 'check', 'var(--fat)')}
    ${gBox("Indique une date « À utiliser avant » en ajoutant le flacon. L'appli te le rappelle à temps.", 'var(--teal)', 'calendar-clock')}`],
  ['syringe', 'var(--ind)', "Bien injecter", "Sous la peau, dans la graisse, pas dans le muscle", () => `
    ${SCENES.pinch()}
    <div class="card" style="padding:10px;margin:0 0 10px;color:var(--ink)">${skinSVG()}</div>
    ${gSteps(["Choisis une zone : <b>Abdos</b> (au moins 5 cm du nombril), <b>Cuisse</b> devant ou sur le côté extérieur, <b>Bras</b> arrière.", "Essuie la zone à l'alcool, laisse sécher.", "<b>Fais un pli cutané</b> entre le pouce et l'index, pour ne prendre que de la graisse.", "<b>Aiguille de 4 mm :</b> pique à la verticale jusqu'au bout. C'est le plus agréable.<br><b>Aiguille de 8 à 13 mm :</b> ça marche aussi, pique alors en oblique (environ 45°) dans le pli cutané pour qu'elle reste dans la graisse.", "Appuie lentement, laisse l'aiguille environ 5 à 10 secondes.", "Retire, relâche le pli, ne frotte pas. Aiguille directement dans le collecteur."])}
    ${gBox("Change de zone chaque semaine. La <b>carte des zones d'injection</b> de l'appli te montre quelle zone est libre.", 'var(--teal)', 'map-pin')}
    ${gList(["N'utilise jamais une aiguille deux fois, ne la partage jamais.", "N'injecte pas dans des cicatrices, des bleus ou des zones rougies."], 'circle-alert', 'var(--ora)')}`],
  ['calendar-heart', 'var(--carb)', "Les premières semaines", "Ce qui est normal et ce qui aide", () => `
    ${gList(["<b>Quand vais-je sentir quelque chose ?</b> C'est très variable : certains tout de suite, d'autres seulement après des semaines. Ce qui compte, c'est ton poids sur plusieurs semaines, pas la sensation.", "Des effets secondaires ne veulent pas dire que ça marche. Pas d'effets secondaires ne veut pas dire que ça ne marche pas.", "Les plus fréquents : nausées, diarrhée, constipation, vomissements, moins d'appétit, vertiges, fatigue. En général légers et plus forts après une augmentation.", "<b>Un pouls au repos plus élevé est attendu</b>, le plus fort vers la semaine 20, puis ça diminue."], 'info', 'var(--carb)')}
    <div class="section-title" style="margin-top:12px">Ce qui aide</div>
    ${gList(["Petites portions, manger lentement, s'arrêter dès qu'on est rassasié.", "Manger quelque chose toutes les 3 à 4 heures, même sans faim.", "Boire beaucoup, des électrolytes en cas de diarrhée ou de vomissements.", "En cas de nausées : pauvre en graisses et doux. En cas de brûlures d'estomac : ne pas s'allonger pendant environ 3 heures après le repas.", "En cas de constipation : d'abord boire, puis ajouter progressivement des fibres (flocons d'avoine, kiwi, pruneaux), marcher tous les jours.", "Se lever lentement en cas de vertige."])}
    ${gBox("<b>Manger assez, pas moins.</b> Dans l'étude, le minimum par jour était d'environ 800 kcal, 60 g de protéines, 50 g de glucides, 15 g de lipides et presque 2 litres de liquide. Ce sont des minimums, pas des objectifs.", 'var(--ora)', 'utensils')}`],
  ['trending-up', 'var(--ind)', "Dose : commencer bas", "Augmenter lentement, chacun réagit différemment", () => `
    ${gList(["<b>Commencer bas.</b> Dans les études, on commençait par une petite dose, puis on augmentait par petites étapes environ toutes les 4 semaines. La communauté sur Reddit conseille pareil : commencer bas, augmenter lentement.", "<b>N'augmente que si tu tolères bien la dose.</b> Les effets secondaires sont souvent les plus forts juste après une augmentation.", "<b>Plus n'est pas mieux.</b> Quand l'appétit et le poids évoluent bien, beaucoup restent plus longtemps à la même dose. Perdre du poids trop vite coûte du muscle.", "<b>Chacun réagit différemment.</b> Le poids, l'âge, les maladies préexistantes et les médicaments jouent un rôle. Ce qui marche chez les autres ne te convient pas forcément. C'est ta décision, idéalement avec un suivi médical."], 'info', 'var(--ind)')}
    ${gBox("L'appli ne donne volontairement aucune valeur en mg. Mais elle t'aide à voir ta réaction : historique des doses, courbe du principe actif, rythme de perte de poids et check-in montrent comment tu vas après une augmentation.", 'var(--teal)', 'chart-line')}`],
  ['layers', 'var(--teal)', "Reta, Tirz et Sema", "Différences, changement et combinaison", () => `
    <div class="cmpinfo">${[['sema', "Sémaglutide", "p. ex. Ozempic, Wegovy", "Agit via le GLP-1. Autorisé et sur ordonnance. Demi-vie d'environ 7 jours, une fois par semaine."], ['tirz', "Tirzépatide", "p. ex. Mounjaro", "Agit via le GLP-1 et le GIP. Autorisé et sur ordonnance. Demi-vie d'environ 5 jours, une fois par semaine."], ['reta', 'Retatrutide', "pas encore de nom commercial", "Agit via le GLP-1, le GIP et le glucagon. Pas encore autorisé, seulement en études. Demi-vie d'environ 6 jours, une fois par semaine."]].map(x => `<div class="cmpcard" style="--c:${CMPS[x[0]].c}"><div class="row" style="gap:8px">${vialSVG(.65, 14, x[0])}<div><b>${x[1]}</b><div class="small mute">${x[2]}</div></div></div><p class="small" style="margin:6px 0 0">${x[3]}</p></div>`).join('')}</div>
    <div class="section-title" style="margin-top:12px">Changer</div>
    ${gList(["Le cas le plus fréquent est le changement, p. ex. de Sema ou Tirz vers Reta. En général, le nouveau principe actif remplace l'ancien le jour prévu suivant, au lieu de prendre les deux.", "Le Reta est plus fort. Lors du changement, recommence donc bas et augmente lentement, ne prends pas simplement « la même dose ».", "Dans l'appli, ajoute un flacon avec le nouveau principe actif. La courbe montre alors comment l'ancien s'élimine."], 'repeat', 'var(--teal)')}
    <div class="section-title" style="margin-top:12px">Combiner</div>
    ${gBox("Certaines personnes prennent deux principes actifs en même temps. Il n'existe <b>aucune étude</b>là-dessus. Les trois agissent via le GLP-1, les effets et les effets secondaires s'additionnent : plus de nausées et de vomissements, déshydratation, risque plus élevé pour le pancréas et la vésicule biliaire, perte musculaire plus rapide.", 'var(--ora)', 'triangle-alert')}
    ${gList(["<b>Ne jamais les mélanger dans le même flacon ou la même seringue.</b> On ne sait pas si les principes actifs restent stables ensemble, et tu ne sais plus combien tu injectes de quoi.", "Aspire séparément, injecte à deux endroits différents.", "Les effets s'additionnent. Si un deuxième principe actif s'ajoute, commence bas et n'augmente pas les deux en même temps.", "Parles-en avec un médecin et prends particulièrement au sérieux les signes d'alerte sous « Consulter un médecin tout de suite »."], 'info', 'var(--ora)')}
    ${gBox("Dans l'appli : touche le plus à côté du flacon actif et ajoute le deuxième principe actif. Chacun a sa propre couleur, sa propre courbe et une légende, et en notant tu choisis ce que tu as injecté.", 'var(--teal)', 'plus')}`],
  ['siren', 'var(--pro)', "Consulter un médecin tout de suite", "Ne jamais attendre avec ces signes", () => `
    ${gList(["<b>Fortes douleurs au ventre</b>, surtout si elles irradient dans le dos (pancréatite possible)", "<b>Vomissements</b>qui ne s'arrêtent pas, tu ne peux rien boire, ou tu t'évanouis", "<b>Réaction allergique :</b> gonflement du visage ou de la gorge, difficultés à respirer, urticaire", "<b>Grosseur au cou</b>, difficultés à avaler ou enrouement persistant", "<b>Pouls au repos durablement au-dessus de 100</b>, palpitations, douleur thoracique ou cœur qui s'emballe avec vertiges", "La zone d'injection devient <b>de plus en plus rouge, chaude</b> ou tu as de la fièvre", "Diarrhée plus de 2 jours, urine foncée, forts vertiges (pas assez de liquide)"], 'phone', 'var(--pro)')}`],
  ['wine', 'var(--vio)', "Alcool et médicaments", "Ce à quoi tu dois faire attention", () => `
    ${gList(["<b>L'alcool agit avec un retard.</b> Ne reprends pas à boire parce que tu ne sens encore rien.", "Peu manger plus de l'alcool, c'est risqué (hypoglycémie, acidose). L'alcool déshydrate en plus et sollicite le pancréas.", "<b>Les comprimés</b> peuvent agir plus lentement ou moins fort, parce que l'estomac se vide plus lentement, surtout après le début ou une augmentation.", "<b>Pilule :</b> Avec le tirzépatide, il est recommandé d'utiliser une contraception supplémentaire pendant 4 semaines après le début et après chaque augmentation. Demande à ton médecin.", "Les médicaments contre la tension, le diabète et les diurétiques doivent souvent être ajustés quand on perd du poids. À voir avec ton médecin."], 'info', 'var(--vio)')}`],
  ['dumbbell', 'var(--vio)', "Protéger les muscles", "Pourquoi l'entraînement est obligatoire", () => `
    ${gBox("En perdant du poids rapidement, une grande partie (15 à 30 % dans les études) peut venir des muscles au lieu de la graisse. Le Reta ne protège pas les muscles tout seul.", 'var(--ora)', 'triangle-alert')}
    ${gList(["<b>Musculation 3 à 4 fois par semaine</b>. L'appli te la planifie dans la section Training.", "<b>Assez de protéines</b>, même quand l'appétit manque. L'appli affiche ton objectif de protéines dans Alimentation.", "Mesure régulièrement la masse grasse et les muscles. L'appli te prévient si tu perds trop de muscle."])}
    <button class="btn ghost" style="--c:var(--vio);margin-top:10px" id="gTrain">${ic('dumbbell')}Vers le training</button>`],
  ['pause', 'var(--mute)', "Pauses et arrêt", "Ce que l'on sait", () => `
    ${gList(["Dans les études, l'injection était faite chaque semaine sans pause.", "Avec des produits similaires, une grande partie du poids est revenue après l'arrêt. Pour le rétatrutide, il n'y a pas encore de données là-dessus.", "Environ 4 semaines après la dernière injection, il ne reste presque plus de principe actif dans le corps.", "Après une longue pause, l'estomac est de nouveau plus sensible. Mieux vaut voir la reprise avec un médecin, ne reprends pas simplement comme avant."], 'info', 'var(--mute)')}`]
];
const comboSheet = () => guideSheet(GUIDE.findIndex(g => g[0] === 'layers'));
function guideSheet(open) {
  sheet(`<div style="display:flex;justify-content:center">${logoSVG(56)}</div>
    <h2 class="sh" style="text-align:center;margin-bottom:2px">Guide débutant</h2>
    <p class="small mute" style="text-align:center;margin:0 0 12px">L'essentiel en bref. Touche un thème.</p>
    <button class="gstart" id="gSteps"><span class="stepico" style="--c:var(--teal);width:52px;height:52px">${ic('list-ordered')}</span><div><b>Étape par étape</b><span>De la poudre à l'injection, en 11 étapes simples</span></div>${ic('chevron-right')}</button>
    <button class="gstart" id="gPen" style="--teal:#6166f5"><span class="stepico" style="--c:var(--ind);width:52px;height:52px">${ic('pen-line')}</span><div><b>Remplir un stylo</b><span>Plus simple au quotidien et en voyage, en 7 étapes</span></div>${ic('chevron-right')}</button>
    <div class="guide">${GUIDE.map((g, i) => `<details ${open === i ? 'open' : ''} data-gi="${i}"><summary>${tile(g[0], g[1])}<div><b>${g[2]}</b><span>${g[3]}</span></div>${ic('chevron-down')}</summary><div class="gbody">${g[4]()}</div></details>`).join('')}</div>
    <p class="small mute" style="margin-top:12px">Informations générales, pas un avis médical ni une recommandation de dose. Résumé du Beginner's Guide 2026 de la communauté Reta sur Reddit, qui s'appuie sur les études TRIUMPH-1 et d'autres.</p>
    <button class="btn" data-close>Terminé</button>`);
  const wire = () => {
    const c = $('#gCalc'); if (c) c.onclick = () => { closeSheet(); U.tab = 'inj'; render(); setTimeout(() => { $('#calcOut')?.closest('.card')?.scrollIntoView({behavior: 'smooth'}); }, 50); };
    const t = $('#gTrain'); if (t) t.onclick = () => { closeSheet(); U.tab = 'train'; U.sub = 'kraft'; render(); };
  };
  if (open != null && open >= 0) setTimeout(() => document.querySelector(`.guide [data-gi="${open}"]`)?.scrollIntoView({block: 'start'}), 80);
  document.querySelectorAll('.guide details').forEach(d => d.addEventListener('toggle', () => { if (d.open) { document.querySelectorAll('.guide details').forEach(o => { if (o !== d) o.open = false; }); setTimeout(() => d.scrollIntoView({block: 'start', behavior: 'smooth'}), 30); } wire(); }));
  wire();
  $('#gSteps').onclick = () => stepSheet(0);
  $('#gPen').onclick = () => stepSheet(0, true);
}

/* Schritt für Schritt: vom Pulver bis zur Spritze, eine Karte pro Schritt */
const syrSVG = units => { const u = Math.max(0, Math.min(units || 0, 100)), x = 40 + u * 2.4; return `<svg viewBox="0 0 320 70" style="width:100%;height:auto;display:block" role="img" aria-label="Spritze bis ${Math.round(u)} Einheiten gefüllt">
  <rect x="8" y="30" width="32" height="10" rx="2" fill="#9a9aa6"/><rect x="40" y="20" width="240" height="30" rx="6" fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
  <rect x="41" y="21" width="${x - 41}" height="28" rx="5" fill="#9d5cf0" opacity=".75"/><rect x="${x - 3}" y="18" width="6" height="34" rx="2" fill="#3a3d58"/><rect x="${x}" y="31" width="${300 - x}" height="8" fill="#3a3d58" opacity=".7"/><rect x="298" y="20" width="10" height="30" rx="3" fill="#3a3d58"/>
  ${[0, 20, 40, 60, 80, 100].map(n => `<line x1="${40 + n * 2.4}" x2="${40 + n * 2.4}" y1="50" y2="58" stroke="currentColor" stroke-opacity=".5" stroke-width="1.5"/><text x="${40 + n * 2.4}" y="68" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor" opacity=".7">${n}</text>`).join('')}
  <rect x="0" y="33" width="10" height="4" fill="#bbb"/></svg>`; };
function stepData() {
  const v = activeVial(), dose = D.inj.length ? D.inj[D.inj.length - 1].mg : D.calc.dose;
  const k = v ? conc(v) : (D.calc.vial && D.calc.water ? D.calc.vial / D.calc.water : 0);
  const units = k && dose ? dose / k * 100 : null;
  return [
    ['hand', 'var(--teal)', "Préparer", "Lave-toi bien les mains et pose tout sur une surface propre : flacon de poudre, eau BAC, seringues, tampons d'alcool, collecteur d'aiguilles.", '', 'prep'],
    ['spray-can', 'var(--teal)', "Désinfecter", "Retire les capuchons en plastique. Essuie les deux bouchons en caoutchouc avec un tampon d'alcool et laisse sécher un peu.", gBox("Ne touche plus le bouchon avec les doigts ensuite.", 'var(--teal)', 'hand'), 'swab'],
    ['droplets', 'var(--fat)', "Aspirer l'eau BAC", "Prends une nouvelle seringue, pique le bouchon de l'eau BAC et aspire la quantité voulue.", gBox("La quantité ne change rien au principe actif. Plus d'eau signifie seulement plus d'unités par dose. Prends simplement la quantité que tu indiques dans l'appli.", 'var(--fat)', 'info'), 'drawBac'],
    ['flask-conical', 'var(--vio)', "Ajouter à la poudre", "Pique le flacon de poudre et laisse l'eau <b>couler lentement le long de la paroi en verre</b> , ne la projette pas directement sur la poudre.", '', 'mix'],
    ['rotate-cw', 'var(--vio)', "Faire tourner doucement", "Roule délicatement le flacon entre tes doigts ou fais-le tourner légèrement jusqu'à ce que tout soit dissous. <b>Ne pas secouer fort</b>, ça peut abîmer le principe actif.", gBox("Ne continue que lorsque le liquide est limpide. S'il reste trouble ou contient des flocons : ne l'utilise pas.", 'var(--ora)', 'eye'), 'swirl'],
    ['notebook-pen', 'var(--ind)', "Le noter dans l'appli", "Sous Injection, touche « Nouveau » et indique le principe actif, la quantité d'eau et la date limite. À partir de maintenant, l'appli calcule toutes les unités pour toi. Écris la date sur le flacon, et au frigo.", `<button class="btn ghost" style="--c:var(--ind)" id="stVial">${ic('flask-conical')}Ajouter un flacon</button>`, 'app'],
    ['syringe', 'var(--ind)', "Aspirer la dose", "Essuie à nouveau le bouchon, prends une <b>nouvelle seringue</b> . Aspire un peu d'air, pousse-le dans le flacon, puis retourne le flacon et aspire jusqu'au bon trait. Tapote pour faire monter les bulles d'air et chasse-les.", `${units != null ? gBox(`Avec ton flacon et ta dernière dose (${fmt(dose, 2)} mg), ça fait <b>${fmt(units, 1)} unités</b>.`, 'var(--ind)', 'calculator') : gBox("Le calculateur Reta de l'appli te montre combien d'unités ça fait.", 'var(--ind)', 'calculator')}`, 'dose', units],
    ['map-pin', 'var(--teal)', "Choisir une zone", "Ventre (garde au moins 5 cm libres autour du nombril), cuisse devant ou sur le côté, arrière du bras. Une zone différente à chaque fois, l'appli te montre laquelle est libre. Essuie la zone à l'alcool et laisse sécher.", '', 'sites'],
    ['pointer', 'var(--teal)', "Pli cutané et piqûre", "Avec le pouce et l'index, prends un <b>Fais un pli cutané</b> , ainsi tu n'as que de la graisse entre les doigts.", `${gList(["<b>Aiguille de 4 mm :</b> pique à la verticale jusqu'au bout.", "<b>Aiguille plus longue (8 à 13 mm) :</b> en oblique, environ <b>45°</b>, dans le pli cutané. Ainsi elle reste dans la graisse et ne touche pas le muscle."])}`, 'pinch'],
    ['timer', 'var(--ora)', "Injecter", "Enfonce le piston <b>lentement</b> jusqu'au bout. Laisse l'aiguille encore environ 5 à 10 secondes pour que rien ne ressorte. Puis retire-la bien droit et relâche le pli. Ne frotte pas.", '', 'inject'],
    ['party-popper', 'var(--teal)', "Terminé", "Aiguille directement dans le collecteur, flacon de retour au frigo. Pour finir, note l'injection dans l'appli : elle déduit la quantité du flacon et te rappelle la prochaine.", `<button class="btn" style="--c:var(--teal)" id="stInj">${ic('plus')}Noter une injection</button>`, 'done']
  ];
}
function stepSheet(i = 0, pen = false) {
  const st = pen ? penStepData() : stepData(), s = st[i], n = st.length;
  sheet(`<div class="row between" style="margin-bottom:6px"><button class="round" id="stBack" aria-label="Retour">${ic('arrow-left')}</button><span class="small mute" style="font-weight:900">Étape ${i + 1} sur ${n}</span><button class="round" data-close aria-label="Fermer">${ic('x')}</button></div>
    <div class="bar" style="--c:var(--teal);margin-bottom:16px"><i style="width:${(i + 1) / n * 100}%"></i></div>
    ${s[5] ? SCENES[s[5]](s[6]) : ''}
    <div class="row" style="gap:12px;align-items:center;margin:12px 0 6px"><span class="stepico" style="--c:${s[1]};width:46px;height:46px;border-radius:15px">${ic(s[0])}</span><h2 class="sh" style="margin:0">${s[2]}</h2></div>
    <p style="font-size:17px;line-height:1.45;margin:0 0 12px">${s[3]}</p>${s[4]}
    <div class="row" style="gap:10px;margin-top:16px">${i > 0 ? `<button class="btn ghost" style="--c:var(--ind)" id="stPrev">${ic('chevron-left')}Retour</button>` : ''}${i < n - 1 ? `<button class="btn" style="--c:var(--teal)" id="stNext">Suivant${ic('chevron-right')}</button>` : `<button class="btn" style="--c:var(--ind)" data-close>${ic('check')}C'est fait</button>`}</div>`, {lock: true});
  $('#stBack').onclick = () => i > 0 ? stepSheet(i - 1, pen) : guideSheet();
  const p = $('#stPrev'), nx = $('#stNext'), v = $('#stVial'), inj = $('#stInj');
  if (p) p.onclick = () => stepSheet(i - 1, pen);
  if (nx) nx.onclick = () => { stepSheet(i + 1, pen); $('#sbg .sheet')?.scrollTo(0, 0); };
  if (v) v.onclick = newVialSheet;
  if (inj) inj.onclick = () => { closeSheet(); U.tab = 'inj'; render(); injSheet(null); };
}

/* ---------- Kleine animierte Szenen für den Guide ---------- */
let scn = 0;
const sid = () => 'sc' + (++scn);
const GLASS = 'M14 14 V20 Q2 20 2 28 V70 Q2 76 9 76 H31 Q38 76 38 70 V28 Q38 20 26 20 V14 Z';
const bubble = (cx, y0, y1, r, dur, delay) => `<circle cx="${cx}" cy="${y0}" r="${r}" fill="#fff" opacity="0"><animate attributeName="cy" values="${y0};${y1}" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.85;.7;0" keyTimes="0;.2;.8;1" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/></circle>`;
/* Vial 40 × 76 in eigenen Koordinaten */
function miniVial({level = .6, col = '#9d5cf0', bubbles = true, cloudy = false, specks = false, powder = false, rise = null, label = '', inverted = false} = {}) {
  const id = sid(), top = 76 - 48 * level;
  if (inverted) return `<defs><clipPath id="${id}"><path d="${GLASS}"/></clipPath></defs><rect x="6" y="0" width="28" height="8" rx="3" fill="#6166f5"/><rect x="8" y="8" width="24" height="6" fill="#c9c9d4"/><path d="${GLASS}" fill="currentColor" fill-opacity=".06"/><g clip-path="url(#${id})"><rect x="0" y="12" width="40" height="${10 + 48 * level}" fill="${col}" opacity=".85"/></g><rect x="31" y="30" width="3" height="34" rx="1.5" fill="#fff" opacity=".5"/><path d="${GLASS}" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="1.6"/>`;
  const liquid = rise ? `<rect x="0" y="${76 - 48 * rise[0]}" width="40" height="${48 * rise[0]}" fill="${col}" opacity=".85"><animate attributeName="y" values="${76 - 48 * rise[0]};${76 - 48 * rise[1]};${76 - 48 * rise[1]}" keyTimes="0;.7;1" dur="${rise[2]}s" repeatCount="indefinite"/><animate attributeName="height" values="${48 * rise[0]};${48 * rise[1]};${48 * rise[1]}" keyTimes="0;.7;1" dur="${rise[2]}s" repeatCount="indefinite"/></rect>`
    : level > 0 ? `<rect x="0" y="${top}" width="40" height="${76 - top}" fill="${col}" opacity=".85"/><path d="M0 ${top} Q10 ${top - 2.5} 20 ${top} T40 ${top} V${top + 3} H0Z" fill="#fff" opacity=".35"><animateTransform attributeName="transform" type="translate" values="-6 0;6 0;-6 0" dur="2.6s" repeatCount="indefinite"/></path>` : '';
  return `<defs><clipPath id="${id}"><path d="${GLASS}"/></clipPath></defs>
    <rect x="6" y="0" width="28" height="8" rx="3" fill="#6166f5"/><rect x="8" y="8" width="24" height="6" fill="#c9c9d4"/>
    <path d="${GLASS}" fill="currentColor" fill-opacity=".06"/>
    <g clip-path="url(#${id})">
      ${powder ? `<path d="M4 76 Q8 64 20 63 Q32 64 36 76 Z" fill="#f4f1ea" stroke="#ddd6c8" stroke-width="1">${powder === 'fade' ? `<animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.3;.75;1" dur="4s" repeatCount="indefinite"/>` : ''}</path>` : ''}
      ${liquid}
      ${cloudy ? `<rect x="0" y="${top}" width="40" height="${76 - top}" fill="#d9d4c7" opacity=".75"/>` : ''}
      ${specks ? [[12, 50], [26, 58], [18, 66], [30, 46], [9, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#555"/>`).join('') : ''}
      ${bubbles && level > .08 ? bubble(13, 72, top + 3, 1.6, 2.2, 0) + bubble(22, 73, top + 3, 2.1, 2.8, .7) + bubble(29, 72, top + 3, 1.4, 2.4, 1.4) : ''}
    </g>
    <rect x="6" y="30" width="3" height="34" rx="1.5" fill="#fff" opacity=".5"/>
    <path d="${GLASS}" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="1.6"/>
    ${label ? `<rect x="5" y="40" width="30" height="16" rx="3" fill="#fff" opacity=".9"/><text x="20" y="51" text-anchor="middle" font-size="8" font-weight="900" fill="#3a3d58">${label}</text>` : ''}`;
}
const bacBottle = () => miniVial({level: .8, col: '#bfe3ff', bubbles: false, label: 'BAC'});
/* Spritze waagerecht, Nadel links: Länge 120 */
function miniSyringe({fill = .3, anim = null, needle = 26, col = '#9d5cf0'} = {}) {
  const w = 86, f = 86 * fill;
  const liq = anim ? `<rect x="${needle + 4}" y="2" height="16" fill="${col}" opacity=".85" width="${86 * anim[0]}"><animate attributeName="width" values="${86 * anim[0]};${86 * anim[1]};${86 * anim[1]}" keyTimes="0;.6;1" dur="${anim[2]}s" repeatCount="indefinite"/></rect>` : `<rect x="${needle + 4}" y="2" width="${f}" height="16" fill="${col}" opacity=".85"/>`;
  const plX = anim ? `<animateTransform attributeName="transform" type="translate" values="${86 * anim[0]} 0;${86 * anim[1]} 0;${86 * anim[1]} 0" keyTimes="0;.6;1" dur="${anim[2]}s" repeatCount="indefinite"/>` : '';
  return `<rect x="0" y="9" width="${needle}" height="2" fill="#8a8a96"/><rect x="${needle}" y="5" width="5" height="10" rx="1" fill="#c9c9d4"/>
    <rect x="${needle + 4}" y="1" width="${w}" height="18" rx="3" fill="currentColor" fill-opacity=".05" stroke="currentColor" stroke-opacity=".35" stroke-width="1.5"/>${liq}
    ${[0, .25, .5, .75, 1].map(m => `<line x1="${needle + 4 + w * m}" x2="${needle + 4 + w * m}" y1="15" y2="19" stroke="currentColor" stroke-opacity=".45" stroke-width="1"/>`).join('')}
    <g transform="translate(${anim ? 0 : f} 0)">${plX}<rect x="${needle + 2}" y="2" width="5" height="16" rx="1" fill="#3a3d58"/><rect x="${needle + 7}" y="8" width="${w + 8}" height="4" fill="#3a3d58" opacity=".75"/><rect x="${needle + w + 14}" y="1" width="5" height="18" rx="2" fill="#3a3d58"/></g>`;
}
const scene = (inner, h = 150) => `<div class="scene"><svg viewBox="0 0 280 ${h}" style="width:100%;height:auto;display:block;color:var(--ink)" role="img" aria-hidden="true">${inner}</svg></div>`;
const swab = () => `<rect x="-14" y="-5" width="28" height="10" rx="4" fill="#fff" stroke="#bfe3ff" stroke-width="2"/><rect x="-6" y="-3" width="12" height="6" rx="2" fill="#6ec6ff" opacity=".6"/>`;
const sparkle = (x, y, d) => `<path d="M${x} ${y - 6}L${x + 1.5} ${y - 1.5}L${x + 6} ${y}L${x + 1.5} ${y + 1.5}L${x} ${y + 6}L${x - 1.5} ${y + 1.5}L${x - 6} ${y}L${x - 1.5} ${y - 1.5}Z" fill="#f6ad1f" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.6s" begin="${d}s" repeatCount="indefinite"/></path>`;

const SCENES = {
  prep: () => scene(`
    <g transform="translate(26 40)"><g class="pop" style="animation-delay:0s">${miniVial({level: 0, powder: true, bubbles: false})}</g></g>
    <g transform="translate(78 40)"><g class="pop" style="animation-delay:.25s">${bacBottle()}</g></g>
    <g transform="translate(132 52) scale(.95)"><g class="pop" style="animation-delay:.5s">${miniSyringe({fill: 0})}</g></g>
    <g transform="translate(150 104)"><g class="pop" style="animation-delay:.75s">${swab()}</g></g><g transform="translate(188 104)"><g class="pop" style="animation-delay:.85s">${swab()}</g></g>
    <g transform="translate(222 82)"><g class="pop" style="animation-delay:1s"><rect x="0" y="6" width="40" height="34" rx="5" fill="#f6ad1f"/><rect x="-2" y="0" width="44" height="9" rx="3" fill="#e2a400"/><path d="M13 30 l7 -8 l7 8 m-7 -8 v14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g></g>
    <text x="140" y="22" text-anchor="middle" font-size="12" font-weight="900" fill="currentColor" opacity=".6">Tout préparer</text>`),
  swab: () => scene(`
    <g transform="translate(112 18) scale(1.4)">${miniVial({level: 0, powder: true, bubbles: false})}</g>
    <g><animateTransform attributeName="transform" type="translate" values="124 22;156 22;124 22" dur="1.1s" repeatCount="indefinite"/>${swab()}</g>
    ${sparkle(110, 28, 0)}${sparkle(178, 30, .6)}${sparkle(146, 18, 1.1)}
    <text x="140" y="146" text-anchor="middle" font-size="11" font-weight="900" fill="currentColor" opacity=".6">Essuyer le bouchon, laisser sécher</text>`),
  drawBac: () => scene(`
    <g transform="translate(120 6) rotate(180 20 38)">${miniVial({level: .7, col: '#9fd3ff', inverted: true})}</g>
    <g transform="translate(150 76) rotate(90)">${miniSyringe({anim: [0, .55, 3.2], needle: 22, col: '#9fd3ff'})}</g>
    <text x="40" y="70" font-size="11" font-weight="900" fill="currentColor" opacity=".6">Bouteille</text><text x="40" y="84" font-size="11" font-weight="900" fill="currentColor" opacity=".6">retourne-le,</text><text x="40" y="98" font-size="11" font-weight="900" fill="currentColor" opacity=".6">aspirer</text>`, 210),
  mix: () => scene(`
    <g transform="translate(112 50) scale(1.45)">${miniVial({powder: 'fade', bubbles: false, rise: [0, .55, 4], col: '#9d5cf0'})}</g>
    <g transform="translate(136 56) rotate(-50)"><g transform="translate(0 -10)">${miniSyringe({anim: [.5, 0, 4], needle: 26, col: '#9fd3ff'})}</g></g>
    <path d="M128 84 Q118 110 122 156" stroke="#bfe3ff" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="6 8"><animate attributeName="stroke-dashoffset" values="28;0" dur=".7s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.55;.65;1" dur="4s" repeatCount="indefinite"/></path>
    <text x="210" y="96" font-size="11" font-weight="900" fill="currentColor" opacity=".6">sur la</text><text x="210" y="110" font-size="11" font-weight="900" fill="currentColor" opacity=".6">Paroi en verre</text>`, 170),
  swirl: () => scene(`
    <g transform="translate(140 108)"><g class="rock"><g transform="translate(-30 -100) scale(1.5)">${miniVial({level: .55})}</g></g></g>
    <path d="M70 120 A70 26 0 0 0 210 120" fill="none" stroke="var(--vio)" stroke-width="3" stroke-dasharray="4 6" opacity=".5"/>
    <text x="40" y="40" font-size="11" font-weight="900" fill="var(--teal)">doucement</text><text x="40" y="54" font-size="11" font-weight="900" fill="var(--teal)">schwenken</text>
    <text x="205" y="40" font-size="11" font-weight="900" fill="var(--pro)">ne pas</text><text x="205" y="54" font-size="11" font-weight="900" fill="var(--pro)">secouer</text>`, 160),
  app: () => scene(`
    <rect x="100" y="12" width="80" height="128" rx="14" fill="var(--card)" stroke="currentColor" stroke-opacity=".3" stroke-width="2"/>
    <g transform="translate(120 34)">${miniVial({level: .55})}</g>
    <rect x="114" y="118" width="52" height="10" rx="5" fill="var(--teal)" opacity=".9"/>
    <g class="pop" style="animation-delay:.6s"><circle cx="176" cy="26" r="15" fill="var(--teal)"/><path d="M169 26 l5 5 l9 -10" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g transform="translate(36 50)"><rect width="44" height="40" rx="6" fill="var(--soft)" stroke="currentColor" stroke-opacity=".3"/><rect width="44" height="11" rx="5" fill="var(--pro)"/><text x="22" y="32" text-anchor="middle" font-size="13" font-weight="900" fill="currentColor">16</text></g>`),
  dose: units => scene(`
    <g transform="translate(120 6) rotate(180 20 38)">${miniVial({level: .55, inverted: true})}</g>
    <g transform="translate(150 76) rotate(90)">${miniSyringe({anim: [0, Math.min(Math.max((units || 20) / 100, .08), 1), 3.6], needle: 22})}</g>
    <g class="pop" style="animation-delay:2.2s"><rect x="186" y="130" width="64" height="26" rx="13" fill="var(--ind)"/><text x="218" y="147" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">${fmt(units || 20, 0)} E</text></g>
    <text x="30" y="150" font-size="11" font-weight="900" fill="currentColor" opacity=".6">Bulles d'air</text><text x="30" y="164" font-size="11" font-weight="900" fill="currentColor" opacity=".6">tapoter</text>`, 210),
  sites: () => scene(`
    <g transform="translate(140 8)" fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-opacity=".3" stroke-width="2">
      <circle cx="0" cy="14" r="12"/><path d="M-22 30 Q0 24 22 30 L26 82 Q0 90 -26 82 Z"/><path d="M-22 32 L-36 76 L-30 78 L-18 44"/><path d="M22 32 L36 76 L30 78 L18 44"/><path d="M-24 82 L-20 134 L-6 134 L-2 88"/><path d="M24 82 L20 134 L6 134 L2 88"/></g>
    ${[[128, 66], [152, 66], [127, 106], [153, 106], [107, 58], [173, 58]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="6" fill="var(--teal)"><animate attributeName="r" values="4;8;4" dur="1.8s" begin="${i * .3}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;.4;1" dur="1.8s" begin="${i * .3}s" repeatCount="indefinite"/></circle>`).join('')}
    <circle cx="140" cy="68" r="3" fill="var(--pro)"/><circle cx="140" cy="68" r="9" fill="none" stroke="var(--pro)" stroke-width="1.5" stroke-dasharray="3 3"/>
    <text x="20" y="66" font-size="11" font-weight="900" fill="var(--teal)">Abdos</text><text x="20" y="106" font-size="11" font-weight="900" fill="var(--teal)">Cuisse</text><text x="196" y="56" font-size="11" font-weight="900" fill="var(--teal)">Bras</text><text x="196" y="70" font-size="10" font-weight="800" fill="currentColor" opacity=".55">hinten</text>`),
  pinch: () => scene(`
    <rect x="0" y="62" width="280" height="9" fill="#f2b8a0"/><rect x="0" y="71" width="280" height="44" fill="#f9dc8c"/><rect x="0" y="115" width="280" height="35" fill="#e58a8a"/>
    <path d="M100 62 Q140 22 180 62 Z" fill="#f9dc8c"/><path d="M100 62 Q140 22 180 62" fill="none" stroke="#f2b8a0" stroke-width="9"/>
    <g><animateTransform attributeName="transform" type="translate" values="-14 0;0 0;0 0" keyTimes="0;.35;1" dur="4s" repeatCount="indefinite"/><rect x="62" y="30" width="40" height="22" rx="11" fill="#e8b49a" stroke="#c98d73" stroke-width="2"/></g>
    <g><animateTransform attributeName="transform" type="translate" values="14 0;0 0;0 0" keyTimes="0;.35;1" dur="4s" repeatCount="indefinite"/><rect x="178" y="30" width="40" height="22" rx="11" fill="#e8b49a" stroke="#c98d73" stroke-width="2"/></g>
    <g transform="translate(140 52) rotate(-135)"><g><animateTransform attributeName="transform" type="translate" values="-70 0;-70 0;-6 0;-6 0" keyTimes="0;.4;.65;1" dur="4s" repeatCount="indefinite"/><g transform="translate(0 -10)">${miniSyringe({fill: .25, needle: 30})}</g></g></g>
    <text x="8" y="92" font-size="11" font-weight="900" fill="#8a6a10">Lipides</text><text x="8" y="136" font-size="11" font-weight="900" fill="#fff">Muscle</text>
    <text x="196" y="22" font-size="11" font-weight="900" fill="currentColor" opacity=".65">environ 45°</text>`),
  inject: () => scene(`
    <rect x="0" y="40" width="280" height="9" fill="#f2b8a0"/><rect x="0" y="49" width="280" height="62" fill="#f9dc8c"/><rect x="0" y="111" width="280" height="39" fill="#e58a8a"/>
    <circle cx="146" cy="78" r="2" fill="#9d5cf0" opacity=".8"><animate attributeName="r" values="2;13;13;2" keyTimes="0;.55;.9;1" dur="5s" repeatCount="indefinite"/></circle>
    <g transform="translate(146 78) rotate(-135)"><g transform="translate(-4 -10)">${miniSyringe({anim: [.5, 0, 5], needle: 30})}</g></g>
    <g transform="translate(236 30)"><circle r="20" fill="var(--card)" stroke="var(--line)" stroke-width="4"/><circle r="20" fill="none" stroke="var(--ora)" stroke-width="4" stroke-dasharray="125.7" transform="rotate(-90)"><animate attributeName="stroke-dashoffset" values="125.7;0" dur="5s" repeatCount="indefinite"/></circle><text y="5" text-anchor="middle" font-size="12" font-weight="900" fill="currentColor">10 s</text></g>
    <text x="10" y="26" font-size="11" font-weight="900" fill="currentColor" opacity=".65">appuyer lentement, attendre un peu</text>`),
  done: () => scene(`
    <g transform="translate(60 74)"><rect x="0" y="10" width="54" height="56" rx="6" fill="#f6ad1f"/><rect x="-3" y="2" width="60" height="11" rx="3" fill="#e2a400"/><path d="M18 40 l9 -10 l9 10 m-9 -10 v20" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>
    <g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 52;0 52" keyTimes="0;.25;.6;1" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;1;0;0" keyTimes="0;.25;.55;.62;1" dur="3s" repeatCount="indefinite"/><g transform="translate(93 82) rotate(-90) scale(.6)">${miniSyringe({fill: 0, needle: 22})}</g></g>
    <g transform="translate(160 24)"><rect width="78" height="116" rx="8" fill="var(--card)" stroke="currentColor" stroke-opacity=".3" stroke-width="2"/><line x1="0" x2="78" y1="40" y2="40" stroke="currentColor" stroke-opacity=".25" stroke-width="2"/><rect x="66" y="12" width="4" height="18" rx="2" fill="currentColor" opacity=".3"/><rect x="66" y="50" width="4" height="26" rx="2" fill="currentColor" opacity=".3"/>
      <g transform="translate(24 54) scale(.7)">${miniVial({level: .45})}</g><text x="39" y="30" text-anchor="middle" font-size="10" font-weight="900" fill="var(--fat)">2 à 8 °C</text></g>
    <g class="pop" style="animation-delay:.8s"><circle cx="246" cy="26" r="16" fill="var(--teal)"/><path d="M238 26 l6 6 l10 -11" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`),
  clear: () => scene(`
    ${[["Limpide", 'var(--teal)', {level: .6, col: '#cfd8ff', bubbles: false}], ["Quelques bulles", 'var(--carb)', {level: .6, col: '#cfd8ff'}], ["Trouble, flocons", 'var(--pro)', {level: .6, col: '#cfd8ff', bubbles: false, cloudy: true, specks: true}]].map(([l, c, o], i) => `<g transform="translate(${34 + i * 82} 18)">${miniVial(o)}</g><text x="${54 + i * 82}" y="118" text-anchor="middle" font-size="11" font-weight="900" fill="${c}">${l}</text><g transform="translate(${54 + i * 82} 136)"><circle r="9" fill="${c}"/>${i === 2 ? '<path d="M-4 -4 l8 8 m0 -8 l-8 8" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>' : '<path d="M-4 0 l3 3 l5 -6" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>'}</g>`).join('')}`, 150),
  fridge: () => scene(`
    <g transform="translate(46 14)"><rect width="84" height="124" rx="10" fill="var(--card)" stroke="currentColor" stroke-opacity=".3" stroke-width="2"/><line x1="0" x2="84" y1="42" y2="42" stroke="currentColor" stroke-opacity=".25" stroke-width="2"/><g transform="translate(24 56) scale(.8)">${miniVial({level: .5})}</g><text x="42" y="28" text-anchor="middle" font-size="11" font-weight="900" fill="var(--fat)">2 à 8 °C</text></g>
    <g transform="translate(186 40)"><g stroke="var(--fat)" stroke-width="3" stroke-linecap="round"><line x1="0" y1="-24" x2="0" y2="24"/><line x1="-21" y1="-12" x2="21" y2="12"/><line x1="-21" y1="12" x2="21" y2="-12"/></g><circle r="30" fill="none" stroke="var(--pro)" stroke-width="4"/><line x1="-21" y1="21" x2="21" y2="-21" stroke="var(--pro)" stroke-width="4"/></g>
    <text x="186" y="94" text-anchor="middle" font-size="11" font-weight="900" fill="var(--pro)">une fois reconstitué, ne pas</text><text x="186" y="108" text-anchor="middle" font-size="11" font-weight="900" fill="var(--pro)">congeler</text>`),
  units: () => scene(`
    <g transform="translate(70 40) scale(1.4)">${miniSyringe({anim: [0, .2, 3], needle: 20})}</g>
    <g class="pop" style="animation-delay:1.6s"><rect x="78" y="88" width="124" height="28" rx="14" fill="var(--vio)"/><text x="140" y="107" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">20 U = 0,2 ml</text></g>
    <text x="140" y="138" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor" opacity=".6">à 5 mg/ml, ça fait 1 mg</text>`)
};

/* ---------- Erster Start: neu oder erfahren, kurze Tour ---------- */
function afterWelcome() {
  if (HC.supported() && HC.status().available) confirmSheet(`Avec ${HCN}  ? Les mesures de ta balance arrivent alors ici automatiquement, et le poids, les repas et l'entraînement vont dans ${HCN}.`, "Connecter", () => AndroidApp.healthRequest(), 'var(--teal)');
}
function welcomeChoice() {
  sheet(`<div style="display:flex;justify-content:center;margin-top:4px">${logoSVG(72)}</div>
    <h2 class="sh" style="text-align:center;margin:10px 0 4px">Tu t'y connais à quel point ?</h2>
    <p class="small mute" style="text-align:center;margin:0 0 14px">Pour que l'appli s'adapte à toi. Tu retrouveras le guide à tout moment en haut de l'écran d'accueil.</p>
    <button class="choice" id="wcNew" style="--c:var(--teal)"><span class="stepico" style="--c:var(--teal);width:52px;height:52px">${ic('sprout')}</span><div><b>Je débute</b><span>Je n'y connais encore rien. Montre-moi l'appli et explique-moi tout étape par étape.</span></div></button>
    <button class="choice" id="wcPro" style="--c:var(--ind)"><span class="stepico" style="--c:var(--ind);width:52px;height:52px">${ic('rocket')}</span><div><b>Je sais ce que je fais</b><span>On y va directement. Une courte visite de l'appli est possible si tu veux.</span></div></button>`, {lock: true});
  $('#wcNew').onclick = () => { D.settings.level = 'new'; save(); tourSheet(0, () => { guideSheet(); }); };
  $('#wcPro').onclick = () => { D.settings.level = 'pro'; save(); sheet(`<h2 class="sh" style="text-align:center">Courte visite ?</h2><p class="mute" style="text-align:center">En 6 cartes, tu vois où se trouve quoi.</p><button class="btn" style="--c:var(--ind)" id="wcTour">${ic('play')}Voir la visite</button><button class="btn ghost" style="margin-top:10px" id="wcSkip">Non merci, c'est parti</button>`, {lock: true}); $('#wcTour').onclick = () => tourSheet(0, afterWelcome); $('#wcSkip').onclick = () => { closeSheet(); afterWelcome(); }; };
}
const TOUR = [
  ['home', 'var(--ind)', "Aperçu", "Tes objectifs du jour, la prochaine injection, les repas, le poids et l'entraînement d'un coup d'œil. En haut, tu trouves le guide débutant et le calendrier.", () => `<div style="display:flex;justify-content:center;gap:14px;align-items:center">${logoSVG(70)}<span class="streak" style="font-size:22px">${ic('flame')}7</span></div>`],
  ['syringe', 'var(--ind)', "Injection", "Note une injection, choisis la zone, et l'appli te montre quand la prochaine est prévue. En plus : flacon ou stylo avec la quantité restante et le calculateur Reta pour les unités.", () => `<div style="display:flex;justify-content:center;gap:24px;color:var(--ink)">${vialSVG(.7, 40)}${penSVG(.55, 40)}</div>`],
  ['utensils', 'var(--ora)', "Alimentation", "Les repas par photo, code-barres, chat ou en collant simplement la réponse d'une IA. Tu vois tout de suite les calories et les protéines, les calories du sport s'ajoutent à l'objectif.", () => `<div class="tourtiles">${[['camera', 'var(--ora)', "Photo"], ['scan-barcode', 'var(--ind)', "Scan"], ['message-circle', 'var(--vio)', "Chat"], ['clipboard-paste', 'var(--pro)', "Réponse IA"]].map(x => `<span style="--c:${x[1]}">${ic(x[0])}<b>${x[2]}</b></span>`).join('')}</div>`],
  ['dumbbell', 'var(--vio)', "Training", "Choisis les groupes musculaires et le temps, l'appli te construit une séance avec exercices, séries, répétitions et charges de départ. En plus : course avec GPS et autres sports.", () => `<div style="display:flex;justify-content:center">${muscleFig(['ruecken', 'bizeps'], 110)}</div>`],
  ['scale', 'var(--teal)', "Corps", "Poids, masse grasse, muscles, tours et photos de progression. L'appli te prévient si tu perds du poids trop vite ou si tu perds du muscle.", () => `<div style="color:var(--ink);max-width:260px;margin:0 auto">${lineChart([[0, 92], [1, 91.2], [2, 90.1], [3, 89.6], [4, 88.4], [5, 87.9]], '#16a896', {h: 90, dots: true})}</div>`],
  ['heart-handshake', 'var(--pro)', "Check-in et flamme", "Une fois par jour, l'appli te demande brièvement comment tu vas. Chaque jour avec une entrée fait grandir ta flamme. Dans le calendrier, tu retrouves tout plus tard.", () => `<div class="bigflame up" style="width:90px;height:90px">${ic('flame')}</div>`]
];
function tourSheet(i, done) {
  const t = TOUR[i], n = TOUR.length;
  sheet(`<div class="row between" style="margin-bottom:6px"><span class="small mute" style="font-weight:900">Visite ${i + 1} sur ${n}</span><button class="chip preset" style="--c:var(--mute)" id="tSkip">Passer</button></div>
    <div class="tourdots">${TOUR.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
    <div class="scene" style="padding:18px 10px;min-height:130px;display:grid;place-items:center">${t[4]()}</div>
    <div class="row" style="gap:12px;align-items:center;margin:14px 0 6px"><span class="stepico" style="--c:${t[1]};width:46px;height:46px;border-radius:15px">${ic(t[0])}</span><h2 class="sh" style="margin:0">${t[2]}</h2></div>
    <p style="font-size:17px;line-height:1.45;margin:0">${t[3]}</p>
    <div class="row" style="gap:10px;margin-top:18px">${i > 0 ? `<button class="btn ghost" style="--c:var(--ind)" id="tPrev">${ic('chevron-left')}Retour</button>` : ''}<button class="btn" style="--c:var(--teal)" id="tNext">${i < n - 1 ? `Suivant${ic('chevron-right')}` : `${ic('check')}C'est parti`}</button></div>`, {lock: true});
  const end = () => { closeSheet(); if (done) done(); };
  $('#tSkip').onclick = end;
  const p = $('#tPrev'); if (p) p.onclick = () => tourSheet(i - 1, done);
  $('#tNext').onclick = () => i < n - 1 ? tourSheet(i + 1, done) : end();
}

/* ---------- Pen abfüllen ---------- */
/* Pen senkrecht, Nadel oben: lokale Größe 26 × 150 */
function penShape({level = .7, col = '#9d5cf0', dial = null, cart = true, needle = false} = {}) {
  const id = sid(), top = 12, bottom = 68, ly = bottom - (bottom - top) * level;
  return `<defs><clipPath id="${id}"><rect x="5" y="${top}" width="16" height="${bottom - top}" rx="3"/></clipPath></defs>
    ${needle ? `<rect x="12" y="-14" width="2" height="16" fill="#8a8a96"/><rect x="8" y="0" width="10" height="7" rx="2" fill="#c9c9d4"/>` : `<rect x="9" y="2" width="8" height="6" rx="2" fill="#c9c9d4"/>`}
    <rect x="3" y="8" width="20" height="64" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".35" stroke-width="1.5"/>
    ${cart ? `<g clip-path="url(#${id})"><rect x="5" y="${ly}" width="16" height="${bottom - ly}" fill="${col}" opacity=".85"/>${level > .1 ? bubble(10, bottom - 2, ly + 3, 1.3, 2.2, 0) + bubble(16, bottom - 2, ly + 3, 1, 2.7, .9) : ''}<rect x="5" y="${bottom - 5}" width="16" height="5" fill="#3a3d58"/></g>` : ''}
    <rect x="0" y="70" width="26" height="62" rx="6" fill="#6166f5"/><rect x="5" y="84" width="16" height="13" rx="3" fill="#fff" opacity=".93"/>
    ${dial != null ? `<text x="13" y="94" text-anchor="middle" font-size="8.5" font-weight="900" fill="#3a3d58">${dial}</text>` : ''}
    <rect x="2" y="130" width="22" height="18" rx="4" fill="#c9c9d4"/>${[6, 10, 14, 18].map(x => `<rect x="${x}" y="133" width="1.6" height="12" rx=".8" fill="#000" opacity=".2"/>`).join('')}`;
}
const cartridge = (level, rise) => { const id = sid(); return `<defs><clipPath id="${id}"><rect x="0" y="8" width="20" height="62" rx="4"/></clipPath></defs><rect x="4" y="0" width="12" height="9" rx="2" fill="#c9c9d4"/><rect x="0" y="8" width="20" height="62" rx="4" fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".4" stroke-width="1.5"/>
  <g clip-path="url(#${id})">${rise ? `<rect x="0" width="20" fill="#9d5cf0" opacity=".85" y="${64 - 54 * rise[0]}" height="${54 * rise[0]}"><animate attributeName="y" values="${64 - 54 * rise[0]};${64 - 54 * rise[1]};${64 - 54 * rise[1]}" keyTimes="0;.65;1" dur="${rise[2]}s" repeatCount="indefinite"/><animate attributeName="height" values="${54 * rise[0]};${54 * rise[1]};${54 * rise[1]}" keyTimes="0;.65;1" dur="${rise[2]}s" repeatCount="indefinite"/></rect>` : `<rect x="0" y="${64 - 54 * level}" width="20" height="${54 * level}" fill="#9d5cf0" opacity=".85"/>`}<rect x="0" y="64" width="20" height="6" fill="#3a3d58"/></g>`; };
Object.assign(SCENES, {
  penWhy: () => scene(`
    <g transform="translate(70 8)">${penShape({level: .75, dial: 0})}</g>
    <g transform="translate(150 46)"><rect x="0" y="12" width="90" height="64" rx="10" fill="#f6ad1f"/><rect x="30" y="0" width="30" height="16" rx="5" fill="none" stroke="#e2a400" stroke-width="5"/><rect x="0" y="36" width="90" height="6" fill="#e2a400"/><g class="pop" style="animation-delay:.4s"><circle cx="84" cy="14" r="13" fill="var(--teal)"/><path d="M78 14 l4 4 l8 -9" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g></g>
    <text x="196" y="138" text-anchor="middle" font-size="11" font-weight="900" fill="currentColor" opacity=".65">pratique en déplacement</text>`),
  cartFill: () => scene(`
    <g transform="translate(40 50) scale(1.2)">${miniVial({level: .65})}</g>
    <g transform="translate(170 92)">${cartridge(0, [.05, .85, 4])}</g>
    <g transform="translate(180 96) rotate(-90) scale(.75)"><g transform="translate(0 -10)">${miniSyringe({anim: [.6, 0, 4], needle: 22})}</g></g>
    <path d="M92 70 Q120 18 160 30" fill="none" stroke="var(--vio)" stroke-width="2.5" stroke-dasharray="4 6" opacity=".6"><animate attributeName="stroke-dashoffset" values="20;0" dur="1s" repeatCount="indefinite"/></path>
    <text x="40" y="160" font-size="11" font-weight="900" fill="currentColor" opacity=".65">du flacon</text><text x="180" y="178" text-anchor="middle" font-size="11" font-weight="900" fill="currentColor" opacity=".65">dans la cartouche</text>`, 184),
  penLoad: () => scene(`
    <g transform="translate(127 10)"><g><animateTransform attributeName="transform" type="translate" values="0 -40;0 -40;0 0;0 0" keyTimes="0;.15;.55;1" dur="3s" repeatCount="indefinite"/><g transform="translate(3 4)">${cartridge(.8)}</g></g></g>
    <g transform="translate(124 0)">${penShape({cart: false, dial: 0})}</g>
    <text x="40" y="60" font-size="11" font-weight="900" fill="currentColor" opacity=".65">Cartouche</text><text x="40" y="74" font-size="11" font-weight="900" fill="currentColor" opacity=".65">insérer,</text><text x="40" y="88" font-size="11" font-weight="900" fill="currentColor" opacity=".65">Fermer le stylo</text>`, 160),
  penPrime: () => scene(`
    <g transform="translate(127 26)">${penShape({level: .75, dial: 2, needle: true})}</g>
    ${[0, .5, 1].map(dl => `<circle cx="140" cy="10" r="2.5" fill="#9d5cf0"><animate attributeName="cy" values="12;-4" dur="1.5s" begin="${dl}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.5s" begin="${dl}s" repeatCount="indefinite"/></circle>`).join('')}
    <text x="30" y="70" font-size="11" font-weight="900" fill="currentColor" opacity=".65">Aiguille vers le haut,</text><text x="30" y="84" font-size="11" font-weight="900" fill="currentColor" opacity=".65">2 unités</text><text x="30" y="98" font-size="11" font-weight="900" fill="currentColor" opacity=".65">envoyer jusqu'à ce qu'une</text><text x="30" y="112" font-size="11" font-weight="900" fill="currentColor" opacity=".65">Une goutte apparaît</text>`, 180),
  penDial: units => scene(`
    <g transform="translate(127 10)">${penShape({level: .7, needle: true})}</g>
    ${[0, Math.round((units || 20) / 3), Math.round((units || 20) * 2 / 3), Math.round(units || 20)].map((v, i) => `<text x="140" y="104" text-anchor="middle" font-size="8.5" font-weight="900" fill="#3a3d58" opacity="0">${v}<animate attributeName="opacity" values="${[0, 1, 2, 3].map(k => k === i ? 1 : 0).join(';')}" keyTimes="0;.25;.5;.75" calcMode="discrete" dur="3s" repeatCount="indefinite"/></text>`).join('')}
    <g class="pop" style="animation-delay:1.5s"><rect x="186" y="80" width="70" height="26" rx="13" fill="var(--ind)"/><text x="221" y="97" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">${fmt(units || 20, 0)} E</text></g>
    <text x="30" y="86" font-size="11" font-weight="900" fill="currentColor" opacity=".65">Dose</text><text x="30" y="100" font-size="11" font-weight="900" fill="currentColor" opacity=".65">einstellen</text>`, 180)
});
function penStepData() {
  const v = activeVial(), dose = D.inj.length ? D.inj[D.inj.length - 1].mg : D.calc.dose, k = v ? conc(v) : 0, units = k && dose ? dose / k * 100 : null;
  return [
    ['pen-line', 'var(--ind)', "Pourquoi un stylo ?", "Un stylo, c'est plus simple au quotidien : tu règles la dose d'un clic au lieu de remplir une seringue, tu ne changes que la petite aiguille, et il tient dans n'importe quelle poche. <b>Idéal en voyage</b>, au frais dans une petite pochette isotherme.", gBox("Il te faut un stylo rechargeable, des cartouches vides adaptées (souvent 3 ml) et des aiguilles pour stylo.", 'var(--ind)', 'package-check'), 'penWhy'],
    ['spray-can', 'var(--teal)', "Travailler proprement", "Lave-toi les mains. Essuie à l'alcool le bouchon du flacon et celui de la cartouche vide, et laisse sécher.", '', 'swab'],
    ['syringe', 'var(--vio)', "Transférer la solution", "Avec une nouvelle seringue, aspire la solution reconstituée du flacon. Puis pique le bouchon de la cartouche et <b>lentement</b> pousse-la dedans. Ne remplis pas trop, laisse un peu d'air en haut.", gBox("Même concentration que dans le flacon : les mg par unité restent les mêmes. Ajoute le stylo dans l'appli avec son volume.", 'var(--teal)', 'calculator'), 'cartFill'],
    ['rotate-cw', 'var(--ind)', "Insérer la cartouche", "Mets la cartouche dans le stylo et visse le corps jusqu'à ce qu'il tienne bien. Note la date, et au frigo.", '', 'penLoad'],
    ['droplet', 'var(--vio)', "Aiguille et purge", "Visse une nouvelle aiguille pour stylo. Tiens le stylo aiguille vers le haut, règle 2 unités et envoie-les jusqu'à ce qu'une goutte apparaisse au bout. Ainsi il n'y a plus d'air dans l'aiguille.", gBox("À refaire avant chaque injection. Les 2 unités ne comptent pas dans la dose.", 'var(--ora)', 'info'), 'penPrime'],
    ['circle-dot', 'var(--ind)', "Régler la dose", "Règle les unités avec la molette. Chaque clic correspond en général à 1 unité.", units != null ? gBox(`Avec ton ${contName(v)} et ta dernière dose (${fmt(dose, 2)} mg), ça fait <b>${fmt(units, 1)} unités</b>.`, 'var(--ind)', 'calculator') : gBox("Le calculateur Reta te montre combien d'unités ça fait.", 'var(--ind)', 'calculator'), 'penDial', units],
    ['syringe', 'var(--teal)', "Injecter", "Fais un pli cutané, pique l'aiguille du stylo à la verticale, appuie à fond sur le bouton et <b>10 secondes</b> garde-le enfoncé. Puis retire, dévisse l'aiguille et jette-la.", '', 'inject']
  ];
}

/* ---------- Tägliches Check-in: Befinden und Nebenwirkungen ---------- */
const MOODS = [['angry', '#ec4c6a', "Très mal"], ['frown', '#f8832f', "Pas top"], ['meh', '#f6ad1f', "Ça va"], ['smile', '#16a896', "Bien"], ['laugh', '#6166f5', "Super"]];
const SCALES = [['energy', "Énergie", 'battery-medium', "à peine", "en pleine forme"], ['hunger', "Faim", 'utensils', "à peine", "grosse faim"], ['sleep', "Sommeil", 'moon', "mauvais", 'super']];
const SYMS = [['nausea', "Nausées"], ['vomit', "Vomissements"], ['diarrhea', "Diarrhée"], ['constip', "Constipation"], ['reflux', "Brûlures d'estomac"], ['bloat', "Ballonnements"], ['belly', "Mal au ventre"], ['headache', "Mal de tête"], ['dizzy', "Vertiges"], ['tired', "Fatigue"], ['heart', "Cœur qui s'emballe"], ['tingle', "Picotements de la peau"], ['site', "Zone d'injection"], ['craving', "Fringales"], ['noise', "Penser sans arrêt à manger"]];
const SYM_TIPS = {nausea: "Petites portions, manger lentement, s'arrêter dès qu'on est rassasié.", vomit: "Boire par petites gorgées, électrolytes. Si ça ne s'arrête pas : consulte un médecin.", diarrhea: "Manger doux, refaire le plein de liquide et d'électrolytes.", constip: "D'abord boire, puis des fibres progressivement, marcher tous les jours.", reflux: "Ne pas s'allonger environ 3 heures après le repas, moins de gras et d'épicé.", bloat: "Manger lentement, portions plus petites, peu de boissons gazeuses.", belly: "Surveiller les douleurs légères. Fortes douleurs jusque dans le dos : médecin tout de suite.", headache: "Souvent pas assez bu ou mangé. Eau, électrolytes, protéines.", dizzy: "Se lever lentement, boire assez.", tired: "En général pas assez de nourriture ou de liquide. Priorité aux protéines et à l'hydratation.", heart: "Un pouls au repos un peu plus élevé est attendu. Palpitations ou douleur thoracique : consulte un médecin.", tingle: "En général léger et ça passe. Note quand ça arrive.", site: "Change de zone. Si ça devient rouge, chaud ou plus grand : fais voir par un médecin.", craving: "Manger régulièrement, assez de protéines, pas de pauses trop longues.", noise: "Des horaires de repas fixes aident. Note quel jour après l'injection c'est plus fort."};
const checkOf = (ts = Date.now()) => (D.checks || []).find(c => dayKey(c.d) === dayKey(ts));
const symCount = c => Object.keys(c.sym || {}).length;

function checkinSheet(auto, item) {
  const isNewPast = !!(item && item._new);
  if (isNewPast) item = null;
  const ex = item || (isNewPast ? null : checkOf());
  const backDate = isNewPast ? arguments[1].d : null;
  const c = ex ? JSON.parse(JSON.stringify(ex)) : {mood: 0, energy: 0, hunger: 0, sleep: 0, sym: {}, rhr: '', note: ''};
  const st = streak();
  let first = true;
  const draw = () => {
    const html = (`<div class="row between" style="margin-bottom:4px"><span class="streak" style="font-size:16px">${ic('flame')}${st}</span>${auto ? `<button class="chip preset" style="--c:var(--mute)" id="ciLater">Plus tard</button>` : '<span></span>'}</div>
      <h2 class="sh" style="text-align:center;margin:4px 0 2px">${backDate ? `Ressenti du ${fdate(backDate)}` : ex && !item ? "Ton check-in du jour" : item ? fdate(item.d) : "Comment tu vas aujourd'hui ?"}</h2>
      <p class="small mute" style="text-align:center;margin:0 0 12px">Ça prend 20 secondes et garde ta série en vie.</p>
      <div class="moods">${MOODS.map((m, i) => `<button data-mood="${i + 1}" aria-pressed="${c.mood === i + 1}" style="--c:${m[1]}">${ic(m[0])}<span>${m[2]}</span></button>`).join('')}</div>
      ${SCALES.map(([k, l, icn, lo, hi]) => `<div class="ciscale"><div class="row between"><b class="row" style="gap:6px">${ic(icn, 'var(--ind)')}${l}</b><span class="small mute">${c[k] ? [lo, '', "moyen", '', hi][c[k] - 1] || '' : ''}</span></div><div class="dots">${[1, 2, 3, 4, 5].map(n => `<button data-sc="${k}:${n}" aria-label="${l} ${n} von 5" aria-pressed="${c[k] >= n}"></button>`).join('')}</div><div class="row between small mute"><span>${lo}</span><span>${hi}</span></div></div>`).join('')}
      <div class="section-title" style="margin-top:14px">Symptômes <span class="small mute" style="font-weight:700;text-transform:none;letter-spacing:0">une touche léger, deux touches fort</span></div>
      <div class="symchips"><button data-sym="none" aria-pressed="${!symCount(c)}" class="none">${ic('check')}Aucun</button>${SYMS.map(([k, l]) => `<button data-sym="${k}" data-lv="${c.sym[k] || 0}">${esc(l)}${c.sym[k] === 2 ? " <b>fort</b>" : ''}</button>`).join('')}</div>
      <details class="cimore" ${c.rhr || c.note ? 'open' : ''}><summary>${ic('plus')}Pouls au repos et note</summary>
        ${fieldHtml({id: 'rhr', l: "Pouls au repos (le matin)", u: 'bpm', v: c.rhr || '', ph: 'optional'})}
        <textarea id="ciNote" placeholder="Note, p. ex. « nausée après la pizza »" style="min-height:60px">${esc(c.note || '')}</textarea>
      </details>
      <button class="btn" style="--c:var(--teal);margin-top:12px;min-height:58px;font-size:18px" id="ciSave">${ic('check')}${ex ? "Enregistrer" : "Terminé"}</button>
      ${auto ? `<button class="btn ghost" style="--c:var(--mute);margin-top:10px" id="ciSkip">${ic('skip-forward')}Passer, remplir plus tard</button>` : ''}
      ${item ? `<button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="ciDel">${ic('trash-2')}Supprimer</button>` : ''}`);
    const box = $('#sbg .sheet');
    if (first || !box) { sheet(html); first = false; }
    else { const top = box.scrollTop; box.innerHTML = '<div class="grab"></div>' + html; box.scrollTop = top; icons(); }
    const keep = () => { c.rhr = num($('#f_rhr')?.value); c.note = $('#ciNote')?.value || ''; };
    document.querySelectorAll('[data-mood]').forEach(b => b.onclick = () => { keep(); c.mood = +b.dataset.mood; Native.vibrate(15); draw(); });
    document.querySelectorAll('[data-sc]').forEach(b => b.onclick = () => { keep(); const [k, n] = b.dataset.sc.split(':'); c[k] = c[k] === +n ? 0 : +n; draw(); });
    document.querySelectorAll('[data-sym]').forEach(b => b.onclick = () => { keep(); const k = b.dataset.sym; if (k === 'none') c.sym = {}; else { const lv = ((c.sym[k] || 0) + 1) % 3; if (lv) c.sym[k] = lv; else delete c.sym[k]; } draw(); });
    ['#ciLater', '#ciSkip'].forEach(id => { const b = $(id); if (b) b.onclick = closeSheet; });
    const del = $('#ciDel'); if (del) del.onclick = () => confirmSheet("Supprimer le check-in ?", "Supprimer", () => { D.checks = D.checks.filter(x => x.id !== item.id); commit(); });
    $('#ciSave').onclick = () => {
      keep();
      if (!c.mood) { toast("Indique d'un geste comment tu vas."); return; }
      const before = streak(), isNew = !ex;
      const rec = {id: ex?.id || uid(), d: ex?.d || backDate || Date.now(), mood: c.mood, energy: c.energy || undefined, hunger: c.hunger || undefined, sleep: c.sleep || undefined, sym: c.sym, rhr: c.rhr || undefined, note: c.note.trim() || undefined};
      if (ex) Object.assign(D.checks.find(x => x.id === ex.id), rec); else D.checks.push(rec);
      D.checks.sort((a, b) => a.d - b.d);
      closeSheet(); commit();
      const after = streak();
      if (isNew && !item && !backDate) flameSheet(before, after, rec); else toast("Enregistré");
    };
  };
  draw();
}

/* Duolingo-Moment: Flamme wächst, Wochenleiste füllt sich */
function flameSheet(before, after, rec) {
  const days = activeDays(), ws = weekStart(Date.now()), today = dayStart(Date.now());
  const strong = Object.entries(rec.sym || {}).filter(([, v]) => v === 2).map(([k]) => k);
  const red = strong.some(k => ['vomit', 'belly', 'heart'].includes(k));
  const top = strong[0] || Object.keys(rec.sym || {})[0];
  sheet(`<div style="text-align:center">
      <div class="bigflame ${after > before ? 'up' : ''}">${ic('flame')}</div>
      <div class="flamenum num" id="flNum">${before}</div>
      <h2 class="sh" style="margin:2px 0 4px">${after > before ? (after === 1 ? "Série lancée !" : `${after} jours d'affilée !`) : "Check-in enregistré"}</h2>
      <p class="mute" style="margin:0 0 14px">${after >= 7 ? "Bravo, tu tiens vraiment bon." : after >= 3 ? "Continue comme ça, la flamme grandit." : "Reviens demain, et la flamme grandira."}</p>
      <div class="weekrow">${["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map((n, i) => { const d = ws + i * DAY, on = days.has(dayKey(d)); return `<div class="${on ? 'on' : ''} ${d === today ? 'today' : ''}"><span>${on ? ic('flame') : ''}</span><b>${n}</b></div>`; }).join('')}</div>
    </div>
    ${red ? gBox("Fais vérifier par un médecin les symptômes forts comme des vomissements persistants, de fortes douleurs au ventre ou un cœur qui s'emballe.", 'var(--pro)', 'siren') + `<button class="btn ghost" style="--c:var(--pro);margin-bottom:10px" id="flWarn">${ic('siren')}Quand voir un médecin tout de suite ?</button>` : top && SYM_TIPS[top] ? gBox(`<b>Astuce du jour :</b> ${SYM_TIPS[top]}`, 'var(--teal)', 'lightbulb') : ''}
    <button class="btn" style="--c:var(--ora);min-height:56px;font-size:18px" data-close>Suivant</button>`);
  Native.vibrate(after > before ? 60 : 20);
  if (after > before) {
    setTimeout(() => { const n = $('#flNum'); if (n) { n.textContent = after; n.classList.add('pop'); } confetti(); }, 650);
  }
  const w = $('#flWarn'); if (w) w.onclick = () => guideSheet(GUIDE.findIndex(g => g[2] === "Consulter un médecin tout de suite"));
}

/* Startseite: Befinden */
function checkCard() {
  const c = checkOf(), ws = Array.from({length: 7}, (_, i) => Date.now() - (6 - i) * DAY);
  const strip = `<div class="moodstrip">${ws.map(t => { const x = checkOf(t), m = x ? MOODS[x.mood - 1] : null; return `<div>${m ? `<span style="color:${m[1]}">${ic(m[0])}</span>` : '<span class="empty"></span>'}<b>${new Date(t).toLocaleDateString(LOC, {weekday: 'short'}).slice(0, 2)}</b></div>`; }).join('')}</div>`;
  return `<section class="card" data-cicard="1" role="button" tabindex="0">${head("Ressenti", 'heart-handshake', 'var(--pro)', c ? `<span class="small mute">fait aujourd'hui</span>` : '')}
    ${c ? `<div class="row" style="gap:10px;margin-bottom:8px"><span style="color:${MOODS[c.mood - 1][1]}" class="moodbig">${ic(MOODS[c.mood - 1][0])}</span><div style="flex:1"><b>${MOODS[c.mood - 1][2]}</b><div class="small mute">${symCount(c) ? Object.entries(c.sym).map(([k, v]) => SYMS.find(s => s[0] === k)?.[1] + (v === 2 ? " (fort)" : '')).join(', ') : "Aucun symptôme"}</div></div></div>`
      : `<button class="btn" style="--c:var(--pro);margin-bottom:10px" id="ciOpen">${ic('heart-handshake')}Faire le check-in</button>`}
    ${strip}${(() => { const t = patternsCard(false); return t ? `<div class="patteaser">${t}</div>` : ''; })()}</section>`;
}


/* ---------- Deine Muster: Auswertung der eigenen Check-ins (keine Bewertung, nur Häufigkeiten) ---------- */
const symLoad = c => Object.values(c.sym || {}).reduce((a, v) => a + (v || 0), 0);
const dayWord = n => n === 0 ? "le jour de l'injection" : fmtN("au jour {n}", n);
const dayRange = (a, b) => a === b ? dayWord(a) : a === 0 ? fmtN("du jour de l'injection au jour {n}", b) : fmtN("du jour {n} au", a) + ' ' + b;
function ciPatterns() {
  const checks = D.checks || [], inj = D.inj || [];
  const need = Math.max(0, 7 - checks.length);
  if (need || inj.length < 1) return {need: need || 1};
  const offOf = c => { const li = [...inj].reverse().find(i => dayStart(i.d) <= dayStart(c.d)); if (!li) return -1; const o = Math.round((dayStart(c.d) - dayStart(li.d)) / DAY); return o >= 0 && o <= 6 ? o : -1; };
  const rows = checks.map(c => ({c, o: offOf(c)})).filter(r => r.o >= 0);
  const out = {sym: [], incs: [], trend: null, hunger: null};
  for (const [k, l] of SYMS) {
    const by = Array.from({length: 7}, () => ({n: 0, y: 0}));
    for (const r of rows) { by[r.o].n++; if (r.c.sym?.[k]) by[r.o].y++; }
    const total = by.reduce((a, x) => a + x.y, 0); if (total < 3) continue;
    const rate = by.map(x => x.n ? x.y / x.n : 0), mx = Math.max(...rate), i0 = rate.indexOf(mx);
    let a = i0, b = i0;
    while (a > 0 && by[a - 1].n && rate[a - 1] >= .6 * mx) a--;
    while (b < 6 && by[b + 1].n && rate[b + 1] >= .6 * mx) b++;
    const inWin = by.slice(a, b + 1).reduce((s, x) => s + x.y, 0);
    if (inWin / total < .5) continue;
    out.sym.push({k, l, rate, a, b, inWin, total});
  }
  out.sym.sort((x, y) => y.total - x.total); out.sym = out.sym.slice(0, 3);
  /* Dosiserhöhungen: Beschwerden in der Woche davor und danach */
  const byCmp = {};
  for (const i of inj) (byCmp[cmpOf(i)] = byCmp[cmpOf(i)] || []).push(i);
  for (const list of Object.values(byCmp)) for (let j = 1; j < list.length; j++) {
    const prev = list[j - 1], cur = list[j];
    if (cur.mg <= prev.mg + 1e-6) continue;
    const s0 = dayStart(cur.d), next = list.slice(j + 1).find(x => x.mg > cur.mg + 1e-6);
    const before = checks.filter(c => c.d >= Math.max(dayStart(prev.d), s0 - 7 * DAY) && c.d < s0);
    const after = checks.filter(c => c.d >= s0 && c.d < Math.min(s0 + 7 * DAY, next ? dayStart(next.d) : Infinity));
    if (before.length < 2 || after.length < 2) continue;
    const avg = a => a.reduce((s, c) => s + symLoad(c), 0) / a.length, b0 = avg(before), a0 = avg(after);
    /* Vergleich Tag für Tag mit derselben Stelle im Zyklus davor, weil Beschwerden oft jede Woche am selben Tag kommen */
    const at = (arr, t) => { const c = arr.find(x => dayStart(x.d) === t); return c ? symLoad(c) : null; };
    const pairs = Array.from({length: 7}, (_, k) => [at(after, s0 + k * DAY), at(checks, s0 - 7 * DAY + k * DAY) ?? b0]);
    const ok = k => pairs.slice(k).every(([x, y]) => x == null || x <= y + .5);
    let back = -1; if (a0 > b0 + .3) for (let k = 1; k < 7; k++) if (pairs[k][0] != null && ok(k)) { back = k; break; }
    out.incs.push({d: cur.d, from: prev.mg, to: cur.mg, cmp: cmpOf(cur), b0, a0, back, n: after.length});
  }
  out.incs = out.incs.slice(-3).reverse();
  /* Verlauf: erste zwei Wochen gegen die letzten zwei Wochen */
  if (checks.length >= 10 && checks[checks.length - 1].d - checks[0].d >= 28 * DAY) {
    const first = checks.filter(c => c.d < checks[0].d + 14 * DAY), last = checks.filter(c => c.d > checks[checks.length - 1].d - 14 * DAY);
    if (first.length >= 4 && last.length >= 4) { const f = first.reduce((s, c) => s + symLoad(c), 0) / first.length, l = last.reduce((s, c) => s + symLoad(c), 0) / last.length; if (Math.abs(f - l) >= .3) out.trend = {f, l}; }
  }
  /* Hunger nach Tag seit der Spritze */
  const hb = Array.from({length: 7}, () => ({n: 0, s: 0}));
  for (const r of rows) if (r.c.hunger) { hb[r.o].n++; hb[r.o].s += r.c.hunger; }
  const hv = hb.map(x => x.n >= 2 ? x.s / x.n : null), hd = hv.map((v, i) => [v, i]).filter(x => x[0] != null);
  const win = (i, test) => { let a = i, b = i; while (a > 0 && hv[a - 1] != null && test(hv[a - 1])) a--; while (b < 6 && hv[b + 1] != null && test(hv[b + 1])) b++; return [a, b]; };
  if (hd.length >= 4) { const lo = hd.reduce((m, x) => x[0] < m[0] ? x : m), hi = hd.reduce((m, x) => x[0] > m[0] ? x : m); if (hi[0] - lo[0] >= .8) out.hunger = {lo: win(lo[1], v => v <= lo[0] + .3), hi: win(hi[1], v => v >= hi[0] - .3), hv}; }
  out.any = out.sym.length || out.incs.length || out.trend || out.hunger;
  return out;
}
const patStrip = (vals, col) => { const mx = Math.max(...vals.map(v => v || 0), .001); return `<div class="patstrip">${vals.map((v, i) => `<div style="animation-delay:${i * 45}ms"><i style="--c:${col};opacity:${v == null ? .12 : .18 + .82 * (v / mx)}"></i><b>${i === 0 ? ic('syringe') : i}</b></div>`).join('')}</div>`; };
function patternsCard(full = true) {
  const p = ciPatterns();
  if (p.need) return full ? `<div class="card patcard" style="padding:12px">${head("Tes tendances", 'sparkles', 'var(--vio)')}<p class="small mute" style="margin:0">${fmtN("Encore {n} check-ins, et l'appli te montre ici quels jours après l'injection et après les augmentations de dose tu as eu des symptômes.", p.need)}</p></div>` : '';
  if (!p.any) return full ? `<div class="card patcard" style="padding:12px">${head("Tes tendances", 'sparkles', 'var(--vio)')}<p class="small mute" style="margin:0">Pas encore de tendance claire. Plus il y a de check-ins, plus c'est précis.</p></div>` : '';
  const rows = [];
  for (const x of p.sym) rows.push(`<div class="patrow">${tile('activity', 'var(--pro)')}<div style="flex:1;min-width:0"><b>${esc(x.l)}</b><div class="small mute">${fmtN("Le plus souvent {n} après l'injection", dayRange(x.a, x.b))} ${fmtN("({n} fois sur {m})", x.inWin).replace('{m}', x.total)}</div>${patStrip(x.rate, 'var(--pro)')}</div></div>`);
  for (const x of p.incs) {
    const mx = Math.max(x.a0, x.b0, .5), up = x.a0 > x.b0 + .3;
    rows.push(`<div class="patrow">${tile('trending-up', 'var(--ora)')}<div style="flex:1;min-width:0"><b>${fmtN("Augmentation à {n} mg", fmt(x.to, 2))}</b> <span class="small mute">${fdate(x.d)}</span>
      <div class="small mute">${up ? fmtN("Plus de symptômes ensuite : moy. {n} par jour", fmt(x.a0, 1)) + ' ' + fmtN("au lieu de {n}", fmt(x.b0, 1)) + '. ' + (x.back > 0 ? fmtN("Retour à la normale après {n} jours.", x.back) : "Pas de retour à la normale dans la semaine suivante.") : "Pas plus de symptômes ensuite qu'avant."}</div>
      <div class="patbars"><div><span>Avant</span><i style="--w:${x.b0 / mx * 100}%;--c:var(--mute)"></i><b class="num">${fmt(x.b0, 1)}</b></div><div><span>Ensuite</span><i style="--w:${x.a0 / mx * 100}%;--c:var(--ora)"></i><b class="num">${fmt(x.a0, 1)}</b></div></div></div></div>`);
  }
  if (p.trend) rows.push(`<div class="patrow">${tile(p.trend.l < p.trend.f ? 'trending-down' : 'trending-up', 'var(--teal)')}<div style="flex:1"><b>${p.trend.l < p.trend.f ? "Moins de symptômes qu'au début" : "Plus de symptômes qu'au début"}</b><div class="small mute">${fmtN("Deux premières semaines moy. {n} par jour", fmt(p.trend.f, 1))}, ${fmtN("deux dernières semaines moy. {n}", fmt(p.trend.l, 1))}.</div></div></div>`);
  if (p.hunger) rows.push(`<div class="patrow">${tile('utensils', 'var(--carb)')}<div style="flex:1;min-width:0"><b>Faim</b><div class="small mute">${fmtN("Le plus bas {n}", dayRange(...p.hunger.lo))}, ${fmtN("le plus haut {n}", dayRange(...p.hunger.hi))}.</div>${patStrip(p.hunger.hv, 'var(--carb)')}</div></div>`);
  if (!full) return rows.slice(0, 1).join('');
  return `<div class="card patcard" style="padding:12px">${head("Tes tendances", 'sparkles', 'var(--vio)')}${rows.join('')}<p class="small mute" style="margin:10px 0 0">${ic('info')} Seules tes propres entrées sont comptées, ce n'est pas une évaluation médicale. Fais vérifier par un médecin les symptômes forts ou persistants.</p></div>`;
}
/* Verlauf mit Häufigkeiten und Tagen nach der Spritze */
function checkHistorySheet() {
  const list = [...(D.checks || [])].reverse(), since = Date.now() - 30 * DAY, recent = list.filter(c => c.d >= since);
  const freq = SYMS.map(([k, l]) => [l, recent.filter(c => c.sym?.[k]).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
  const byDay = Array.from({length: 7}, () => ({n: 0, s: 0, m: 0}));
  for (const c of D.checks || []) {
    const li = [...D.inj].reverse().find(i => i.d <= c.d + DAY * .99 && dayStart(i.d) <= dayStart(c.d)); if (!li) continue;
    const off = Math.round((dayStart(c.d) - dayStart(li.d)) / DAY); if (off < 0 || off > 6) continue;
    byDay[off].n++; byDay[off].s += symCount(c); byDay[off].m += c.mood;
  }
  const enough = byDay.filter(x => x.n).length >= 3, maxS = Math.max(...byDay.map(x => x.n ? x.s / x.n : 0), 1);
  const moods = list.slice(0, 30).reverse().map(c => [c.d, c.mood]);
  sheet(`<h2 class="sh">Ressenti</h2>
    ${patternsCard(true)}
    ${moods.length >= 2 ? `<div class="card" style="padding:12px">${head("Humeur", 'smile', 'var(--teal)')}<div style="color:var(--ink)">${lineChart(moods, '#16a896', {h: 90, dots: true})}</div></div>` : ''}
    ${freq.length ? `<div class="card" style="padding:12px">${head("Symptômes, 30 derniers jours", 'activity', 'var(--pro)')}${freq.map(([l, n]) => `<div class="row" style="gap:10px;margin:6px 0"><b style="flex:0 0 42%;font-size:14px">${esc(l)}</b><div style="flex:1">${bar(n / Math.max(recent.length, 1), 'var(--pro)')}</div><span class="small mute num" style="width:44px;text-align:right">${n} j</span></div>`).join('')}</div>` : ''}
    ${enough ? `<div class="card" style="padding:12px">${head("Après l'injection", 'syringe', 'var(--ind)')}<p class="small mute" style="margin-top:0">Combien de symptômes tu as eus en moyenne chaque jour après l'injection.</p>
      <div class="phase">${byDay.map((x, i) => `<div><span class="small num">${x.n ? fmt(x.s / x.n, 1) : ''}</span><i style="height:${x.n ? Math.max(x.s / x.n / maxS * 70, 4) : 2}px;background:${x.n ? 'var(--ind)' : 'var(--line)'}"></i><b>jour ${i}</b></div>`).join('')}</div></div>` : "<p class=\"small mute\">Après quelques check-ins, tu verras ici quels jours après l'injection tu as le plus de symptômes.</p>"}
    <div>${list.slice(0, 40).map(c => { const m = MOODS[c.mood - 1]; return `<div class="item" data-ci="${c.id}" role="button" tabindex="0"><span style="color:${m[1]}" class="moodbig">${ic(m[0])}</span><div style="flex:1"><b>${fdate(c.d)}</b><div class="small mute">${symCount(c) ? Object.keys(c.sym).map(k => SYMS.find(s => s[0] === k)?.[1]).join(', ') : "Aucun symptôme"}${c.rhr ? `, pouls ${c.rhr}` : ''}</div></div>${ic('chevron-right', 'var(--mute)')}</div>`; }).join('')}</div>
    <button class="btn" style="margin-top:12px" data-close>Terminé</button>`);
  document.querySelectorAll('[data-ci]').forEach(el => el.onclick = () => { const c = D.checks.find(x => x.id === el.dataset.ci); if (c) checkinSheet(false, c); });
}

/* Einmal am Tag beim Öffnen fragen */
function maybeCheckin() {
  if (window.__noCheckin || U.aiPend || !D.profile || !D.settings.consent || D.settings.checkin === false || D.session || sheetOpen() || $('#runLive')) return;
  if (WEB && (Cloud.state === 'loading' || Cloud.state === 'slow')) return;
  const k = dayKey(Date.now());
  if (checkOf() || D.settings.ciAsked === k) return;
  /* Nachts nicht nerven: zwischen 0 und 5 Uhr fragt die App nicht, sondern erst beim nächsten Öffnen danach */
  if (new Date().getHours() < 5) return;
  D.settings.ciAsked = k; save();
  checkinSheet(true);
}

/* ---------- Kalender: alles auf einen Blick, Tag für Tag ---------- */
const CAL_KINDS = [['inj', "Injection", 'var(--ind)'], ['w', "Poids", 'var(--teal)'], ['food', "Repas", 'var(--ora)'], ['sport', "Sport", '#e2a400'], ['ci', "Check-in", 'var(--pro)'], ['skip', "Pause", 'var(--mute)']];
function dayEntries(ts) {
  const k = dayKey(ts), out = [];
  for (const i of D.inj) if (dayKey(i.d) === k) out.push({t: i.d, kind: 'inj', icon: 'syringe', col: multiCmp() ? CMPS[cmpOf(i)].c : 'var(--ind)', title: multiCmp() ? `${CMPS[cmpOf(i)].s} ${fmt(i.mg, 2)} mg` : `Injection ${fmt(i.mg, 2)} mg`, sub: [siteLabel(i.site), injUnits(i) ? `${injUnits(i)} ${UNIT}` : ''].filter(Boolean).join(', '), open: () => injSheet(i)});
  for (const o of D.outs || []) if (dayKey(o.d) === k) out.push({t: o.d, kind: 'inj', icon: OUT_KINDS[o.kind]?.[1] || 'circle-minus', col: 'var(--teal)', title: `Prélèvement ${fmt(o.mg, 2)} mg`, sub: OUT_KINDS[o.kind]?.[0] + (o.who ? `: ${o.who}` : ''), open: () => outSheet(o)});
  for (const p of D.skips) if (p.kind === 'skip' ? dayKey(p.d) === k : dayStart(ts) >= dayStart(p.d) && dayStart(ts) < (p.until ? dayStart(p.until) : dayStart(Date.now()) + 1)) out.push({t: p.d, kind: 'skip', icon: 'circle-pause', col: 'var(--mute)', title: p.kind === 'skip' ? "Dose sautée volontairement" : pauseText(p), sub: [skipReason(p.reason), p.note].filter(Boolean).join(', '), open: () => skipSheet(p)});
  { const si = stepInfo(ts); if (si && si.n) out.push({t: dayStart(ts) + 86399e3, kind: 'sport', icon: 'footprints', col: '#e2a400', title: fmtN("{n} pas", fmt(si.n, 0)), sub: si.kcal && D.settings.stepsKcal !== false ? `+${fmt(si.kcal, 0)} kcal` : '', open: () => {}}); }
  for (const w of D.weights) if (dayKey(w.d) === k) out.push({t: w.d, kind: 'w', icon: 'scale', col: 'var(--teal)', title: `${fmt(w.kg)} kg`, sub: [w.bf ? `${fmt(w.bf)} % de graisse` : '', w.mu ? `${fmt(w.mu)} kg de muscles` : '', w.waist ? `Abdos ${fmt(w.waist)} cm` : ''].filter(Boolean).join(', '), open: () => weightSheet(w)});
  const foods = D.foods.filter(f => dayKey(f.d) === k);
  if (foods.length) out.push({t: foods[0].d, kind: 'food', icon: 'utensils', col: 'var(--ora)', title: `${fmt(sum(foods, 'kcal'), 0)} kcal mangées`, sub: `${foods.length} entrées, ${fmt(sum(foods, 'p'), 0)} g de protéines`, open: () => { closeSheet(); U.tab = 'food'; U.foodDay = Math.round((dayStart(ts) - dayStart(Date.now())) / DAY); render(); }});
  for (const w of D.workouts) if (dayKey(w.d) === k) out.push({t: w.d, kind: 'sport', icon: w.kind === 'lauf' ? 'footprints' : w.kind === 'akt' ? (w.icon || 'sparkles') : 'dumbbell', col: 'var(--vio)', title: w.kind === 'lauf' ? `Course ${fmt(w.km, 2)} km` : w.title || "Musculation", sub: `${fmt(w.min || 0, 0)} min, ${fmt(burned(w), 0)} kcal`, open: () => w.kind === 'lauf' ? runSheet(w) : w.kind === 'akt' ? actSheet(w) : workoutSheet(w)});
  for (const c of D.checks || []) if (dayKey(c.d) === k) out.push({t: c.d, kind: 'ci', icon: MOODS[c.mood - 1][0], col: MOODS[c.mood - 1][1], title: `Ressenti : ${MOODS[c.mood - 1][2]}`, sub: symCount(c) ? Object.keys(c.sym).map(s => SYMS.find(x => x[0] === s)?.[1]).join(', ') : "Aucun symptôme", open: () => checkinSheet(false, c)});
  return out.sort((a, b) => a.t - b.t);
}
function calendarSheet(mOff = 0, sel = dayStart(Date.now())) {
  const now = new Date(), first = new Date(now.getFullYear(), now.getMonth() + mOff, 1), y = first.getFullYear(), m = first.getMonth();
  const days = new Date(y, m + 1, 0).getDate(), lead = (first.getDay() + 6) % 7, today = dayStart(Date.now());
  const kinds = {};
  const mark = (d, k) => { const key = dayKey(d); (kinds[key] = kinds[key] || new Set()).add(k); };
  D.inj.forEach(i => mark(i.d, 'inj')); D.weights.forEach(w => mark(w.d, 'w')); D.foods.forEach(f => mark(f.d, 'food')); D.workouts.forEach(w => mark(w.d, 'sport')); (D.checks || []).forEach(c => mark(c.d, 'ci')); D.skips.forEach(p => { if (p.kind === 'skip') return mark(p.d, 'skip'); const end = Math.min(p.until || Date.now() + 1, Date.now() + 1); const mE = new Date(y, m + 1, 1).getTime(); for (let t = Math.max(dayStart(p.d), first.getTime() - DAY); t < end && t < mE; t += DAY) mark(t + 12 * 3600e3, 'skip'); });
  const ms = first.getTime(), me = new Date(y, m + 1, 1).getTime(), inM = x => x.d >= ms && x.d < me;
  const mInj = D.inj.filter(inM).length, mTrain = new Set(D.workouts.filter(inM).map(w => dayKey(w.d))).size, mW = D.weights.filter(inM);
  const fDays = [...new Set(D.foods.filter(inM).map(f => dayKey(f.d)))], avgK = fDays.length ? D.foods.filter(inM).reduce((s, f) => s + f.kcal, 0) / fDays.length : 0;
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push('<div></div>');
  for (let d = 1; d <= days; d++) {
    const t = new Date(y, m, d).getTime(), ks = kinds[dayKey(t)] || new Set(), ci = checkOf(t);
    cells.push(`<button data-cday="${t}" class="${t === today ? 'today' : ''} ${t === sel ? 'sel' : ''} ${t > today ? 'future' : ''}"><b>${d}</b>${ci ? `<span class="cmood" style="color:${MOODS[ci.mood - 1][1]}">${ic(MOODS[ci.mood - 1][0])}</span>` : ''}<i>${CAL_KINDS.filter(k => k[0] !== 'ci' && ks.has(k[0])).map(k => `<em style="background:${k[2]}"></em>`).join('')}</i></button>`);
  }
  const entries = dayEntries(sel);
  sheet(`<div class="row between" style="margin-bottom:8px"><button class="round" id="calPrev" aria-label="Mois précédent">${ic('chevron-left')}</button><h2 class="sh" style="margin:0">${first.toLocaleDateString(LOC, {month: 'long', year: 'numeric'})}</h2><button class="round" id="calNext" aria-label="Mois suivant" ${mOff >= 0 ? 'disabled style="opacity:.35"' : ''}>${ic('chevron-right')}</button></div>
    <div class="calgrid head">${["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map(x => `<span>${x}</span>`).join('')}</div>
    <div class="calgrid">${cells.join('')}</div>
    <div class="chips" style="margin:8px 0 12px">${CAL_KINDS.filter(k => k[0] !== 'ci').map(k => `<span class="row small" style="gap:5px;font-weight:800"><em class="cdot" style="background:${k[2]}"></em>${k[1]}</span>`).join('')}<span class="row small" style="gap:5px;font-weight:800">${ic('smile', 'var(--teal)')}Ressenti</span></div>
    <div class="calsum">${[[mInj, "Injecter", 'syringe', 'var(--ind)'], [mTrain, "Jours d'entraînement", 'dumbbell', 'var(--vio)'], [avgK ? fmt(avgK, 0) : '–', "kcal en moyenne", 'utensils', 'var(--ora)'], [mW.length >= 2 ? `${mW[mW.length - 1].kg - mW[0].kg > 0 ? '+' : ''}${fmt(mW[mW.length - 1].kg - mW[0].kg, 1)}` : '–', "kg ce mois-ci", 'scale', 'var(--teal)']].map(x => `<div><span style="color:${x[3]}">${ic(x[2])}</span><b class="num">${x[0]}</b><small>${x[1]}</small></div>`).join('')}</div>
    <div class="card" style="padding:12px;margin-top:12px">${head(new Date(sel).toLocaleDateString(LOC, {weekday: 'long', day: 'numeric', month: 'long'}), 'calendar-days', 'var(--ind)')}
      ${entries.length ? entries.map((e, i) => `<div class="item" data-cent="${i}" role="button" tabindex="0">${tile(e.icon, e.col)}<div style="flex:1;min-width:0"><b>${esc(e.title)}</b><div class="small mute">${ftime(e.t)}${e.sub ? `, ${esc(e.sub)}` : ''}</div></div>${ic('chevron-right', 'var(--mute)')}</div>`).join('') : `<p class="small mute" style="margin:0">${sel > today ? "Ce jour est dans le futur." : "Rien de noté ce jour-là."}</p>`}
      ${sel <= today && !checkOf(sel) && D.settings.checkin !== false ? `<button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="calCi">${ic('heart-handshake')}Ajouter le ressenti pour ce jour</button>` : ''}
    </div>
    <button class="btn" style="margin-top:12px" data-close>Terminé</button>`);
  $('#calPrev').onclick = () => calendarSheet(mOff - 1, dayStart(new Date(y, m - 1, 1).getTime()));
  if (mOff < 0) $('#calNext').onclick = () => calendarSheet(mOff + 1, mOff + 1 === 0 ? today : dayStart(new Date(y, m + 1, 1).getTime()));
  document.querySelectorAll('[data-cday]').forEach(b => b.onclick = () => { const t = +b.dataset.cday; if (t <= today) calendarSheet(mOff, t); });
  document.querySelectorAll('[data-cent]').forEach(el => el.onclick = () => entries[+el.dataset.cent].open());
  const cc = $('#calCi'); if (cc) cc.onclick = () => { const noon = sel + 12 * 3600e3; checkinSheet(false, {id: uid(), d: noon, mood: 0, sym: {}, _new: true}); };
}

/* ---------- Dateien als Binärdaten speichern (PDF) ---------- */
function saveB64(name, mime, b64) {
  return new Promise(async resolve => {
    if (IS_APP && AndroidApp.saveBase64) { window.__onSaved = ok => resolve(!!ok); AndroidApp.saveBase64(name, mime, b64); return; }
    const bin = atob(b64), arr = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    const blob = new Blob([arr], {type: mime});
    if (Cloud.downloads) { try { await Cloud.downloads.save({filename: name, data: blob}); return resolve(true); } catch (e) { if (e && e.code === 'declined') return resolve(false); } }
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); resolve(true); } catch (e) { resolve(false); }
  });
}

/* ---------- Cloud-Sicherung: Google Drive (Android) oder iCloud Drive (iPhone) ---------- */
const backupJson = () => JSON.stringify({...fullData(), session: null, _app: 'OpenReta', _saved: Date.now()});
const Backup = {
  supported: () => IS_APP && typeof AndroidApp.backupStatus === 'function',
  status() { try { return JSON.parse(AndroidApp.backupStatus()); } catch (e) { return {linked: false}; } },
  where: () => IOS ? 'iCloud Drive' : 'Google Drive',
  hash: () => { const s = backupJson().replace(/"_saved":\d+/, ''); let h = 0; for (let i = 0; i < s.length; i += 7) h = (h * 31 + s.charCodeAt(i)) | 0; return h + ':' + s.length; },
  write(manual) {
    return new Promise(resolve => {
      if (!this.supported() || !this.status().linked) return resolve(false);
      const h = this.hash();
      if (!manual && D.settings.bkHash === h) return resolve(true);
      window.__backupDone = ok => { if (ok) { D.settings.bkLast = Date.now(); D.settings.bkHash = h; D.settings.bkSnooze = 0; save(); } else if (manual) toast("La sauvegarde n'a pas marché. Le stockage est-il accessible ?"); resolve(!!ok); };
      bkPayload(bkWithPhotos()).then(j => AndroidApp.backupWrite(j), () => AndroidApp.backupWrite(backupJson()));
    });
  },
  auto() { if (this.supported() && this.status().linked && Date.now() - (D.settings.bkLast || 0) > 20 * 60e3) this.write(false); }
};
function backupSheet() {
  if (!Backup.supported()) {
    sheet(`<div style="text-align:center"><span class="stepico" style="--c:var(--fat)">${ic('cloud')}</span></div><h2 class="sh" style="text-align:center;margin:10px 0 4px">Sauvegarde dans le cloud</h2>
      <p class="mute" style="text-align:center">${WEB ? "Dans l'appli web, tes données sont déjà dans ton compte Claude et identiques partout où tu te connectes." : "Ici, tu peux sauvegarder tes données dans un fichier et les recharger."}</p>
      <button class="btn" id="bkExp">${ic('download')}Sauvegarde en fichier</button><button class="btn ghost" style="margin-top:10px" id="bkImp">${ic('upload')}Charger depuis un fichier</button><button class="btn ghost" style="margin-top:10px" data-close>Terminé</button>`);
    $('#bkExp').onclick = () => Native.save(`OpenReta-sauvegarde-${toDateInput(Date.now())}.json`, 'application/json', backupJson()).then(ok => toast(ok ? "Sauvegarde enregistrée" : "Non enregistré"));
    $('#bkImp').onclick = importData;
    return;
  }
  const st = Backup.status(), w = Backup.where();
  sheet(`<div style="text-align:center"><span class="stepico" style="--c:${st.linked ? 'var(--teal)' : 'var(--fat)'}">${ic(st.linked ? 'circle-check' : 'cloud-upload')}</span></div>
    <h2 class="sh" style="text-align:center;margin:10px 0 2px">${st.linked ? "Sauvegardé automatiquement" : `Avec ${w} sichern`}</h2>
    <p class="small mute" style="text-align:center;margin:0 0 12px">${st.linked ? `${esc(st.name || w)}${D.settings.bkLast ? `<br>Dernière : ${fdate(D.settings.bkLast)}, ${ftime(D.settings.bkLast)}` : ''}` : "Tes données restent chez toi. L'appli place un fichier de sauvegarde dans ton propre stockage et le tient à jour automatiquement."}</p>
    ${st.linked ? `${gBox("L'appli met le fichier à jour quand tu la fermes ou changes d'appli. Sur un nouveau téléphone : installe l'appli, choisis « Charger une sauvegarde » au démarrage et sélectionne le fichier.", 'var(--teal)', 'refresh-cw')}
      <button class="btn" style="--c:var(--teal)" id="bkNow">${ic('cloud-upload')}Sauvegarder maintenant</button>
      <button class="btn ghost" style="--c:var(--fat);margin-top:10px" id="bkRestore">${ic('cloud-download')}Restaurer depuis le cloud</button>
      <button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="bkOff">${ic('cloud-off')}Déconnecter</button>`
    : `<ol class="gsteps"><li><span>Touche « Connecter ».</span></li><li><span>${IOS ? "Dans la fenêtre, choisis <b>iCloud Drive</b> , sélectionne un dossier et touche « Enregistrer »." : "Dans la fenêtre, ouvre le menu en haut à gauche, choisis <b>Google Drive</b> , sélectionne un dossier et touche « Enregistrer »."}</span></li><li><span>C'est fait. À partir de maintenant, l'appli sauvegarde automatiquement.</span></li></ol>
      <button class="btn" style="--c:var(--fat)" id="bkLink">${ic('cloud-upload')}Avec ${w} verbinden</button>
      <button class="btn ghost" style="--c:var(--fat);margin-top:10px" id="bkImp">${ic('upload')}Charger une sauvegarde existante</button>`}
    <p class="small mute">Les photos ne sont pas dans la sauvegarde automatique, car elles sont lourdes. Sauvegarde-les dans les réglages avec « Sauvegarder avec les photos ».</p>
    <button class="btn ghost" data-close>Terminé</button>`);
  const link = $('#bkLink'); if (link) link.onclick = () => { window.__backupLinked = (ok, name) => { if (ok) { D.settings.bkLast = Date.now(); D.settings.bkHash = Backup.hash(); save(); toast(`Connecté : ${name || w}`); Native.vibrate(40); } else toast("Non connecté"); if (sheetOpen()) backupSheet(); }; AndroidApp.backupLink("OpenReta-sauvegarde.json", backupJson()); };
  const now = $('#bkNow'); if (now) now.onclick = async () => { if (await Backup.write(true)) { toast("Sauvegardé"); backupSheet(); } };
  const rs = $('#bkRestore'); if (rs) rs.onclick = () => confirmSheet("Charger les données de la sauvegarde cloud ? Ce qui est seulement sur ce téléphone et pas encore sauvegardé sera remplacé.", "Charger", () => { window.__onFile = t => { if (!t) { toast("Sauvegarde illisible"); return; } try { D = normalize(JSON.parse(t)); splitPersons(); regCustomCmps(); reminderKey = ''; D.settings.bkHash = Backup.hash(); save(); render(); toast("Restauré"); } catch (e) { toast("Le fichier ne correspond pas."); } }; AndroidApp.backupRead(); }, 'var(--fat)');
  const off = $('#bkOff'); if (off) off.onclick = () => confirmSheet("Déconnecter ? Le fichier dans le cloud reste, mais n'est plus mis à jour.", "Déconnecter", () => { AndroidApp.backupUnlink(); toast("Déconnecté"); });
  const imp = $('#bkImp'); if (imp) imp.onclick = importData;
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { try { Backup.auto(); } catch (e) {} } });

/* ---------- Verlaufsbericht als PDF ---------- */
function reportSheet() {
  let range = 90;
  const draw = () => {
    sheet(`<div style="text-align:center"><span class="stepico" style="--c:var(--ind)">${ic('file-heart')}</span></div>
      <h2 class="sh" style="text-align:center;margin:10px 0 2px">Rapport d'évolution</h2>
      <p class="small mute" style="text-align:center;margin:0 0 12px">Un PDF avec tes entrées, à emporter, envoyer par mail ou imprimer.</p>
      <div class="section-title">Période</div>
      <div class="seg" style="grid-template-columns:repeat(4,minmax(0,1fr))">${[[28, "4 semaines"], [90, "3 mois"], [182, "6 mois"], [0, "Tout"]].map(r => `<button aria-pressed="${range === r[0]}" data-rr="${r[0]}">${r[1]}</button>`).join('')}</div>
      <div class="section-title">Contenu</div>
      ${[['rInj', "Injections et courbe du principe actif", true], ['rW', "Poids, masse grasse, muscles, tour de taille", true], ['rCi', "Ressenti, symptômes, pouls au repos", true], ['rFood', "Alimentation en moyenne", true], ['rSport', "Entraînement et course", true], ['rNotes', "Notes du check-in", false]].map(x => fieldHtml({id: x[0], l: x[1], type: 'toggle', v: x[2]})).join('')}
      ${gBox("Le rapport indique que les données sont saisies par toi-même et que le principe actif n'est pas autorisé. Ainsi, ton médecin peut tout bien interpréter.", 'var(--ind)', 'info')}
      <button class="btn" style="--c:var(--ind)" id="rGo">${ic('file-down')}Créer le PDF</button><button class="btn ghost" style="margin-top:10px" data-close>Annuler</button>`);
    document.querySelectorAll('[data-rr]').forEach(b => b.onclick = () => { range = +b.dataset.rr; document.querySelectorAll('[data-rr]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    $('#rGo').onclick = async () => {
      const opt = Object.fromEntries(['rInj', 'rW', 'rCi', 'rFood', 'rSport', 'rNotes'].map(k => [k, $('#f_' + k).checked]));
      const btn = $('#rGo'); btn.disabled = true; btn.textContent = "Création en cours …";
      try {
        const b64 = buildReport(range, opt);
        const ok = await saveB64(`OpenReta-rapport-${toDateInput(Date.now())}.pdf`, 'application/pdf', b64);
        if (sheetOpen()) closeSheet(); toast(ok ? "Rapport enregistré" : "Non enregistré");
      } catch (e) { console.error(e); toast("Le rapport n'a pas marché : " + e.message); btn.disabled = false; btn.textContent = "Créer le PDF"; }
    };
  };
  draw();
}
function buildReport(days, opt) {
  const {jsPDF} = window.jspdf, doc = new jsPDF({unit: 'mm', format: 'a4'});
  const W = 210, M = 16, CW = W - 2 * M, now = Date.now(), from = days ? dayStart(now - days * DAY) : Math.min(...[...D.inj, ...D.weights, ...D.foods, ...D.workouts, ...(D.checks || [])].map(x => x.d), now);
  const inR = x => x.d >= from && x.d <= now + DAY, p = D.profile || {};
  const IND = [97, 102, 245], TEAL = [22, 168, 150], ORA = [248, 131, 47], PRO = [236, 76, 106], INK = [23, 24, 44], MUTE = [106, 109, 134], LINE = [227, 229, 242];
  let y = 0, page = 1;
  const d = ts => new Date(ts).toLocaleDateString(LOC, {day: '2-digit', month: '2-digit', year: 'numeric'});
  const n = (v, k = 1) => v == null || v === '' || isNaN(v) ? '' : Number(v).toLocaleString(LOC, {maximumFractionDigits: k});
  const color = (c, what = 'text') => what === 'text' ? doc.setTextColor(...c) : what === 'fill' ? doc.setFillColor(...c) : doc.setDrawColor(...c);
  const footer = () => { doc.setFontSize(8); color(MUTE); doc.text(`Rapport OpenReta, ${p.name ? p.name + ', ' : ''}créé le ${d(now)}`, M, 290); doc.text(`Profil ${page}`, W - M, 290, {align: 'right'}); };
  const need = h => { if (y + h > 280) { footer(); doc.addPage(); page++; y = 18; } };
  const h1 = (t, c = IND) => { need(16); y += 4; color(c, 'fill'); doc.roundedRect(M, y - 4.5, 3, 6.5, 1, 1, 'F'); doc.setFont('helvetica', 'bold'); doc.setFontSize(13); color(INK); doc.text(t, M + 6, y + .5); y += 8; doc.setFont('helvetica', 'normal'); };
  const para = (t, size = 9.5, c = INK) => { doc.setFontSize(size); color(c); const lines = doc.splitTextToSize(t, CW); need(lines.length * size * .42 + 2); doc.text(lines, M, y); y += lines.length * size * .42 + 2; };
  const kv = items => { const cw = CW / items.length; need(16); items.forEach(([l, v], i) => { const x = M + i * cw; color([244, 245, 252], 'fill'); doc.roundedRect(x, y, cw - 3, 14, 2, 2, 'F'); doc.setFontSize(7.5); color(MUTE); doc.text(l, x + 3, y + 5); doc.setFont('helvetica', 'bold'); doc.setFontSize(11); color(INK); doc.text(String(v || '–'), x + 3, y + 11); doc.setFont('helvetica', 'normal'); }); y += 18; };
  const table = (head, rows, widths) => {
    const tw = widths.reduce((a, b) => a + b, 0), sc = CW / tw, ws = widths.map(w => w * sc);
    const row = (cells, bold, fill) => { need(7); if (fill) { color(fill, 'fill'); doc.rect(M, y - 4.2, CW, 6.2, 'F'); } doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(8.5); color(bold ? MUTE : INK); let x = M; cells.forEach((c, i) => { const t = doc.splitTextToSize(String(c ?? ''), ws[i] - 2)[0] || ''; doc.text(t, x + 1.5, y); x += ws[i]; }); y += 6.2; };
    row(head, true, [244, 245, 252]); rows.forEach((r, i) => row(r, false, i % 2 ? [250, 250, 254] : null)); doc.setFont('helvetica', 'normal'); y += 2;
  };
  const chart = (pts, c, label, opts = {}) => {
    if (pts.length < 2) return; need(48); const H = 36, x0 = M, x1 = M + CW, y0 = y, y1 = y + H;
    const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]); let mn = Math.min(...ys), mx = Math.max(...ys); if (opts.zero) mn = 0; const pad = (mx - mn) * .12 || 1; mn -= opts.zero ? 0 : pad; mx += pad;
    const X = v => x0 + (v - xs[0]) / ((xs[xs.length - 1] - xs[0]) || 1) * (x1 - x0), Y = v => y1 - (v - mn) / (mx - mn) * H;
    color(LINE, 'draw'); doc.setLineWidth(.2); for (let k = 0; k <= 3; k++) { const yy = y0 + H * k / 3; doc.line(x0, yy, x1, yy); doc.setFontSize(7); color(MUTE); doc.text(n(mx - (mx - mn) * k / 3, 1), x1 + 1, yy + 1); }
    color(c, 'draw'); doc.setLineWidth(.7);
    if (opts.bars) pts.forEach(q => { color(c, 'fill'); const bx = X(q[0]); doc.rect(bx - .9, Y(q[1]), 1.8, y1 - Y(q[1]), 'F'); });
    else { for (let k = 1; k < pts.length; k++) doc.line(X(pts[k - 1][0]), Y(pts[k - 1][1]), X(pts[k][0]), Y(pts[k][1])); color(c, 'fill'); pts.forEach(q => doc.circle(X(q[0]), Y(q[1]), .7, 'F')); }
    doc.setFontSize(7); color(MUTE); doc.text(d(xs[0]), x0, y1 + 4); doc.text(d(xs[xs.length - 1]), x1, y1 + 4, {align: 'right'}); doc.text(label, (x0 + x1) / 2, y1 + 4, {align: 'center'}); y = y1 + 9;
  };

  /* Kopf */
  color(IND, 'fill'); doc.rect(0, 0, W, 30, 'F'); color([168, 85, 247], 'fill'); doc.rect(0, 27, W, 3, 'F');
  doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(20); doc.text("Rapport d'évolution", M, 14);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.text(`${p.name ? p.name + ', ' : ''}Période ${d(from)} à ${d(now)}`, M, 22);
  y = 38;
  para("Données saisies par le patient dans l'appli OpenReta. Il ne s'agit pas de mesures réalisées en cabinet. Le principe actif rétatrutide n'est pas autorisé. Les quantités de principe actif dans le corps sont des estimations issues d'un modèle de calcul.", 8.5, MUTE);
  const lw = lastW(), a = age(), bmi = lw && p.height ? lw.kg / (p.height / 100) ** 2 : null;
  h1("Profil"); kv([["Âge", a ? `${a} ans` : ''], ["Sexe", p.sex === 'w' ? "femme" : "homme"], ["Taille", p.height ? `${p.height} cm` : ''], ["IMC actuel", bmi ? n(bmi) : '']]);

  if (opt.rInj) {
    const inj = D.inj.filter(inR);
    h1("Injections", IND);
    if (!inj.length) para("Aucune injection sur la période.", 9, MUTE);
    else {
      const wk = Math.max((now - from) / (7 * DAY), 1), ks = CMP_KEYS.filter(k => inj.some(i => cmpOf(i) === k)), multi = ks.length > 1;
      const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
      for (const k of ks) {
        const ik = inj.filter(i => cmpOf(i) === k), total = sum(ik, 'mg'), col = multi ? rgb(CMPS[k].c) : IND;
        if (multi || k !== 'reta') para(CMPS[k].n, 11, col);
        kv([["Nombre", ik.length], ["Total", `${n(total, 2)} mg`], ["Moyenne par semaine", `${n(total / wk, 2)} mg`], ["Dernière", d(ik[ik.length - 1].d)]]);
        chart(ik.map(i => [i.d, i.mg]), col, "Dose par injection (mg)", {bars: true, zero: true});
        if (hasCurve(k)) { const curve = []; for (let t = from; t <= now; t += Math.max(DAY / 2, (now - from) / 120)) curve.push([t, level(t, k)]); chart(curve, multi ? col : [157, 92, 240], "Quantité estimée dans le corps (mg)", {zero: true}); }
      }
      if (multi) table(["Date", "Heure", "Principe actif", "Dose", "unités", "Zone", "Note"], inj.slice().reverse().map(i => [d(i.d), ftime(i.d), CMPS[cmpOf(i)].s, `${n(i.mg, 2)} mg`, i.parts ? i.parts.map(x => n(x.units)).join(' + ') : i.units ? n(i.units) : '', siteLabel(i.site), i.note || '']), [20, 12, 14, 16, 14, 26, 36]);
      else table(["Date", "Heure", "Dose", "unités", "Zone", "Note"], inj.slice().reverse().map(i => [d(i.d), ftime(i.d), `${n(i.mg, 2)} mg`, i.parts ? i.parts.map(x => n(x.units)).join(' + ') : i.units ? n(i.units) : '', siteLabel(i.site), i.note || '']), [22, 14, 16, 16, 30, 40]);
    }
    const sk = D.skips.filter(x => (x.until || now) >= from && x.d <= now);
    if (sk.length) table(["Sautée ou pause", "Jusqu'au", "Raison", "Note"], sk.slice().reverse().map(x => [`${d(x.d)}, ${x.kind === 'pause' ? "Pause" : "Sautée"}`, x.until ? d(x.until) : x.kind === 'pause' ? 'offen' : '', skipReason(x.reason), x.note || '']), [44, 22, 32, 40]);
  }
  if (opt.rW) {
    const ws = D.weights.filter(inR);
    h1("Poids et corps", TEAL);
    if (!ws.length) para("Aucune mesure sur la période.", 9, MUTE);
    else {
      const f = ws[0], l = ws[ws.length - 1], wk = Math.max((l.d - f.d) / (7 * DAY), 1), ch = l.kg - f.kg;
      kv([["Début", `${n(f.kg)} kg`], ["Actuel", `${n(l.kg)} kg`], ["Variation", `${ch > 0 ? '+' : ''}${n(ch)} kg (${ch > 0 ? '+' : ''}${n(ch / f.kg * 100)} %)`], ["Par semaine", `${n(ch / wk, 2)} kg`]]);
      chart(ws.map(x => [x.d, x.kg]), TEAL, "Poids (kg)");
      if (ws.filter(x => x.bf).length >= 2) chart(ws.filter(x => x.bf).map(x => [x.d, x.bf]), ORA, "Masse grasse (%)");
      table(["Date", "Poids", "Masse grasse", "Muscles", "Abdos", "Hanches"], ws.slice().reverse().slice(0, 30).map(x => [d(x.d), `${n(x.kg)} kg`, x.bf ? `${n(x.bf)} %` : '', x.mu ? `${n(x.mu)} kg` : '', x.waist ? `${n(x.waist)} cm` : '', x.hip ? `${n(x.hip)} cm` : '']), [24, 20, 20, 20, 18, 18]);
    }
  }
  if (opt.rCi) {
    const cs = (D.checks || []).filter(inR);
    h1("Ressenti et symptômes", PRO);
    if (!cs.length) para("Aucun check-in sur la période.", 9, MUTE);
    else {
      const avg = k => { const v = cs.map(c => c[k]).filter(Boolean); return v.length ? n(sum(v.map(x => ({x})), 'x') / v.length) : '–'; };
      const rh = cs.filter(c => c.rhr);
      kv([["Check-ins", cs.length], ["Humeur (1 à 5)", avg('mood')], ["Énergie (1 à 5)", avg('energy')], ["Pouls au repos moyen", rh.length ? `${n(sum(rh, 'rhr') / rh.length, 0)} bpm` : '–']]);
      const fr = SYMS.map(([k, l]) => [l, cs.filter(c => c.sym?.[k]).length, cs.filter(c => c.sym?.[k] === 2).length]).filter(x => x[1]).sort((a2, b) => b[1] - a2[1]);
      if (fr.length) table(["Symptôme", "jours", "dont forts", "Part des check-ins"], fr.map(x => [x[0], x[1], x[2], `${n(x[1] / cs.length * 100, 0)} %`]), [40, 16, 20, 30]);
      else para("Aucun symptôme noté.", 9, MUTE);
      if (rh.length >= 2) chart(rh.map(c => [c.d, c.rhr]), PRO, "Pouls au repos (bpm)");
      if (opt.rNotes) { const notes = cs.filter(c => c.note); if (notes.length) table(["Date", "Note"], notes.slice().reverse().map(c => [d(c.d), c.note]), [22, 100]); }
    }
  }
  if (opt.rFood) {
    const fs = D.foods.filter(inR), fd = [...new Set(fs.map(x => dayKey(x.d)))];
    h1("Alimentation", ORA);
    if (!fd.length) para("Aucun repas sur la période.", 9, MUTE);
    else kv([["Jours avec entrées", fd.length], ["kcal par jour", n(sum(fs, 'kcal') / fd.length, 0)], ["Protéines par jour", `${n(sum(fs, 'p') / fd.length, 0)} g`], ["Lipides par jour", `${n(sum(fs, 'f') / fd.length, 0)} g`]]);
  }
  if (opt.rSport) {
    const wo = D.workouts.filter(inR), wk = Math.max((now - from) / (7 * DAY), 1);
    h1("Training", [157, 92, 240]);
    if (!wo.length) para("Aucun entraînement sur la période.", 9, MUTE);
    else {
      const kr = wo.filter(w => w.kind === 'kraft'), lf = wo.filter(w => w.kind === 'lauf'), ak = wo.filter(w => w.kind === 'akt');
      kv([["Séances de musculation", `${kr.length} (${n(kr.length / wk)} par semaine)`], ["Courses", `${lf.length}, ${n(sum(lf, 'km'))} km`], ["Autres", ak.length], ["Brûlé", `${n(wo.reduce((s2, w) => s2 + burned(w), 0), 0)} kcal`]]);
    }
  }
  footer();
  return doc.output('datauristring').split(',')[1];
}

/* ---------- Über OpenReta: Hinweise, Datenschutz, Lizenzen ---------- */
const APP_VERSION = '1.35';
function aboutSheet() {
  sheet(`<div style="display:flex;justify-content:center">${logoSVG(64)}</div>
    <h2 class="sh" style="text-align:center;margin:8px 0 0">OpenReta</h2><p class="small mute" style="text-align:center;margin:0 0 12px">Version ${APP_VERSION}. Gratuit, sans pub, par des utilisateurs pour des utilisateurs.</p>
    <div class="guide">
      <details open><summary>${tile('shield-alert', 'var(--pro)')}<div><b>Avertissement important</b><span>Pas un médicament, pas un conseil</span></div>${ic('chevron-down')}</summary><div class="gbody">${gList(["OpenReta est un outil privé pour prendre des notes. Ce n'est <b>pas un dispositif médical</b> et ne remplace pas un avis médical.", "L'appli ne donne <b>aucune recommandation de dose</b>. Les valeurs comme « quantité dans le corps » ou les calories sont des estimations.", "Le rétatrutide est <b>non autorisé</b>. L'utilisation se fait sous ta propre responsabilité. Parles-en à un médecin.", "Réservé aux adultes de 18 ans et plus.", "Aucune responsabilité n'est assumée pour des erreurs de calcul ou de contenu."], 'info', 'var(--pro)')}</div></details>
      <details><summary>${tile('lock', 'var(--teal)')}<div><b>Confidentialité</b><span>Tes données restent chez toi</span></div>${ic('chevron-down')}</summary><div class="gbody">${gList(["Toutes les entrées sont enregistrées <b>uniquement sur ton appareil</b>. Il n'y a pas de serveur OpenReta ni de compte.", "Sauvegarde cloud : si tu l'actives, l'appli place un fichier dans <b>ton</b> Google Drive ou iCloud Drive.", "IA (photo, chat) : uniquement si tu saisis ta propre clé API, le texte ou la photo partent directement chez Google (Gemini), OpenAI ou Anthropic (Claude). Avec l'offre gratuite de Gemini, Google peut utiliser les saisies pour améliorer ses produits.", "Recherche par code-barres : le numéro du produit est envoyé à Open Food Facts.", "Carte dans la section course : uniquement si tu l'actives, l'appli charge des images de OpenStreetMap pour la zone de ton parcours.", "Mises à jour (Android) : à l'ouverture, l'appli demande à GitHub s'il y a une nouvelle version, au maximum toutes les 30 minutes. Rien te concernant n'est transmis. Désactivable dans les réglages.", "Health Connect et Apple Health seulement si tu l'autorises.", "Supprimer : Réglages, tout en bas « Supprimer toutes les données »."], 'check', 'var(--teal)')}</div></details>
      <details><summary>${tile('github', 'var(--ind)')}<div><b>Open Source</b><span>Code ouvert, contributions bienvenues</span></div>${ic('chevron-down')}</summary><div class="gbody"><p class="small" style="margin:0 0 6px">Projet non commercial et sans but lucratif. Le code est ouvert sous GPL-3.0. Bugs, idées et traductions sont bienvenus sur GitHub.</p><p class="small" style="margin:0"><b>github.com/open-a25/OpenReta</b></p></div></details>
      <details><summary>${tile('book-open', 'var(--vio)')}<div><b>Licences</b><span>Logiciels libres utilisés</span></div>${ic('chevron-down')}</summary><div class="gbody">${gList(["<b>Lucide Icons</b>, licence ISC, copyright Lucide Contributors", "<b>Nunito</b> (police), SIL Open Font License 1.1, copyright The Nunito Project Authors", "<b>ZXing</b> (code-barres), Apache License 2.0", "<b>jsPDF</b> (PDF), licence MIT, copyright James Hall et yWorks GmbH", "<b>Open Food Facts</b> (données produits), Open Database License (ODbL)", "Contenus médicaux du guide débutant résumés à partir du Beginner’s Guide 2026 de la communauté r/Retatrutide et des études qui y sont citées (notamment TRIUMPH-1)."], 'check', 'var(--vio)')}</div></details>
    </div>
    <button class="btn" style="margin-top:10px" data-close>Terminé</button>`);
}


/* 18+ und Hinweis bestätigen, einmal */
function consentSheet(then) {
  sheet(`<div style="display:flex;justify-content:center">${logoSVG(64)}</div>
    <h2 class="sh" style="text-align:center;margin:10px 0 4px">Juste avant</h2>
    ${gList(["OpenReta est un journal pour prendre des notes, <b>pas un avis médical</b> et pas un dispositif médical.", "L'appli ne donne <b>aucune recommandation de dose</b>. Les calculs sont des estimations.", "Le rétatrutide n'est pas autorisé. L'utilisation se fait sous ta propre responsabilité, idéalement avec un suivi médical.", "Tes données restent sur ton appareil."], 'info', 'var(--ind)')}
    <label class="f" for="f_c18" style="margin-top:8px"><span>J'ai au moins <b>18 ans</b> et j'ai lu les avertissements.</span><input id="f_c18" type="checkbox" class="sw"></label>
    <button class="btn" style="--c:var(--teal)" id="c18Ok" disabled>${ic('check')}Compris</button>
    <button class="btn ghost" style="margin-top:10px" id="c18Info">${ic('info')}En savoir plus sur la confidentialité et les licences</button>`, {lock: true});
  $('#f_c18').onchange = () => { $('#c18Ok').disabled = !$('#f_c18').checked; };
  $('#c18Ok').onclick = () => { D.settings.consent = Date.now(); save(); closeSheet(); if (then) then(); };
  $('#c18Info').onclick = () => { aboutSheet(); const b = $('.sheet [data-close]'); if (b) b.onclick = e => { e.stopPropagation(); consentSheet(then); }; };
}

/* ---------- App-Update: Android-APK von GitHub installieren, Web-App (z. B. Safari-Homescreen) frisch laden ---------- */
const UPD_API = 'https://api.github.com/repos/open-a25/OpenReta/releases/latest';
const UPD_KEY = 'reta.upd';
const Upd = {
  web: () => !IS_APP && !WEB && /^https?:$/.test(location.protocol),
  supported() { return this.web() || (IS_APP && !IOS && typeof AndroidApp.updateInstall === 'function'); },
  st: (() => { try { return JSON.parse(localStorage.getItem('reta.upd') || '{}') || {}; } catch (e) { return {}; } })(),
  phase: '', pct: 0, err: '',
  keep() { try { localStorage.setItem(UPD_KEY, JSON.stringify(this.st)); } catch (e) {} },
  mine() { if (this.web()) return APP_VERSION; try { return AndroidApp.appVersion() || APP_VERSION; } catch (e) { return APP_VERSION; } },
  newer(a, b) { const x = String(a).replace(/^v/i, '').split('.').map(Number), y = String(b).replace(/^v/i, '').split('.').map(Number); for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d > 0; } return false; },
  avail() { return this.supported() && this.st.ver && this.st.url && this.newer(this.st.ver, this.mine()) ? this.st : null; },
  async check(force) {
    if (!this.supported() || (!force && D.settings.updCheck === false)) return null;
    if (!force && Date.now() - (this.st.at || 0) < (this.web() ? 10 : 30) * 60e3) return this.avail();
    if (this.web()) {
      /* Web-App: kleine Versionsdatei vom selben Server, am Cache vorbei */
      const res = await fetch('version.json?t=' + Date.now(), {cache: 'no-store'});
      if (!res.ok) { this.st.at = Date.now() - 5 * 60e3; this.keep(); throw new Error('HTTP ' + res.status); }
      const j = await res.json(), was = this.st.ver;
      this.st = {...this.st, at: Date.now(), ver: String(j.v || ''), url: 'web', size: 0, notes: String(j.notes || '').slice(0, 1500), page: ''};
      if (was !== this.st.ver) this.st.later = '';
      this.keep();
      return this.avail();
    }
    const res = await xfetch(UPD_API, {headers: {accept: 'application/vnd.github+json'}});
    if (!res.ok) { this.st.at = Date.now() - 20 * 60e3; this.keep(); throw new Error('HTTP ' + res.status); }
    const j = await res.json(), apk = (j.assets || []).find(a => /\.apk$/i.test(a.name || ''));
    const was = this.st.ver;
    this.st = {...this.st, at: Date.now(), ver: String(j.tag_name || '').replace(/^v/i, ''), url: apk ? apk.browser_download_url : '', size: apk ? apk.size : 0, notes: String(j.body || '').slice(0, 1500), page: j.html_url || ''};
    if (was !== this.st.ver) this.st.later = '';
    this.keep();
    return this.avail();
  },
};
function updBanner() {
  const u = Upd.avail();
  if (!u || (u.later === u.ver && Date.now() - (u.laterAt || 0) < 24 * 3600e3)) return '';
  return `<div class="gbox" style="--c:var(--teal);margin:0 0 12px">${ic('download')}<span><b>${fmtN("Mise à jour vers la version {n} disponible", esc(u.ver))}</b> Tes données sont conservées.<br><span class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button class="chip preset" style="--c:var(--teal)" id="updOpen">${ic('refresh-cw')}Mettre à jour</button><button class="chip preset" style="--c:var(--mute)" id="updLater">Plus tard</button></span></span></div>`;
}
/* Web-App neu laden: Seite und App-Datei frisch vom Server holen, dann neu starten. Daten im Browser bleiben. */
async function updWebGo(btn) {
  save(); if (btn) { btn.disabled = true; btn.innerHTML = ic('loader') + "Chargement …"; }
  const L = document.documentElement.lang || 'de', v = Upd.st.ver || APP_VERSION, base = location.href.split('#')[0].split('?')[0];
  await Promise.all([base, './', 'index.html', `app.${L}.js?v=${encodeURIComponent(v)}`, `app.${L}.js`].map(u => fetch(u, {cache: 'reload'}).catch(() => null)));
  try { localStorage.setItem('openreta.webv', v); } catch (e) {}
  location.reload();
}
function updBody() {
  const u = Upd.avail();
  if (Upd.web()) {
    if (!u) return `<p class="small mute">${Upd.err ? esc(Upd.err) : fmtN("Tu as la dernière version ({n}).", esc(Upd.mine()))}</p><button class="btn" data-close>Terminé</button><button class="btn ghost" style="--c:var(--teal);margin-top:10px" id="updWeb">${ic('rotate-ccw')}Recharger quand même</button>`;
    return `<p class="small mute" style="margin-top:0">${fmtN("Installée : {n}", esc(Upd.mine()))}. ${fmtN("Nouvelle : {n}", esc(u.ver))}.</p>
    ${u.notes ? `<details class="small" style="margin-bottom:12px"><summary><b>Nouveautés</b></summary><div style="white-space:pre-wrap;margin-top:6px">${esc(u.notes)}</div></details>` : ''}
    <button class="btn" style="--c:var(--teal)" id="updWeb">${ic('download')}Mettre à jour</button>
    <p class="small mute" style="margin-bottom:0">L'app se recharge. Tes données restent sur cet appareil.</p>`;
  }
  if (!u) return `<p class="small mute">${Upd.err ? esc(Upd.err) : fmtN("Tu as la dernière version ({n}).", esc(Upd.mine()))}</p><button class="btn" data-close>Terminé</button>`;
  const size = u.size ? ` (${fmt(u.size / 1048576, 1)} Mo)` : '';
  if (Upd.phase === 'load' || Upd.phase === 'install') return `<p><b>${Upd.phase === 'install' ? "Transmission à Android …" : "Téléchargement …"}</b></p>${bar(Math.max(Upd.pct, 0) / 100, 'var(--teal)')}<p class="small mute" style="margin-top:8px">${Upd.pct >= 0 ? Upd.pct + ' %' : ''} Garde l'appli ouverte en attendant.</p>`;
  if (Upd.phase === 'confirm') return `<div class="gbox" style="--c:var(--teal)">${ic('hand')}<span>Dans la fenêtre d'Android, touche « Mettre à jour » ou « Installer ». OpenReta se ferme ensuite un instant, rouvre simplement l'appli.</span></div><button class="btn ghost" style="margin-top:12px" id="updGo">${ic('rotate-ccw')}Réessayer</button>`;
  const allowed = (() => { try { return AndroidApp.updateCanInstall(); } catch (e) { return true; } })();
  return `<p class="small mute" style="margin-top:0">${fmtN("Installée : {n}", esc(Upd.mine()))}. ${fmtN("Nouvelle : {n}", esc(u.ver))}${size}.</p>
    ${Upd.phase === 'fail' ? `<div class="gbox" style="--c:var(--pro);margin-bottom:12px">${ic('triangle-alert')}<span>${esc(Upd.err)}</span></div>` : ''}
    ${u.notes ? `<details class="small" style="margin-bottom:12px"><summary><b>Nouveautés</b></summary><div style="white-space:pre-wrap;margin-top:6px">${esc(u.notes)}</div></details>` : ''}
    ${allowed ? '' : `<div class="gbox" style="--c:var(--ora);margin-bottom:12px">${ic('shield-check')}<span>Android demande une fois si OpenReta peut installer des mises à jour. Touche <b>Autoriser</b>, schalte <b>Autoriser cette source</b> puis reviens ici.</span></div><button class="btn ghost" style="--c:var(--ora);margin-bottom:10px" id="updAllow">${ic('settings')}Autoriser</button>`}
    <button class="btn" style="--c:var(--teal)" id="updGo" ${allowed ? '' : 'disabled'}>${ic('download')}Télécharger et installer</button>
    <p class="small mute" style="margin-bottom:0">Le fichier vient directement de GitHub. Android ne l'installe que s'il est signé par le même développeur que ton appli. Tes données sont conservées, mais une sauvegarde avant ne fait pas de mal.</p>`;
}
function updSheet() {
  sheet(`<h2 class="sh">${ic('refresh-cw')}Mise à jour de l'appli</h2><div id="updBox">${updBody()}</div>`);
  updWire();
}
function updRefresh() { const b = $('#updBox'); if (!b) return; b.innerHTML = updBody(); icons(); updWire(); }
function updWire() {
  const w = $('#updWeb'); if (w) w.onclick = () => updWebGo(w);
  const a = $('#updAllow'); if (a) a.onclick = () => AndroidApp.updateOpenSettings();
  const g = $('#updGo'); if (g) g.onclick = () => { save(); Upd.phase = 'load'; Upd.pct = 0; Upd.err = ''; updRefresh(); AndroidApp.updateInstall(Upd.avail().url); };
}
window.__upd = (what, v) => {
  if (what === 'progress') { Upd.phase = 'load'; Upd.pct = v; }
  else if (what === 'install') { Upd.phase = 'install'; Upd.pct = 100; }
  else if (what === 'confirm') Upd.phase = 'confirm';
  else if (what === 'done') { Upd.phase = ''; toast("Mise à jour installée"); }
  else if (what === 'fail') { Upd.phase = 'fail'; Upd.err = {net: "Échec du téléchargement. Vérifie ta connexion internet et réessaie.", aborted: "Mise à jour annulée. Tu peux la relancer à tout moment.", sign: "Android a refusé la mise à jour car la signature ne correspond pas. Dans ce cas, télécharge une fois l'APK sur GitHub et installe-la à la main.", url: "L'adresse de téléchargement n'est pas valide.", start: "La fenêtre d'installation d'Android n'a pas pu s'ouvrir."}[v] || "Android n'a pas pu installer la mise à jour. Si besoin, télécharge l'APK sur GitHub et installe-la à la main."; }
  updRefresh();
};
async function updAuto(force) {
  try { const had = !!Upd.avail(); const u = await Upd.check(force); if (!!u !== had && !sheetOpen()) render(); return u; }
  catch (e) { if (force) Upd.err = "Pas de connexion à GitHub. Réessaie plus tard."; return null; }
}
document.addEventListener('click', e => {
  const t = e.target.closest('#updOpen,#updLater,#updCheckNow');
  if (!t) return;
  if (t.id === 'updOpen') updSheet();
  if (t.id === 'updLater') { Upd.st.later = Upd.st.ver; Upd.st.laterAt = Date.now(); Upd.keep(); render(); }
  if (t.id === 'updCheckNow') { t.disabled = true; Upd.err = ''; updAuto(true).then(() => { t.disabled = false; updSheet(); }); }
});

/* ---------- Daten sichern und wiederherstellen: ein Ort, wenige Tipps ---------- */
/* Immer derselbe Name, damit Drive, iCloud oder Dateien die alte Sicherung ersetzen statt neue anzuhäufen */
const bkName = () => "OpenReta-sauvegarde.json";
const bkWithPhotos = () => D.settings.bkPhotos !== false && (fullData().photos || []).length > 0;
const bkCounts = x => [[(x.inj || []).length, "{n} injection", "{n} injections"], [(x.foods || []).length, "{n} repas", "{n} repas"], [(x.weights || []).length, "{n} mesure", "{n} mesures"], [(x.workouts || []).length, "{n} séance", "{n} séances"], [(x.vials || []).length, "{n} flacon", "{n} flacons"], [x.photosData ? Object.keys(x.photosData).length : (x.photos || []).length, "{n} photo", "{n} photos"]].filter(c => c[0]);
const bkCountText = x => bkCounts(x).map(([n, one, many]) => fmtN(n === 1 ? one : many, n)).join(', ') || "Pas encore d'entrées";
const bkAgo = t => Math.floor((dayStart(Date.now()) - dayStart(t)) / DAY);
const bkWhen = (t, pre) => { const d = bkAgo(t); return d <= 0 ? (pre === 'z' ? "Dernière sauvegarde aujourd'hui" : "Dernière sauvegarde aujourd'hui") : d === 1 ? (pre === 'z' ? "Dernière sauvegarde hier" : "Dernière sauvegarde hier") : fmtN(pre === 'z' ? "Dernière sauvegarde {n}" : "Dernière sauvegarde {n}", fmtN("il y a {n} jours", d)); };
async function bkPayload(withPhotos) {
  const out = {...fullData(), session: null, _app: 'OpenReta', _saved: Date.now(), _ver: APP_VERSION};
  if (withPhotos) {
    const pd = {};
    for (const p of out.photos || []) { let u = await Photos.get(p.id).catch(() => null); if (u && !u.startsWith('data:')) u = await fetch(u).then(r => r.blob()).then(blobToDataUrl).catch(() => null); if (u) pd[p.id] = u; }
    if (Object.keys(pd).length) out.photosData = pd;
  }
  return JSON.stringify(out);
}
/* Über das Teilen-Menü weitergeben: Android mit „In Drive speichern“, iPhone mit „In Dateien sichern“ (iCloud) */
async function shareText(name, text) {
  if (IS_APP && typeof AndroidApp.shareFile === 'function') return new Promise(r => { window.__onShared = ok => r(!!ok); AndroidApp.shareFile(name, 'application/json', text); });
  try { const f = new File([text], name, {type: 'application/json'}); if (navigator.canShare && navigator.canShare({files: [f]})) { await navigator.share({files: [f], title: name}); return true; } } catch (e) { if (e && e.name === 'AbortError') return null; }
  return Native.save(name, 'application/json', text);
}
const bkMark = () => { D.settings.bkLast = Date.now(); D.settings.bkSnooze = 0; save(); };
function dataSheet() {
  const nPh = fullData().photos?.length || 0, last = D.settings.bkLast, old = !last || Date.now() - last > 7 * DAY;
  const cloud = IOS ? 'iCloud' : IS_APP ? 'Google Drive' : 'Cloud';
  const auto = Backup.supported() ? Backup.status() : null;
  let undo = null; try { undo = JSON.parse(localStorage.getItem('reta.undo') || 'null'); } catch (e) {}
  sheet(`<h2 class="sh">${ic('shield-check')}Sauvegarder mes données</h2>
    <div class="bkstat" style="--c:${old ? 'var(--ora)' : 'var(--teal)'}">${ic(old ? 'triangle-alert' : 'circle-check')}<div><b>${last ? bkWhen(last, 'z') : "Jamais sauvegardé"}</b><div class="small mute">${esc(bkCountText(fullData()))}</div></div></div>
    <div class="section-title">Sauvegarder</div>
    ${auto ? (auto.linked
      ? `<button class="bkbig" id="bkNow" style="--c:var(--teal)"><span class="stepico" style="--c:var(--teal)">${ic('cloud-upload')}</span><div><b>Sauvegarder maintenant</b><span>${esc(auto.name || Backup.where())}. Toujours le même fichier : il est écrasé à chaque fois et tenu à jour quand tu fermes l'appli.</span></div>${ic('chevron-right')}</button>`
      : `<button class="bkbig" id="bkSetup" style="--c:var(--ind)"><span class="stepico" style="--c:var(--ind)">${ic('cloud-upload')}</span><div><b>Configurer la sauvegarde</b><span>Choisis un endroit une seule fois, par exemple Google Drive ou Téléchargements. Ensuite, l'appli écrase toujours le même fichier et le tient à jour quand tu la fermes.</span></div>${ic('chevron-right')}</button>`)
    : `<button class="bkbig" id="bkShare" style="--c:var(--ind)"><span class="stepico" style="--c:var(--ind)">${ic('cloud-upload')}</span><div><b>${fmtN("Enregistrer dans {n}", cloud)}</b><span>${IOS ? "Dans le menu de partage, choisis « Enregistrer dans Fichiers » puis iCloud Drive." : IS_APP ? "Dans le menu de partage, touche « Drive » et enregistre. Ça marche aussi avec Dropbox, un e-mail ou WhatsApp à toi-même." : "Ouvre le menu de partage de ton appareil."}</span></div>${ic('chevron-right')}</button>
    <button class="bkbig" id="bkLocal" style="--c:var(--teal)"><span class="stepico" style="--c:var(--teal)">${ic('smartphone')}</span><div><b>Enregistrer sur le téléphone</b><span>En fichier, par exemple dans le dossier « Téléchargements ».</span></div>${ic('chevron-right')}</button>`}
    ${nPh ? `<label class="f" for="bkPh">${fmtN("Inclure les photos ({n})", nPh)}<input id="bkPh" type="checkbox" class="sw" ${D.settings.bkPhotos !== false ? 'checked' : ''}></label>` : ''}
    ${auto && auto.linked ? `<button class="bkrow" id="bkMove">${ic('folder-cog')}<span>Choisir un autre emplacement</span>${ic('chevron-right')}</button>` : ''}
    ${auto ? `<button class="bkrow" id="bkShare">${ic('send')}<span>Envoyer une copie (e-mail, WhatsApp)</span>${ic('chevron-right')}</button>` : ''}
    ${auto && auto.linked ? `<button class="bkrow" id="bkOff">${ic('cloud-off')}<span>Déconnecter</span>${ic('chevron-right')}</button>` : ''}
    <div class="section-title">Restaurer</div>
    <div id="bkRestoreBox"><button class="btn" style="--c:var(--fat)" id="bkLoad">${ic('folder-open')}Charger une sauvegarde</button>
    <p class="small mute" style="margin:6px 2px 0">Choisis le fichier dans Drive, iCloud, Téléchargements ou un e-mail. Tu vois avant ce qu'il contient.</p></div>
    ${undo ? `<button class="btn ghost" style="--c:var(--mute);margin-top:10px" id="bkUndo">${ic('undo-2')}${fmtN("Annuler le chargement (état du {n})", `${fdate(undo.at)}, ${ftime(undo.at)}`)}</button>` : ''}
    <div class="section-title">Plus</div>
    <button class="bkrow" id="bkCsv">${ic('table')}<span>Tableau pour Excel (CSV)</span>${ic('chevron-right')}</button>
    <button class="btn ghost" style="margin-top:12px" data-close>Terminé</button>`);
  const withPh = () => !!$('#bkPh')?.checked;
  const ph = $('#bkPh'); if (ph) ph.onchange = () => { D.settings.bkPhotos = ph.checked; save(); };
  const bkLinkNow = async () => { if (withPh()) toast("Récupération des photos …"); const j = await bkPayload(withPh()); window.__backupLinked = (ok, name) => { if (ok) { D.settings.bkHash = Backup.hash(); bkMark(); toast(fmtN("Connecté à {n}", name || Backup.where())); Native.vibrate(40); } else toast("Non enregistré"); if (sheetOpen()) dataSheet(); }; AndroidApp.backupLink(bkName(), j); };
  const setup = $('#bkSetup'); if (setup) setup.onclick = bkLinkNow;
  const mv = $('#bkMove'); if (mv) mv.onclick = bkLinkNow;
  const nw = $('#bkNow'); if (nw) nw.onclick = async () => { if (withPh()) toast("Récupération des photos …"); if (await Backup.write(true)) { toast("Sauvegardé"); Native.vibrate(30); dataSheet(); } };
  const off = $('#bkOff'); if (off) off.onclick = () => confirmSheet("Déconnecter ? Le fichier dans le cloud reste, mais n'est plus mis à jour.", "Déconnecter", () => { AndroidApp.backupUnlink(); toast("Déconnecté"); dataSheet(); });
  $('#bkShare').onclick = async () => { if (withPh()) toast("Récupération des photos …"); const ok = await shareText(bkName(), await bkPayload(withPh())); if (ok) { bkMark(); toast("Sauvegarde transmise. Enregistre-la dans le menu."); dataSheet(); } else if (ok === false) toast("Le partage n'a pas marché. Essaie « Enregistrer sur le téléphone »."); };
  const loc = $('#bkLocal'); if (loc) loc.onclick = async () => { if (withPh()) toast("Récupération des photos …"); const ok = await Native.save(bkName(), 'application/json', await bkPayload(withPh())); if (ok) { bkMark(); toast("Sauvegarde enregistrée"); dataSheet(); } else toast("Non enregistré"); };
  $('#bkLoad').onclick = () => restorePick($('#bkRestoreBox'));
  const u = $('#bkUndo'); if (u) u.onclick = () => confirmSheet("Revenir à l'état d'avant le chargement ?", "Revenir", () => { try { applyBackup(JSON.parse(undo.json), false); localStorage.removeItem('reta.undo'); toast("Ancien état rétabli"); } catch (e) { toast("Ça n'a pas marché."); } }, 'var(--teal)');
  $('#bkCsv').onclick = exportCsv;
}
/* Datei wählen, Inhalt zeigen, dann mit einem Tipp übernehmen */
async function restorePick(box) {
  const text = await Native.open(); if (!text) return;
  let x; try { x = JSON.parse(text); } catch (e) { toast("Ce n'est pas une sauvegarde valide."); return; }
  if (!x || typeof x !== 'object' || !('inj' in x || 'weights' in x || 'foods' in x)) { toast("Ce n'est pas une sauvegarde de cette appli."); return; }
  const when = x._saved || Math.max(0, ...['inj', 'foods', 'weights', 'checks'].flatMap(k => (x[k] || []).map(i => i.d || 0)));
  const target = box || (() => { sheet(`<h2 class="sh">${ic('folder-open')}Charger une sauvegarde</h2><div id="bkRestoreBox"></div><button class="btn ghost" style="margin-top:10px" id="bkCancel">Annuler</button>`, {lock: !D.profile}); $('#bkCancel').onclick = () => { closeSheet(); if (!D.profile) onboarding(); }; return $('#bkRestoreBox'); })();
  const hasData = D.inj.length + D.foods.length + D.weights.length + (HIDDEN.inj || []).length > 0;
  target.innerHTML = `<div class="bkprev">${ic('file-check')}<div><b>${when ? fmtN("Sauvegarde du {n}", `${fdate(when)}, ${ftime(when)}`) : "Sauvegarde"}</b><div class="small mute">${esc(bkCountText(x))}</div></div></div>
    ${hasData ? `<p class="small mute" style="margin:8px 2px">Remplace les données de ce téléphone. L'état actuel est mis de côté avant, tu peux donc annuler le chargement.</p>` : ''}
    <button class="btn" style="--c:var(--teal)" id="bkApply">${ic('check')}Restaurer maintenant</button>`;
  icons();
  $('#bkApply').onclick = () => { applyBackup(x, hasData); closeSheet(); toast("Sauvegarde chargée"); };
}
async function applyBackup(x, keepUndo) {
  if (keepUndo) { try { localStorage.setItem('reta.undo', JSON.stringify({at: Date.now(), json: JSON.stringify({...fullData(), session: null})})); } catch (e) { try { localStorage.removeItem('reta.undo'); } catch (e2) {} } }
  const pd = x.photosData; delete x.photosData;
  D = normalize(x); splitPersons(); regCustomCmps(); D.session = null; reminderKey = ''; planCache = {}; customCache = {};
  if (D.settings.units) { try { localStorage.setItem(UNITS_KEY, D.settings.units); } catch (e) {} unitWatch(); }
  if (pd) { for (const [id, url] of Object.entries(pd)) { try { const extra = await Photos.save(id, url); const meta = [...(D.photos || []), ...(HIDDEN.photos || [])].find(p => p.id === id); if (meta) { delete meta.asset; Object.assign(meta, extra || {}); } photoCache[id] = Promise.resolve(url); } catch (e) {} } }
  commit();
}
/* Kleine Erinnerung auf der Übersicht, wenn lange nicht gesichert wurde */
function bkNudge() {
  const n = D.inj.length + D.foods.length + D.weights.length;
  if (n < 10 || (Backup.supported() && Backup.status().linked)) return '';
  const last = D.settings.bkLast || 0;
  if (Date.now() - last < 7 * DAY || Date.now() - (D.settings.bkSnooze || 0) < 3 * DAY) return '';
  return `<div class="gbox" style="--c:var(--fat);margin:0 0 12px">${ic('shield-alert')}<span><b>${last ? bkWhen(last, 'l') : "Tes données ne sont pas encore sauvegardées"}</b> Tout est uniquement sur ce téléphone. Une sauvegarde prend deux touches.<br><span class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button class="chip preset" style="--c:var(--fat)" id="bkNudgeGo">${ic('cloud-upload')}Sauvegarder maintenant</button><button class="chip preset" style="--c:var(--mute)" id="bkNudgeLater">Plus tard</button></span></span></div>`;
}
document.addEventListener('click', e => {
  const t = e.target.closest('#bkNudgeGo,#bkNudgeLater,#openData'); if (!t) return;
  if (t.id === 'bkNudgeLater') { D.settings.bkSnooze = Date.now(); save(); render(); } else dataSheet();
});

/* ---------- Personen: mehrere Menschen auf einem Handy, gemeinsame Vials ---------- */
const pInitial = name => (String(name || '?').trim()[0] || '?').toUpperCase();
const pAvatar = (id, size = 30) => `<span class="pav" style="--c:${pColor(id)};width:${size}px;height:${size}px;font-size:${Math.round(size * .45)}px">${esc(pInitial(pName(id)))}</span>`;
/* Erste Person anlegen, sobald es eine zweite gibt */
function ensureMe() {
  if (!D.people.length) D.people.push({id: 'me', name: D.profile?.name || "Personne 1", color: PCOLS[0]});
}
function personBar() {
  if (!multiP()) return '';
  return `<button class="pbar" id="pSwitch" aria-label="${esc(fmtN("Changer de personne, active : {n}", pName()))}">${pAvatar(pid(), 26)}<b>${esc(pName())}</b><span class="small mute">${ic('arrow-left-right')}Changer</span></button>`;
}
function switchSheet() {
  sheet(`<h2 class="sh">${ic('users')}C'est à qui ?</h2>
    <div class="plist">${D.people.map((x, i) => `<button class="pitem" data-pto="${x.id}" aria-pressed="${x.id === pid()}" style="animation-delay:${i * 50}ms">${pAvatar(x.id, 42)}<div style="flex:1;text-align:left"><b>${esc(x.name)}</b><div class="small mute">${x.id === pid() ? "Actif" : personLine(x.id)}</div></div>${x.id === pid() ? ic('check', 'var(--teal)') : ic('chevron-right', 'var(--mute)')}</button>`).join('')}</div>
    <button class="btn ghost" style="margin-top:6px" id="pManage">${ic('user-cog')}Gérer les personnes</button>`);
  document.querySelectorAll('[data-pto]').forEach(b => b.onclick = () => { const id = b.dataset.pto; closeSheet(); if (id !== pid()) { setPerson(id); commit(); toast(fmtN("Active maintenant : {n}", pName())); } });
  $('#pManage').onclick = () => peopleSheet();
}
/* Kurze Zeile: letzte Spritze der Person */
function personLine(id) {
  return withPerson(id, () => { const l = lastInj(); return l ? `${fmtN("Dernière {n}", fdate(l.d))}, ${fmt(l.mg, 2)} mg` : "Pas encore d'injection"; });
}
function peopleSheet() {
  const one = !multiP();
  sheet(`<h2 class="sh">${ic('users')}Personnes</h2>
    <p class="small mute" style="margin-top:0">Quelqu'un d'autre en prend aussi, par exemple du même flacon ? Chaque personne a ses propres injections, son niveau, son poids, ses repas, son entraînement et ses zones d'injection. Les flacons, les stylos et le calculateur sont partagés, chaque dose est déduite du même flacon.</p>
    ${one ? '' : `<div class="plist">${D.people.map(x => `<div class="pitem" style="cursor:default">${pAvatar(x.id, 38)}<div style="flex:1;min-width:0"><b>${esc(x.name)}</b>${x.id === pid() ? " <span class=\"chip\" style=\"--c:var(--teal)\">Actif</span>" : ''}<div class="small mute">${personLine(x.id)}</div></div><button class="iconbtn" data-pedit="${x.id}" aria-label="${esc(fmtN("Modifier {n}", x.name))}">${ic('pencil')}</button></div>`).join('')}</div>`}
    <button class="btn" style="--c:var(--teal);margin-top:8px" id="pAdd">${ic('user-plus')}Ajouter une personne</button>
    <p class="small mute" style="margin-bottom:0">${ic('info')} Health Connect, Apple Health et les pas ne concernent que la première personne, car ils viennent du téléphone.</p>`);
  $('#pAdd').onclick = addPersonSheet;
  document.querySelectorAll('[data-pedit]').forEach(b => b.onclick = () => editPersonSheet(b.dataset.pedit));
}
function addPersonSheet() {
  ensureMe();
  const n = (D.people.length || 1) + 1, free = PCOLS.find(c => !D.people.some(x => x.color === c)) || PCOLS[n % PCOLS.length];
  formSheet({title: "Ajouter une personne", col: 'var(--teal)', saveLabel: "Créer et changer", top: `<p class="small mute" style="margin-top:0">Quelques infos pour que les objectifs et les valeurs de départ correspondent. Tout reste sur ce téléphone.</p>`,
    fields: [{id: 'nm', l: "Nom", type: 'text', v: `Person ${n}`, ph: `Person ${n}`}, {id: 'by', l: "Année de naissance", ph: "p. ex. 1994"}, {id: 'sex', l: "Sexe", type: 'select', v: 'w', options: [['m', "Homme"], ['w', "Femme"]]}, {id: 'h', l: "Taille", u: 'cm', ph: '170'}, {id: 'kg', l: "Poids", u: 'kg', ph: '80'}],
    onSave: v => {
      if (D.session) { toast("Termine d'abord la séance en cours."); return false; }
      ensureMe();
      const id = 'p' + uid().slice(0, 8), name = (v.nm || '').trim().slice(0, 24) || `Person ${n}`;
      D.people.push({id, name, color: free});
      setPerson(id);
      D.profile = {name, birthYear: v.by || 0, sex: v.sex, height: v.h || 0, goalKg: 0};
      if (v.kg) { D.weights.push({id: uid(), d: Date.now(), kg: v.kg}); const sg = suggestGoals(v.kg, v.h, age(), v.sex); D.goals.kcal = sg.kcal; D.goals.p = sg.p; }
      setTimeout(() => toast(fmtN("Active maintenant : {n}", name)), 50);
    }});
}
function editPersonSheet(id) {
  const x = personOf(id); if (!x) return;
  let col = x.color;
  formSheet({title: "Modifier la personne", col: 'var(--ind)', fields: [{id: 'nm', l: "Nom", type: 'text', v: x.name}, {type: 'html', html: `<div class="section-title">Couleur</div><div class="pcols">${PCOLS.map(c => `<button type="button" data-pcol="${c}" style="--c:${c}" aria-pressed="${c === col}" aria-label="${c}"></button>`).join('')}</div>`}],
    onSave: v => { x.name = (v.nm || '').trim().slice(0, 24) || x.name; x.color = col; if (id === pid() && D.profile) D.profile.name = x.name; else if (x.main?.profile) x.main.profile.name = x.name; },
    onDelete: D.people.length > 1 && id !== pid() ? () => deletePerson(id) : null});
  document.querySelectorAll('[data-pcol]').forEach(b => b.onclick = () => { col = b.dataset.pcol; document.querySelectorAll('[data-pcol]').forEach(y => y.setAttribute('aria-pressed', y.dataset.pcol === col)); });
  if (id === pid() && D.people.length > 1) { const p = document.createElement('p'); p.className = 'small mute'; p.textContent = "La personne active ne peut pas être supprimée. Change d'abord pour quelqu'un d'autre."; $('#saveF')?.after(p); }
}
function deletePerson(id) {
  for (const k of PLISTS) { if (k === 'photos') for (const ph of (HIDDEN.photos || []).filter(it => whoOf(it) === id)) Photos.del(ph.id); HIDDEN[k] = (HIDDEN[k] || []).filter(it => whoOf(it) !== id); }
  D.people = D.people.filter(x => x.id !== id);
  if (D.people.length === 1 && D.people[0].id === 'me') D.people = [];
  reminderKey = '';
  toast("Personne et ses entrées supprimées");
}
document.addEventListener('click', e => {
  const t = e.target.closest('#pSwitch,#openPeople'); if (!t) return;
  if (t.id === 'pSwitch') switchSheet(); else peopleSheet();
});
/* Nur für automatische Tests (Flag wird nur im Testlauf gesetzt) */
if (window.__noCheckin === 1 && window.__testHook) window.__T = f => f({D, HIDDEN, vialLeft, withPerson, nextDue, pid});


/* ---------- Steuerung ---------- */
const TABS = [['home', "Aperçu", 'layout-grid'], ['inj', "Injection", 'syringe'], ['train', "Training", 'dumbbell'], ['body', "Corps", 'scale'], ['food', "Alimentation", 'utensils']];
function icons() { try { window.lucide && lucide.createIcons(); } catch (e) {} }
/* Zurück aus einer anderen App (z. B. KI): Safari zeigt die Seite manchmal weiß, weil Karten mit content-visibility
   nicht neu gezeichnet werden. Dann alles sichtbar schalten, neu zeichnen und bei leerer Seite neu laden. */
const IOSWEB = !IS_APP && (/iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
if (IOSWEB) document.documentElement.classList.add('nocv');
function wakeUp() {
  const scr = $('#screen');
  if (!scr) { location.reload(); return; }
  document.documentElement.classList.add('nocv');
  U.tabCache = {}; U.reuse = false;
  try { render(); } catch (e) { console.error(e); }
  if (!IOSWEB) setTimeout(() => document.documentElement.classList.remove('nocv'), 400);
}
window.addEventListener('pageshow', e => { if (e.persisted) wakeUp(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') setTimeout(wakeUp, 60); });
function render() {
  tabBar();
  const scr = $('#screen'), top = scr.scrollTop;
  const build = () => {
    let html;
    try { html = WEB && (Cloud.state === 'loading' || Cloud.state === 'slow') ? cloudBanner() : cloudBanner() + (D.session ? '' : personBar() + (U.tab === 'home' ? updBanner() + bkNudge() : '')) + (D.session ? sessionView() : {home, inj, train, body, food}[U.tab]()); }
    catch (e) { console.error(e); html = `<section class="card"><b>Quelque chose s'est mal passé ici.</b><p class="small mute">${esc(e.message)}</p></section>`; }
    return html;
  };
  /* Karten außerhalb des Bildschirms rechnet der Browser erst, wenn man hinscrollt (content-visibility).
     Damit beim Neuzeichnen nichts springt, merkt sich die App die echte Höhe jeder Karte pro Bereich. */
  const key = D.session ? 'session' : U.tab, HS = U.cardH || (U.cardH = {}), TC = U.tabCache || (U.tabCache = {});
  if (U.lastKey === key && scr.children.length) HS[key] = [...scr.children].map(c => Math.round(c.getBoundingClientRect().height));
  /* Beim Tabwechsel wird die alte Ansicht beiseitegelegt. Hat sich seither nichts geändert, kommt sie beim Zurückwechseln
     sofort wieder, ohne alles neu zu bauen. Nach jeder Änderung oder spätestens nach einer Minute wird neu gezeichnet. */
  if (U.lastKey && U.lastKey !== key && U.lastKey !== 'session' && scr.firstChild) {
    const f = document.createDocumentFragment(); while (scr.firstChild) f.appendChild(scr.firstChild);
    TC[U.lastKey] = {f, v: U.dver, t: Date.now(), lang: LANG};
  }
  const c = U.reuse && TC[key], ok = c && c.v === U.dver && Date.now() - c.t < 60e3 && c.lang === LANG;
  U.reuse = false;
  if (ok) { scr.textContent = ''; scr.appendChild(c.f); delete TC[key]; } else scr.innerHTML = build();
  const hs = HS[key]; if (hs) [...scr.children].forEach((c, i) => { if (hs[i] > 0) c.style.containIntrinsicSize = `auto ${hs[i]}px`; });
  U.lastKey = key;
  scr.scrollTop = top;
  restBar();
  icons();
  hydratePhotos(scr);
}
/* Tab-Leiste nur einmal bauen. Danach wandert nur die farbige Markierung weich zum aktiven Tab. */
function tabBar() {
  const tb = $('#tabbar'), sig = TABS.map(t => t[1]).join('|');
  if (tb.dataset.sig !== sig) {
    tb.innerHTML = `<span class="tabpill" aria-hidden="true"></span>` + TABS.map(t => `<button data-tab="${t[0]}">${ic(t[2])}<span>${t[1]}</span></button>`).join('');
    tb.dataset.sig = sig; tb.classList.add('nopill');
    requestAnimationFrame(() => requestAnimationFrame(() => tb.classList.remove('nopill')));
  }
  tb.style.display = D.session ? 'none' : '';
  const i = TABS.findIndex(t => t[0] === U.tab);
  tb.querySelectorAll('button[data-tab]').forEach(b => b.setAttribute('aria-current', String(b.dataset.tab === U.tab && !D.session)));
  tb.style.setProperty('--ti', Math.max(i, 0));
}
const REDUCED = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
function restBar() {
  const old = $('#restbar');
  /* Balken nicht bei jedem Neuzeichnen ersetzen, sonst geht ein Tipp verloren, der gerade läuft (z. B. wenn ein Eingabefeld beim Tippen den Fokus verliert) */
  if (old && D.session?.rest) { tick(); return; }
  if (old) old.remove();
  if (!D.session?.rest) return;
  const div = document.createElement('div');
  div.className = 'rest'; div.id = 'restbar';
  div.innerHTML = `<span class="ico" style="background:var(--ind)">${ic('timer')}</span><div style="flex:1"><div class="small mute" id="restLabel">Pause</div><div class="t" id="restT">0:00</div></div><button style="background:var(--soft)" id="rest30">+30 s</button><button style="background:var(--ind);color:#fff" id="restSkip">Suivant</button>`;
  /* Eigene Handler direkt am Balken: auf dem iPhone kam der Tipp über die Seite nicht immer an */
  const act = (e, id) => { e.preventDefault(); e.stopPropagation(); if (!D.session) return; if (id === 'rest30') { setRest(Math.max(D.session.rest || 0, Date.now()) + 30000); tick(); toast('+30 s'); } else { setRest(null); const o = $('#restbar'); if (o) o.remove(); } };
  for (const id of ['rest30', 'restSkip']) { const b = div.querySelector('#' + id); b.addEventListener('click', e => act(e, id)); }
  document.body.appendChild(div);
  tick();
}
function setRest(end) {
  D.session.rest = end; D.session.restBuzz = false;
  if (end) Native.schedule(2, end, "Repos terminé", "On passe à la série suivante."); else Native.cancel(2);
  save();
}
function tick() {
  const s = D.session; if (!s) return;
  const c = $('#clock'); if (c) { const sec = Math.floor((Date.now() - s.start) / 1000), h = Math.floor(sec / 3600); c.textContent = `${h ? h + ':' : ''}${pad2(Math.floor(sec / 60) % 60)}:${pad2(sec % 60)}`; }
  if (s.rest) {
    const left = Math.max(Math.ceil((s.rest - Date.now()) / 1000), 0), t = $('#restT'), l = $('#restLabel');
    if (t) t.textContent = left ? `${Math.floor(left / 60)}:${pad2(left % 60)}` : "Série suivante";
    if (l) l.textContent = left ? "Pause" : "Repos terminé";
    if (!left && !s.restBuzz) { s.restBuzz = true; Native.vibrate(400); }
  }
}

document.addEventListener('click', e => { if (e.target.closest('[data-histall]')) { U.histAll = true; render(); } });
document.addEventListener('click', e => {
  if (e.target.closest('#overlay')) return;
  const el = e.target.closest('[data-opt],[data-eqt],[data-dosecmp],[data-rmex],[data-modreset],[data-pick],[data-preset],[data-tab],[data-sub],[data-ex],[data-day],[data-metric],[data-vial],[data-water],[data-ck],[data-badge],[data-add],[data-injedit],[data-wedit],[data-fedit],[data-fday],[data-swap],[data-addset],[data-delset],[data-prog],[data-wk],[data-run],[data-posegal],[data-outedit],[data-skipedit],[data-runper],[data-busy],[data-unskip],[data-vsel],[data-act],[data-aedit],[data-cicard],[data-pmonth],button[id]');
  if (!el) return;
  const d = el.dataset;
  if (d.tab) {
    if (D.session) return;
    if (U.tab === d.tab) { $('#screen').scrollTo({top: 0, behavior: 'smooth'}); return; }
    const from = TABS.findIndex(t => t[0] === U.tab), to = TABS.findIndex(t => t[0] === d.tab);
    U.tab = d.tab;
    const swap = () => { U.reuse = true; const scr = $('#screen'); scr.scrollTop = 0; render(); scr.scrollTop = 0; };
    /* Moderner Übergang: alter Inhalt gleitet leicht zur Seite und blendet aus, neuer kommt aus der Tipp-Richtung weich herein */
    document.documentElement.dataset.dir = to > from ? 'fwd' : 'back';
    if (document.startViewTransition && !REDUCED() && !U.vt) {
      tabBar();
      try { U.vt = document.startViewTransition(swap); U.vt.finished.finally(() => { U.vt = null; }); } catch (e) { U.vt = null; swap(); }
    } else {
      if (U.vt) { try { U.vt.skipTransition(); } catch (e) {} }
      tabBar();
      const go = ++U.tabGo || (U.tabGo = 1);
      requestAnimationFrame(() => setTimeout(() => { if (go !== U.tabGo) return; swap(); const scr = $('#screen'); scr.classList.remove('tabin'); void scr.offsetWidth; scr.classList.add('tabin'); }, 0));
    }
    return;
  }
  if (d.sub) { U.sub = d.sub; render(); return; }
  if (d.ex) { exSheet(d.ex, +(d.sets || 3)); return; }
  if (d.day) { startSession(+d.day); return; }
  if (d.pick) { D.train.pick = D.train.pick.includes(d.pick) ? D.train.pick.filter(k => k !== d.pick) : [...D.train.pick, d.pick]; commit(); return; }
  if (d.preset) { D.train.pick = PRESETS[+d.preset][1].slice(); commit(); return; }
  if (d.eqt) { const e = eqs().slice(), i = e.indexOf(d.eqt); if (i >= 0) { if (e.length === 1) { toast("Au moins un matériel doit rester activé."); return; } e.splice(i, 1); } else e.push(d.eqt); D.train.eq = ['m', 'd', 'b'].filter(k => e.includes(k)); D.train.dayIndex = D.train.dayIndex % plan().length; commit(); return; }
  if (d.opt) { const [k, v] = d.opt.split(':'); D.train[k] = +v; if (k !== 'mode') D.train.dayIndex = D.train.dayIndex % plan().length; commit(); return; }
  if (d.metric) { U.bodyMetric = d.metric; render(); return; }
  if (d.vial) { D.calc.vial = +d.vial; commit(); return; }
  if (d.water) { D.calc.water = Math.max(.5, Math.min(10, D.calc.water + +d.water)); commit(); return; }
  if (d.fday) { U.foodDay = Math.min(U.foodDay + +d.fday, 0); render(); return; }
  if (d.badge) { const b = badges()[+d.badge]; sheet(`<div style="text-align:center"><div class="badges" style="justify-content:center"><span class="badge ${b.done ? '' : 'lock'}" style="--c:${b.col};width:auto"><span style="width:84px;height:84px">${ic(b.done ? b.icon : 'lock')}</span></span></div><h2 class="sh">${esc(b.name)}</h2><p class="mute">${esc(b.desc)}</p>${b.done ? chip("C'est fait", 'check', 'var(--teal)') : `<div style="margin:0 20px">${bar(b.have / b.need, b.col)}</div><p class="small mute">${fmt(Math.min(b.have, b.need))} sur ${b.need}</p>`}<button class="btn" data-close style="margin-top:14px">Bien</button></div>`); return; }
  if (d.injedit) { const it = D.inj.find(x => x.id === d.injedit); if (it) injSheet(it); return; }
  if (d.wedit) { const it = D.weights.find(x => x.id === d.wedit); if (it) weightSheet(it); return; }
  if (d.fedit) { const it = D.foods.find(x => x.id === d.fedit); if (it) foodSheet(it); return; }
  if (d.prog) { progSheet(d.prog); return; }
  if (d.wk) { const w = D.workouts.find(x => x.id === d.wk); if (w) workoutSheet(w); return; }
  if (d.pmonth) { photoMonthSheet(d.pmonth); return; }
  if (d.cicard) { checkHistorySheet(); return; }
  if (d.act) { actSheet(null, ACTS[+d.act]); return; }
  if (d.aedit) { const w = D.workouts.find(x => x.id === d.aedit); if (w) actSheet(w); return; }
  if (d.run) { const w = D.workouts.find(x => x.id === d.run); if (w) runSheet(w); return; }
  if (d.swap) { swapSheet(+d.swap); return; }
  if (d.busy) { busySheet(+d.busy); return; }
  if (d.rmex) { const s = D.session, i = +d.rmex; if (s && s.ex[i] && !s.ex[i].sets.some(x => x.done)) { const n = DATA.ex[s.ex[i].id].n; s.ex.splice(i, 1); commit(); toast(fmtN("{n} retiré", n)); } return; }
  if (d.dosecmp) { U.doseCmp = d.dosecmp; render(); return; }
  if (d.modreset) { if (D.train.mods) delete D.train.mods[d.modreset]; commit(); toast("Programme d'origine restauré"); return; }
  if (d.unskip) { D.session.ex[+d.unskip].skipped = false; commit(); return; }
  if (d.posegal) { poseGallery(d.posegal); return; }
  if (d.vsel) { U.vialSel = d.vsel; render(); return; }
  if (d.runper) { U.runPer = d.runper; render(); return; }
  if (d.skipedit) { const it = D.skips.find(x => x.id === d.skipedit); if (it) skipSheet(it); return; }
  if (d.outedit) { const it = (D.outs || []).find(x => x.id === d.outedit); if (it) outSheet(it); return; }
  if (d.addset) { const ex = D.session.ex[+d.addset], last = ex.sets[ex.sets.length - 1]; ex.sets.push({w: last.w, r: last.r, done: false}); commit(); return; }
  if (d.delset) { const ex = D.session.ex[+d.delset]; if (ex.sets.length > 1) ex.sets.pop(); commit(); return; }
  if (d.ck) {
    const [ei, si] = d.ck.split('-').map(Number), st = D.session.ex[ei].sets[si];
    st.done = !st.done;
    if (st.done) { Native.vibrate(30); setRest(Date.now() + restSec(D.session.ex[ei].id) * 1000); bumpUp(ei, si); }
    commit(); return;
  }
  if (d.add) {
    if (d.add === 'manual') return foodSheet(null);
    if (d.add === 'favs') return favsSheet();
    if (d.add === 'photo') return photoSheet();
    if (d.add === 'chat') return chatSheet();
    if (d.add === 'paste') return pasteSheet('food');
    if (d.add === 'scan') return scanSheet();
    return;
  }
  switch (el.id) {
    case 'openSettings': return settingsSheet();
    case 'addInj': return injSheet(null);
    case 'addSkip': return skipSheet(null);
    case 'endPause': return endPause();
    case 'newVial': return newVialSheet();
    case 'addCmp': return newVialSheet(true);
    case 'comboInfo': return comboSheet();
    case 'vialFix': return vialFixSheet();
    case 'vialList': return vialListSheet();
    case 'vialOut': return outSheet(null);
    case 'addW': return weightSheet(null);
    case 'addRun': return runSheet(null);
    case 'addTread': return runSheet(null, true);
    case 'runGo': return runGo();
    case 'runGoalsEdit': return runGoalsSheet();
    case 'runAll': return runHistorySheet();
    case 'actChat': return actChatSheet();
    case 'guideBtn': return guideSheet();
    case 'calBtn': return calendarSheet();
    case 'aiHintGo': return apiSheet();
    case 'aiHintOff': D.settings.aiHintOff = true; return commit();
    case 'ciOpen': return checkinSheet(false);
    case 'guideInj': return stepSheet(0);
    case 'actPaste': return pasteSheet('sport');
    case 'startW': return startSession(D.train.dayIndex);
    case 'addEx': return addExSheet();
    case 'myPlans': return myPlansSheet();
    case 'wkAll': U.wkAll = true; return render();
    case 'doseTog': U.doseOff = !U.doseOff; return render();
    case 'knownBtn': case 'knownBtn2': return knownSheet();
    case 'gymBtn': return gymSheet();
    case 'startC': return startSession(0, customPlan());
    case 'addPhoto': return photoCaptureSheet("Face");
    case 'cmpPhoto': return compareSheet();
    case 'deloadSkip': D.train.deloadDone = weekStart(Date.now()) + 7 * DAY; D.train.deloadUntil = 0; D.train.deloadWeek = 0; return commit();
    case 'deloadNow': D.train.deloadUntil = weekStart(Date.now()) + 7 * DAY; return commit();
    case 'resetSwaps': D.train.swaps = {}; planCache = {}; return commit();
    case 'quitW': return confirmSheet("Annuler la séance ? Les séries ne seront pas enregistrées.", "Annuler", () => { D.session = null; Native.cancel(2); commit(); });
    case 'finishW': {
      const s = D.session, done = s.ex.some(e => e.sets.some(x => x.done));
      if (done) return finishWorkout();
      sheet(`<h2 class="sh">Aucune série validée pour l'instant</h2><p class="mute" style="margin-top:-6px">Touche la coche après chaque série et l'appli compte avec toi. Si tu t'es déjà entraîné, tu peux enregistrer toutes les séries comme réussies d'un coup.</p>
        <button class="btn" style="--c:var(--teal)" id="finAll">${ic('check-check')}Enregistrer toutes les séries comme réussies</button><button class="btn ghost" style="margin-top:10px" data-close>Continuer l'entraînement</button>`);
      $('#finAll').onclick = () => { s.ex.forEach(e => { if (!e.skipped) e.sets.forEach(x => x.done = true); }); closeSheet(); finishWorkout(); };
      return;
    }
    case 'rest30': return;
    case 'restSkip': return;
  }
});
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button]')) { e.preventDefault(); e.target.click(); } });
document.addEventListener('input', e => {
  const t = e.target, v = num(t.value);
  if (t.id === 'cdose' || t.id === 'cvial' || t.id === 'cpen') { if (t.id === 'cdose') D.calc.dose = v || 0; else if (t.id === 'cpen') { D.calc.pen = v || 0; const pp = $('#penPer'); if (pp) pp.textContent = `${fmt(penMg() / penU(), 3)} mg/U`; } else D.calc.vial = v || 0; save(); const o = $('#calcOut'); if (o && (calcMode() === 'pen' ? penMg() > 0 : D.calc.vial > 0 && D.calc.water > 0)) { o.innerHTML = calcOut(false); icons(); } }
  if (t.dataset.w && D.session) { const [a, b] = t.dataset.w.split('-').map(Number); D.session.ex[a].sets[b].w = fromU(v ?? 0, 'kg'); save(); }
  if (t.dataset.rir && D.session) { const [a, b] = t.dataset.rir.split('-').map(Number); D.session.ex[a].sets[b].rir = t.value === '' ? '' : Math.max(0, Math.min(10, Math.round(v ?? 0))); save(); }
  if (t.dataset.r && D.session) { const [a, b] = t.dataset.r.split('-').map(Number); D.session.ex[a].sets[b].r = Math.round(v ?? 0); save(); }
});
document.addEventListener('focusin', e => { if (e.target.matches('input,textarea')) setTimeout(() => { try { e.target.scrollIntoView({block: 'center', behavior: 'smooth'}); } catch (x) {} }, 300); });

window.__back = () => {
  if (sheetOpen()) { if (U.sheetLocked) return true; closeSheet(); return true; }
  if (D.session) { $('#quitW')?.click(); return true; }
  if (U.tab !== 'home') { U.tab = 'home'; render(); $('#screen').scrollTop = 0; return true; }
  return false;
};
window.__resume = () => { if (!sheetOpen()) render(); else updRefresh(); updAuto(false); setTimeout(maybeCheckin, 600); if (HC.on() && Date.now() - (D.hc.last || 0) > 15 * 60e3) hcPull(false); };
document.addEventListener('visibilitychange', () => { if (document.hidden) { stopCamera(); save(); } });

render();
setInterval(tick, 500);
setInterval(() => { try { runTick(); } catch (e) { console.error(e); } }, 1000);
setTimeout(() => { if (D.profile && !D.settings.consent && !window.__noCheckin) consentSheet(); }, 500);
setTimeout(maybeCheckin, 900); setInterval(() => { try { maybeCheckin(); } catch (e) {} }, 3000);
try { const sh = IS_APP && !IOS && AndroidApp.takeShared ? AndroidApp.takeShared() : null; if (sh) setTimeout(() => window.__shared(sh), 400); } catch (e) {}
RunGPS.poll(); if (RunGPS.st?.active) { U.runOpen = true; runLive(); } else if (RunGPS.st?.start && RunGPS.pts.length) { U.runSummaryShown = true; setTimeout(runSummary, 300); }
requestAnimationFrame(figLoop);
if (WEB) cloudInit(); else if (!D.profile) startOnboarding();
syncReminder(); syncExpReminder(); syncPhotoReminder();
if (HC.on()) setTimeout(() => hcPull(false), 800);
setTimeout(() => updAuto(false), 2500);
/* Web-App vom Homescreen wird oft nur fortgesetzt statt neu gestartet: dann auch nach Updates schauen */
if (Upd.web()) document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') updAuto(false); });
/* Rechner: Spritze oder Pen */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-cmode]'); if (!b) return;
  D.calc.mode = b.dataset.cmode; if (D.calc.mode === 'pen' && !(+D.calc.pen > 0)) D.calc.pen = penMg();
  save(); Native.vibrate(15); U.tabCache = {}; render();
});
/* Spritzengröße wählen (Rechner) */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-syr]'); if (!b) return;
  D.settings.syr = +b.dataset.syr; save(); Native.vibrate(15);
  const o = $('#calcOut'); if (o && D.calc.vial > 0 && D.calc.water > 0) { o.innerHTML = calcOut(true); icons(); }
  document.querySelectorAll('[data-syr]').forEach(x => x.setAttribute('aria-pressed', x.dataset.syr === b.dataset.syr));
});
unitWatch();

}
