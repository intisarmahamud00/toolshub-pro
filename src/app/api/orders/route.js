import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request) {
  try {
    const orderData = await request.json();

    // 1. Insert into Supabase 'orders' table
    let supabaseResult = null;
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      const { data, error } = await supabase.from('orders').insert([
        {
          id: orderData.id,
          customer_name: orderData.customer_name,
          customer_email: orderData.customer_email,
          customer_whatsapp: orderData.customer_whatsapp,
          items: orderData.items,
          total_bdt: orderData.total_bdt,
          total_usd: orderData.total_usd,
          payment_method: orderData.payment_method,
          transaction_id: orderData.transaction_id,
          status: 'Pending',
          created_at: new Date().toISOString(),
        },
      ]);
      if (error) console.error('Supabase order insert error:', error);
      supabaseResult = data;
    }

    // 2. Google Apps Script Webhook (PDF requirement)
    const googleWebhookUrl = process.env.GOOGLE_APPS_SCRIPT_WEBHOOK_URL;
    if (googleWebhookUrl) {
      try {
        await fetch(googleWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            order_id: orderData.id,
            timestamp: new Date().toISOString(),
            customer_name: orderData.customer_name,
            customer_email: orderData.customer_email,
            customer_whatsapp: orderData.customer_whatsapp,
            tools: orderData.items?.map((i) => `${i.name} (${i.variant || 'Shared'})`).join(', '),
            total_amount: `BDT ${orderData.total_bdt} / USD ${orderData.total_usd}`,
            payment_channel: orderData.payment_method,
            transaction_id: orderData.transaction_id,
            status: 'Pending',
          }),
        });
      } catch (webhookErr) {
        console.error('Google Apps Script Webhook trigger error:', webhookErr);
      }
    }

    // 3. Telegram Admin Bot Notification (PDF requirement)
    const telegramBotToken = process.env.TELEGRAM_BOT_TOKEN;
    const telegramChatId = process.env.TELEGRAM_CHAT_ID;
    if (telegramBotToken && telegramChatId) {
      try {
        const message = `
🚨 *নতুন ToolsHub অর্ডার এসেছে!*
━━━━━━━━━━━━━━━━━━━
🆔 *অর্ডার:* \`${orderData.id}\`
👤 *গ্রাহক:* ${orderData.customer_name}
📱 *WhatsApp:* \`${orderData.customer_whatsapp}\`
✉️ *ইমেইল:* ${orderData.customer_email}
📦 *টুলস:* ${orderData.items?.map((i) => i.name).join(', ')}
💰 *পরিমাণ:* ৳${orderData.total_bdt} (${orderData.currency_used})
💳 *পেমেন্ট:* ${orderData.payment_method.toUpperCase()}
🔖 *TrxID:* \`${orderData.transaction_id}\`
━━━━━━━━━━━━━━━━━━━
👉 [অ্যাডমিন প্যানেলে অ্যাপ্রুভ করুন](${process.env.NEXT_PUBLIC_SITE_URL || 'https://toolshub.vercel.app'}/admin)
        `;
        await fetch(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: telegramChatId,
            text: message,
            parse_mode: 'Markdown',
          }),
        });
      } catch (tgErr) {
        console.error('Telegram notification error:', tgErr);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'অর্ডার সফলভাবে প্রাপ্ত হয়েছে।',
      order_id: orderData.id,
    });
  } catch (error) {
    console.error('Order API error:', error);
    return NextResponse.json(
      { success: false, error: 'অর্ডার প্রসেস করতে ব্যর্থ হয়েছে।' },
      { status: 500 }
    );
  }
}
