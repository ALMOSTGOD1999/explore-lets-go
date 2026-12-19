# Let's Go Travel Adventures

create a landing page for a tour and travel agency named 'Let's Go Tour & Travel'
every details will be there from 'https://www.facebook.com/letsgotourandtravel1/' and 'https://www.exploreletsgo.com/'
on the top of the page 'We are the pioneer and largest International as well as Domestic Tour Operator in North-Central Bengal since 2009'  should be written.
the design should be attractive and catchy.
there will be a quiz section in middle section where user have to answer a question 'Hampi, a UNESCO World Heritage site celebrated for its vast collection of ruins from the medieval Vijayanagara Empire, is located in which state?

A. Andhra Pradesh

B. Maharashtra

C. Telangana

D. Karnataka'
and the second question will be 'Attach your favorite photo from your last tour' and then name, contact no and submit button.
I have attached the logo, use that.
The authorisation and affiliation image, which I have attached, should be showcased large space on the hero section.

## Development

Requires [Bun](https://bun.sh) (npm works too).

```sh
git clone <this-repository-url>
cd <repository-name>
bun install
bun run dev        # dev server
bun run build      # production build
bun run test       # run tests
```

Supabase connection settings live in `.env`.

## Pages

`/` (landing with quiz), `/tours`, `/destinations`, `/about`, `/book`, `/careers`, `/contact`.

## Quiz participant viewer

Open `/admin/quiz?key=<QUIZ_ADMIN_KEY>` — the local key is in `.env`.
Reading submissions needs `SUPABASE_SERVICE_ROLE_KEY` in `.env`. For deployments,
set `QUIZ_ADMIN_KEY` as an environment secret and open `/admin/quiz?key=...`.
