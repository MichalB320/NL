import { useEffect } from "react";
import { Facebook } from "lucide-react";

export function FacebookFeed() {
  useEffect(() => {
    // Load Facebook SDK
    if (window.FB?.XFBML) window.FB.XFBML.parse();
    else if (!document.getElementById("nela-facebook-sdk")) {
      const script = document.createElement("script");
      script.id = "nela-facebook-sdk";
      script.async = true;
      script.defer = true;
      script.crossOrigin = "anonymous";
      script.src = "https://connect.facebook.net/sk_SK/sdk.js#xfbml=1&version=v24.0&appId=2002293354002951";
      document.body.appendChild(script);
    }
  }, []);

  return (
    <section id="aktuality" className="py-20 relative transition-colors duration-300 bg-white dark:bg-slate-950/40">
      {/* Decentné fialové podsvietenie na pozadí pre dark mode */}
      

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Zmena: flex-col pre mobil, flex-row pre počítač (md:) */}
        <div className="flex flex-col md:flex-row gap-12 items-center">

          {/* ĽAVÁ STRANA - TEXT (Zaberá 50% na počítači) */}
          <div className="flex flex-col md:w-1/2 text-center md:text-center">
            <div className="inline-flex items-center justify-center md:justify-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-950/60 dark:border dark:border-blue-800/40 rounded-full mb-4">
                <Facebook className="text-blue-600 dark:text-blue-400" size={32} />
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl text-center font-bold text-gray-900 dark:text-white mb-4">
              Sledujte naše aktuality
            </h2>
            <p className="text-lg text-center dark:text-purple-200/80 text-gray-600">
              Buďte v kontakte s našimi najnovšími aktivitami, podujatiami a príspevkami.
              Sledujte nás na Facebooku a staňte sa súčasťou našej komunity.
            </p>
          </div>

          {/* PRAVÁ STRANA - FACEBOOK (Zaberá zvyšných 50%) */}
          <div className="w-full md:w-1/2 flex justify-center">
            <div className="bg-gray-50 dark:bg-slate-900/60 dark:backdrop-blur-xl border border-gray-100 dark:border-purple-800/40 rounded-2xl p-3 sm:p-5 shadow-inner dark:shadow-purple-950/40 transition-colors">
              {/* Tu som opravil class na className */}
              <div
                className="fb-page"
                data-href="https://www.facebook.com/profile.php?id=61579157963686"
                data-tabs="timeline"
                data-width="350"
                data-height="630"
                data-small-header="false"
                data-adapt-container-width="false"
                data-hide-cover="false"
                data-show-facepile="true"
              >
                <blockquote cite="https://www.facebook.com/profile.php?id=61579157963686" className="fb-xfbml-parse-ignore">
                  <a href="https://www.facebook.com/profile.php?id=61579157963686">Nebuď Ľahostajný</a>
                </blockquote>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}



/*
import { useEffect } from 'react';

const FacebookFeed = ({ url }) => {
  useEffect(() => {
    if (window.FB) {
      window.FB.XFBML.parse();
    }
  }, []);

  return (
    <section id="aktuality" className="py-20 bg-white">
    <div 
        class="fb-page" 
        data-href="https://www.facebook.com/profile.php?id=61579157963686" 
        data-tabs="timeline" 
        data-width="400" 
        data-height="600" s
        data-small-header="false" 
        data-adapt-container-width="true" 
        data-hide-cover="false" 
        data-show-facepile="true"
    >
        <blockquote cite="https://www.facebook.com/profile.php?id=61579157963686" class="fb-xfbml-parse-ignore">
            <a href="https://www.facebook.com/profile.php?id=61579157963686">Nebuď Ľahostajný</a>
        </blockquote>
    </div>
    </section>
  );
};

export default FacebookFeed;

*/