// import cron from 'node-cron';
// import { sendWhatsappMessage } from '../services/whatsapp.service';
// import { Subscription } from '../models/subscription.model';

// cron.schedule('0 9 * * *', async () => {

//   if (process.env.ENABLE_CRON === 'false') {
//     console.log('Cron WhatsApp disattivato (ENABLE_CRON=false)');
//     return;
//   }

//   console.log('⏰ Cron WhatsApp avviato');

//   const today = new Date();
//   today.setHours(0, 0, 0, 0);

//   const sevenDays = new Date(today);
//   sevenDays.setDate(today.getDate() + 7);

//   const threeDays = new Date(today);
//   threeDays.setDate(today.getDate() + 3);

//   const yesterday = new Date(today);
//   yesterday.setDate(today.getDate() - 1);

//   const subscriptions = await Subscription.find({
//     subscriptionExp: { $gte: yesterday, $lte: sevenDays }
//   }).populate('athleteId');

//   console.log('Subscriptions in scadenza trovate:', subscriptions.length);

//   for (const sub of subscriptions) {

//     const athlete: any = sub.athleteId;
//     if (athlete?.archived) continue;
//     if (!athlete?.whatsappConsent) continue;
//     if (!athlete?.phoneNumber) continue;
//     if (sub.amount === 0) continue;

//     const expDate = new Date(sub.subscriptionExp);
//     expDate.setHours(0, 0, 0, 0);

//     let reminderType: '7_DAYS' | '3_DAYS' | 'EXPIRED' | null = null;

//     if (expDate.getTime() === sevenDays.getTime()) {
//       reminderType = '7_DAYS';
//     } else if (expDate.getTime() === threeDays.getTime()) {
//       reminderType = '3_DAYS';
//     } else if (expDate.getTime() === yesterday.getTime()) {
//       reminderType = 'EXPIRED';
//     }

//     if (!reminderType) continue;

//     console.log(`Invio ${reminderType} a ${athlete.name} ${athlete.surname}`);

//     await sendWhatsappMessage({
//       phone: athlete.phoneNumber,
//       name: athlete.name,
//       reminderType
//     });
//   }

// });
