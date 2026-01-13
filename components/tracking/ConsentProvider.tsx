// 'use client'
// import React, { useEffect } from "react";

// export default function ConsentProvider() {
//   useEffect(() => {
//     const hasConsent = localStorage.getItem("analytics-consent") === "granted";

//     window.dataLayer = window.dataLayer || [];
//     function gtag(...args: any[]) {
//       window.dataLayer.push(args);
//     }

//     gtag("consent", "default", {
//       ad_storage: "denied",
//       ad_user_data: "denied",
//       ad_personalization: "denied",
//       analytics_storage: "denied",
//       wait_for_update: 500,
//     });

//     if (hasConsent) {
//       gtag("consent", "update", {
//         analytics_storage: "granted",
//       });
//     }
//   }, []);

//   return null;
// }
