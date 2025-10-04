function checkFriendBehavior(myScore, friendScore) {
    if (myScore > 80) {
      // যদি আমি ৮০ এর বেশি পাই
  
      if (friendScore > 80) {
        // বন্ধুও যদি ৮০ এর বেশি পায়
        console.log("চল বন্ধু, লাঞ্চে যাই!");
      } else if (friendScore >= 60) {
        // বন্ধু যদি ৬০ বা তার বেশি কিন্তু ৮০ এর কম পায়
        console.log("বন্ধুকে বলো: 'Good luck next time!'");
      } else if (friendScore >= 40) {
        // বন্ধু যদি ৪০ বা তার বেশি কিন্তু ৬০ এর কম পায়
        console.log("বন্ধুর মেসেজ আনসিন করে দাও।");
      } else {
        // বন্ধু যদি ৪০ এর নিচে পায়
        console.log("বন্ধুকে ব্লক করে দাও!");
      }
  
    } else {
      // আমি যদি ৮০ এর কম পাই
      console.log("বাসায় চলে যাও, ঘুমাও আর দুঃখের অভিনয় করো 😢");
    }
  }
  
//   // 🔎 উদাহরণ:
//   checkFriendBehavior(85, 90); // আমি ৮৫, বন্ধু ৯০ → লাঞ্চে যাই
//   checkFriendBehavior(85, 65); // আমি ৮৫, বন্ধু ৬৫ → Good luck next time
//   checkFriendBehavior(85, 45); // আমি ৮৫, বন্ধু ৪৫ → আনসিন করো
//   checkFriendBehavior(85, 30); // আমি ৮৫, বন্ধু ৩০ → ব্লক করে দাও
//   checkFriendBehavior(75, 90); // আমি ৭৫ → বাসায় চলে যাও ঘুমাও
  