import Link from "next/link";

export default function Article() {
  return (
    <>
      <p className="lead">
        Vous montez à Albiez en voiture électrique ? Il faut le savoir avant de partir : il
        n'y a <strong>aucune borne de recharge pour voiture au village</strong>, ni à{" "}
        <Link href="/fr">l'appartement</Link>. La solution est sur la route : recharger à
        Saint-Jean-de-Maurienne, juste avant la montée, pendant les courses.
      </p>

      <h2>Pourquoi recharger à Saint-Jean, et pas après</h2>
      <p>
        Saint-Jean-de-Maurienne est le passage obligé : on quitte l'A43, puis{" "}
        <strong>18 km de route de montagne</strong>, environ 20 à 25 minutes, mènent à
        Albiez-Montrond, à 1 600 m d'altitude. C'est plus de 1 000 m de dénivelé d'une
        traite, la partie du trajet qui consomme le plus.
      </p>
      <p>
        Une fois en haut, il n'y a plus de quoi recharger : la borne du Sherpa, au Mollard,
        sert aux vélos électriques, pas aux voitures, et le parking de la résidence n'a pas
        de prise. Pour la semaine, c'est donc la charge faite à Saint-Jean qui compte.
      </p>

      <h2>Les deux bornes rapides de Saint-Jean-de-Maurienne</h2>
      <h3>Le Superchargeur Tesla, avenue d'Italie</h3>
      <p>
        <strong>8 bornes jusqu'à 250 kW</strong>, sur le parking de l'hôtel Best Western.
        Elles sont ouvertes aux Tesla <strong>et aux autres voitures électriques</strong> à
        prise CCS : pour une autre marque, la charge se lance et se paie depuis
        l'application Tesla.
      </p>
      <div className="facts">
        <p>
          <strong>Adresse</strong> : 371 avenue d'Italie, 73300 Saint-Jean-de-Maurienne.
          Accès 24 h/24.
        </p>
      </div>

      <h3>La borne rapide de la concession Volkswagen, avenue du 8 Mai 1945</h3>
      <p>
        <strong>Jusqu'à 224 kW en CCS</strong>, 3 points de charge, en accès libre pour
        toutes les marques. Le paiement par carte bancaire est annoncé.
      </p>
      <div className="facts">
        <p>
          <strong>Adresse</strong> : 839 avenue du 8 Mai 1945, 73300
          Saint-Jean-de-Maurienne. Accès 24 h/24.
        </p>
      </div>
      <p>
        En appoint seulement : le parking du Lidl, sur la même avenue, a aussi deux bornes
        lentes (22 kW), bien moins efficaces pour une charge avant la montée.
      </p>

      <h2>Faire les courses pendant la charge</h2>
      <p>
        C'est tout l'intérêt de ces deux adresses : elles tombent au même endroit que{" "}
        <Link href="/fr/guide/faire-ses-courses-a-albiez">le gros des courses</Link>, qu'il
        vaut de toute façon mieux faire en bas.
      </p>
      <p>
        <strong>Depuis la borne Volkswagen</strong>, tout se fait à pied :
      </p>
      <ul>
        <li>
          le <strong>Lidl</strong> à environ 250 m, le <strong>Carrefour Market</strong> à
          environ 450 m ;
        </li>
        <li>
          deux magasins de sport juste à côté, <strong>Intersport</strong> et{" "}
          <strong>Sport 2000</strong>, pour les gants, le masque ou le bonnet oubliés ;
        </li>
        <li>
          deux boulangeries à quelques minutes, et un McDonald's à côté pour les enfants
          qui ont faim après la route.
        </li>
      </ul>
      <p>
        <strong>Depuis le Superchargeur</strong>, le restaurant de l'hôtel est sur place et
        une épicerie fine italienne est à deux pas ; le Carrefour Market est à environ
        500 m. Pour un plein de courses à pied pendant la charge, la borne Volkswagen est la
        plus pratique.
      </p>
      <div className="facts">
        <p>
          <strong>Horaires des magasins</strong> : ils changent selon les jours, le dimanche
          en particulier. Vérifiez-les avant de partir si vous arrivez le dimanche.
        </p>
      </div>

      <h2>Conseils pour une voiture électrique à la montagne</h2>
      <ul>
        <li>
          <strong>Arrivez avec de la marge.</strong> Ne comptez pas sur la dernière borne
          au dernier moment : rechargez à Saint-Jean même si la batterie semble suffire
          pour la montée.
        </li>
        <li>
          <strong>Le froid réduit l'autonomie.</strong> En hiver, la batterie se vide plus
          vite, et le chauffage de l'habitacle consomme. Les sièges et le volant chauffants
          sont plus sobres que le chauffage d'air.
        </li>
        <li>
          <strong>Une batterie froide charge plus lentement.</strong> Si votre voiture le
          propose, lancez la navigation vers la borne : elle préchauffe la batterie en route
          et la charge sera plus rapide à l'arrivée.
        </li>
        <li>
          <strong>La voiture passe la semaine dehors, sans prise.</strong> Par grand froid,
          une batterie au repos perd un peu de charge : gardez une réserve pour le retour.
        </li>
        <li>
          <strong>La descente recharge.</strong> Au retour, les 18 km de descente vers
          Saint-Jean récupèrent de l'énergie au freinage : c'est la partie la plus sobre du
          voyage.
        </li>
        <li>
          <strong>Pneus et chaînes</strong> : l'électrique ne change rien aux règles de la
          montagne. Tout est dans notre article{" "}
          <Link href="/fr/guide/pneus-neige-chaines-albiez">pneus neige et chaînes</Link>.
        </li>
      </ul>
      <p>
        Et si la batterie baisse pendant le séjour, Saint-Jean est à 20 minutes : une
        recharge s'y combine avec une course ou une sortie dans la vallée. Pour le reste du
        trajet, en voiture ou en train, voir notre article{" "}
        <Link href="/fr/guide/venir-a-albiez-montrond">venir à Albiez-Montrond</Link>.
      </p>
    </>
  );
}
