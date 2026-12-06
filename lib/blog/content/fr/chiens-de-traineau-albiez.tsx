import Link from "next/link";

export default function Article() {
  return (
    <>
      <p className="lead">
        On ne fait pas de chiens de traîneau à Albiez-Montrond. L'activité la plus proche est
        à La Toussuire, à environ 45 minutes en voiture d'après l'office de tourisme, avec le
        musher White Forest. Comme les créneaux partent vite, on réserve avant de monter en
        station.
      </p>

      <h2>Pourquoi pas à Albiez ?</h2>
      <p>
        White Forest partait autrefois de la base de loisirs des Contamines, au Chef-lieu, et
        des fiches anciennes le disent encore. Aujourd'hui, l'office de tourisme de la
        Maurienne est clair : l'activité n'est pas proposée à Albiez, mais à La Toussuire.
        Si vous tombez sur une annonce de balade au départ du Chef-lieu, elle date.
      </p>

      <h2>Le baptême à La Toussuire</h2>
      <p>
        On s'installe dans le traîneau, et le musher conduit l'attelage. Une courte
        présentation des chiens, puis une balade sur le plateau de la route des Gorges.
      </p>

      <div className="facts">
        <p>
          <strong>Départ</strong> : plateau de la route des Gorges, La Toussuire (1 800 m).
          Sans assez de neige, l'activité monte au secteur de l'Ouillon, vers 2 000 m
          <br />
          <strong>Saison 2026-2027</strong> : du 12 décembre 2026 au 9 avril 2027, sous
          réserve d'enneigement
          <br />
          <strong>Durée</strong> : 5 minutes de présentation, puis 25 minutes de balade
          <br />
          <strong>Tarif</strong> : 160 € par traîneau, jusqu'à 2 personnes. Supplément de
          40 € par enfant de 2 à 10 ans, ou pour une troisième personne
          <br />
          <strong>Réservation</strong> : obligatoire, en ligne sur{" "}
          <a href="https://www.whiteforest.fr/" target="_blank" rel="noopener noreferrer">
            whiteforest.fr
          </a>
          <br />
          <strong>Paiement sur place</strong> : chèque ou espèces
        </p>
      </div>
      <p>
        Tarifs et dates relevés sur la fiche de l'office de tourisme de La Toussuire,
        mise à jour en novembre 2026. Vérifiez-les au moment de réserver.
      </p>

      <h2>Réservez dès que vos dates sont posées</h2>
      <p>
        Pendant les vacances scolaires, les créneaux se remplissent bien avant l'arrivée des
        vacanciers. Le réflexe utile : réserver le traîneau en même temps que les{" "}
        <Link href="/fr/guide/cours-de-ski-esf-albiez">cours de ski</Link> et le{" "}
        <Link href="/fr/guide/louer-ses-skis-a-albiez">matériel</Link>, c'est-à-dire
        plusieurs semaines avant le départ.
      </p>
      <p>
        Comptez la route aller-retour en plus de la balade : c'est une demi-journée. Elle se
        cale bien sur un jour sans ski, ou sur l'après-midi pour qui ne skie que le
        matin.
      </p>

      <h2>Pour les plus sportifs : conduire son attelage</h2>
      <p>
        White Forest propose aussi une initiation à la conduite d'attelage : cette fois,
        c'est vous qui menez les chiens, accompagné du musher. Les conditions et les
        tarifs sont sur le site du musher.
      </p>

      <h2>Sans quitter Albiez</h2>
      <p>
        Si la route vous fait hésiter, Albiez a de quoi remplir une journée hors ski : la{" "}
        <Link href="/fr/guide/motoneige-igloo-albiez">motoneige et les soirées igloo</Link>,
        les <Link href="/fr/guide/raquettes-albiez">raquettes</Link>, la piste de luge du
        Mollard ou l'<Link href="/fr/guide/albiez-c-show">Albiez C'Show</Link> du mardi
        soir.
      </p>
      <p>
        Côté hébergement, <Link href="/fr/ski">l'appartement</Link> est au Mollard, à 250 m
        du front de neige.
      </p>
    </>
  );
}
