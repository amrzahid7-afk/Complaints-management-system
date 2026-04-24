import Echo from "laravel-echo";
import Pusher from "pusher-js";
import Cookies from "universal-cookie";

window.Pusher = Pusher;

const cookie = new Cookies();
const token = cookie.get("Bearer");

const echo = new Echo({
  broadcaster: "reverb",
  key: "ocoslg4docd9cwbswjox",
  wsHost: "127.0.0.1",
  wsPort: 8081,
  forceTLS: false,
  enabledTransports: ["ws"],
  authEndpoint: "http://127.0.0.1:8000/broadcasting/auth",
  auth: {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  },
});

export default echo;
