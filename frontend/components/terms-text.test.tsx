// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { configQueryOptions } from "@/lib/config";

import { TermsText } from "./terms-text";

afterEach(cleanup);

function renderWith(demoMode: boolean) {
  const client = new QueryClient();
  client.setQueryData(configQueryOptions.queryKey, {
    demo_mode: demoMode,
    feature_mnemonics: true,
    feature_freetext: true,
    feature_summary: true,
  });
  render(
    <QueryClientProvider client={client}>
      <TermsText />
    </QueryClientProvider>,
  );
}

const RESPONSIBILITY = [
  "Du er ansvarlig for materialet du laster opp.",
  "Last bare opp notater du har skrevet med egne ord, eller materiale du har rett til å bruke. Ikke last opp forelesernes lysark eller sider fra lærebøker uten tillatelse. Noen bøker forbyr bruk i KI, også når de er gratis.",
  "Ikke last opp personopplysninger, for eksempel navn på medstudenter.",
];
const WHERE_SENT = [
  "Notatene sendes til språkmodellen hos Google, med behandling i EU, for å lage øvingsinnholdet.",
  "Google kan logge forespørslene en periode for å oppdage misbruk.",
];

const PRIVACY = [
  "Studiekamerat er laget av Silje Krokdal Vikvald som et studentprosjekt ved Høgskolen i Molde. Silje er ansvarlig for opplysningene, og kan kontaktes på sivik2599@himolde.no.",
  "Vi lagrer e-postadressen din, passordet som en kryptert kode, emnene, forelesningene og notatene dine, innholdet som lages av dem, og resultatene fra øktene dine. Vi lagrer også når du opprettet kontoen, godtok vilkårene og øvde.",
  "Opplysningene brukes bare til å gi deg tjenesten: logge deg inn, lage øvingsinnhold og vise hva du har øvd på. Grunnlaget er at du har bedt om tjenesten (GDPR art. 6 nr. 1 b).",
  "Opplysningene lagres til du sletter dem eller kontoen. Når du sletter kontoen, slettes alt i appen. Bruker appen Gemini, kan Google beholde det de har logget, en periode.",
  "Når appen bruker Gemini, behandler Google notatene på våre vegne i EU og bruker dem ikke til å trene modellene sine.",
  "Du har rett til innsyn, retting, sletting og å få utlevert opplysningene dine. Kontakt oss for innsyn, retting eller utlevering. Du kan også klage til Datatilsynet.",
  "Appen bruker bare én informasjonskapsel, som holder deg innlogget. Slår du av hurtigtastene, huskes det i nettleseren din.",
];

describe("vilkårsteksten", () => {
  it.each([true, false])("NFR-6: den ordrette teksten står likt (demomodus: %s), overlinjene er h3 og punktene lister", (demo) => {
    renderWith(demo);
    const headings = screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent);
    expect(headings).toEqual(["DITT ANSVAR", "HVOR NOTATENE SENDES", "PERSONVERN"]);
    const lists = screen.getAllByRole("list");
    expect(within(lists[0]).getAllByRole("listitem").map((item) => item.textContent)).toEqual(RESPONSIBILITY);
    expect(within(lists[1]).getAllByRole("listitem").map((item) => item.textContent)).toEqual(WHERE_SENT);
    expect(within(lists[2]).getAllByRole("listitem").map((item) => item.textContent)).toEqual(PRIVACY);
    // No checkbox: the dialog adds it, the account page (2.7) does not.
    expect(screen.queryByRole("checkbox")).toBeNull();
  });

  it("NFR-6: i demomodus står «I demomodus sendes ingenting ut.» som eget avsnitt under punktene", async () => {
    renderWith(true);
    const sentence = await screen.findByText("I demomodus sendes ingenting ut.");
    expect(sentence.tagName).toBe("P");
    expect(sentence.closest("li")).toBeNull();
    const lastList = screen.getAllByRole("list")[1];
    expect(lastList.compareDocumentPosition(sentence) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("NFR-6: utenfor demomodus står ikke demosetningen", async () => {
    renderWith(false);
    await waitFor(() => expect(screen.getAllByRole("listitem")).toHaveLength(12));
    expect(screen.queryByText("I demomodus sendes ingenting ut.")).toBeNull();
  });
});
