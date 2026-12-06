import Link from "next/link";

export default function Article() {
  return (
    <>
      <p className="lead">
        There is no dog sledding in Albiez-Montrond. The nearest is at La Toussuire, about
        45 minutes' drive away according to the tourist office, with the musher White
        Forest. Slots go quickly, so book before you head up to the resort.
      </p>

      <h2>Why not in Albiez?</h2>
      <p>
        White Forest used to set off from the Contamines leisure area in the Chef-lieu, and
        some older listings still say so. Today the Maurienne tourist office is clear: the
        activity is not offered in Albiez, but at La Toussuire. If you come across a ride
        advertised as leaving from the Chef-lieu, it is out of date.
      </p>

      <h2>A first ride at La Toussuire</h2>
      <p>
        You settle into the sled and the musher drives the team. A short introduction to
        the dogs, then a ride across the plateau on the Route des Gorges.
      </p>

      <div className="facts">
        <p>
          <strong>Departure</strong>: Route des Gorges plateau, La Toussuire (1,800 m).
          If there is not enough snow, the activity moves up to the Ouillon sector, at
          around 2,000 m
          <br />
          <strong>2026-2027 season</strong>: 12 December 2026 to 9 April 2027, subject to
          snow conditions
          <br />
          <strong>Duration</strong>: a 5-minute introduction, then a 25-minute ride
          <br />
          <strong>Price</strong>: €160 per sled, for up to 2 people. €40 extra per child
          aged 2 to 10, or for a third person
          <br />
          <strong>Booking</strong>: required, online at{" "}
          <a href="https://www.whiteforest.fr/" target="_blank" rel="noopener noreferrer">
            whiteforest.fr
          </a>
          <br />
          <strong>Payment on the day</strong>: cheque or cash
        </p>
      </div>
      <p>
        Prices and dates taken from the La Toussuire tourist office listing, updated in
        November 2026. Check them when you book.
      </p>

      <h2>Book as soon as your dates are set</h2>
      <p>
        During the school holidays, slots fill up well before the holidaymakers arrive. The
        useful habit: book the sled ride at the same time as{" "}
        <Link href="/en/guide/cours-de-ski-esf-albiez">ski lessons</Link> and{" "}
        <Link href="/en/guide/louer-ses-skis-a-albiez">equipment</Link> — that is, several
        weeks before you leave.
      </p>
      <p>
        Add the return drive to the ride itself and it takes half a day. It fits nicely
        into a day off skiing, or into the afternoon for those who only ski in the
        morning.
      </p>

      <h2>For the more active: drive your own team</h2>
      <p>
        White Forest also offers an introduction to mushing: this time you drive the dogs
        yourself, with the musher alongside. Conditions and prices are on the musher's
        website.
      </p>

      <h2>Without leaving Albiez</h2>
      <p>
        If the drive puts you off, Albiez has plenty to fill a day away from the slopes:{" "}
        <Link href="/en/guide/motoneige-igloo-albiez">snowmobiling and igloo evenings</Link>,{" "}
        <Link href="/en/guide/raquettes-albiez">snowshoeing</Link>, the Mollard sledging
        run or the <Link href="/en/guide/albiez-c-show">Albiez C'Show</Link> on Tuesday
        evening.
      </p>
      <p>
        As for where to stay, <Link href="/en/ski">the apartment</Link> is at the Mollard,
        250 m from the snow front.
      </p>
    </>
  );
}
