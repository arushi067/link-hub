const firebaseConfig = {
  apiKey: "AIzaSyBH6i8ezjhqxvGx8RZrpfVc-fcdgi0hhBM",
  authDomain: "arushi-linkhub.firebaseapp.com",
  databaseURL: "https://arushi-linkhub-default-rtdb.firebaseio.com",
  projectId: "arushi-linkhub",
  storageBucket: "arushi-linkhub.firebasestorage.app",
  messagingSenderId: "974388315383",
  appId: "1:974388315383:web:5629fbc1ba323cb6c43ff2",
  measurementId: "G-VP68Q2Z86P"
};
```[cite: 5]

<Steps>
  <Step subtitle="1 min" title="Update index.html">
    Replace `CHAT_FIREBASE_CONFIG` inside `index.html` with the config object above so `databaseURL` is set to `[https://arushi-linkhub-default-rtdb.firebaseio.com](https://arushi-linkhub-default-rtdb.firebaseio.com)`[cite: 5].
    *Verification:* Save `index.html` and confirm `databaseURL` has no placeholder text or missing quotes.
  </Step>
  <Step subtitle="1 min" title="Update chat-admin.html">
    Replace `FIREBASE_CONFIG` inside `chat-admin.html` with the exact same config object.
    *Verification:* Open `chat-admin.html` over `http://` or `https://` and confirm the status box no longer says `Checking Firebase connection…`.
  </Step>
  <Step subtitle="1 min" title="Verify Database Rules and Test">
    In the Realtime Database **Rules** tab for `arushi-linkhub-default-rtdb`, ensure `live_chats` rules are published, then send a test message from `index.html` and check the **Data** tab in your console link to confirm `live_chats` appears.
    *Verification:* A `live_chats` node with your test username and message appears in the Realtime Database Data tab.
  </Step>
</Steps>

<ElicitationsGroup message="If messages still don't show up after updating this config:">
  <Elicitation label="Still stuck on connection" query="I added the databaseURL, but chat-admin.html is still stuck on Checking Firebase connection."/>
  <Elicitation label="Message not in DB" query="I sent a message on index.html, but live_chats does not appear in Realtime Database."/>
  <Elicitation label="Login fails in admin" query="The login screen shows up in chat-admin.html, but my email and password will not sign in."/>
</ElicitationsGroup>
