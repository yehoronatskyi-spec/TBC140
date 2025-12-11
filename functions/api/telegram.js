// Cloudflare Pages Function для відправки повідомлень в Telegram
// Використовує формат Cloudflare Workers

export async function onRequestPost(context) {
  const { request, env } = context;
  
  try {
    const { name, phone } = await request.json();

    // Перевіряємо наявність даних
    if (!name || !phone) {
      return new Response(
        JSON.stringify({ error: 'Name and phone are required' }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    // Токен зберігається в змінних середовища Cloudflare Pages
    const TELEGRAM_BOT_TOKEN = env.TELEGRAM_BOT_TOKEN;
    const TELEGRAM_CHAT_ID = env.TELEGRAM_CHAT_ID;

    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
      return new Response(
        JSON.stringify({ error: 'Server configuration error' }),
        { 
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    const message = `🎯 Нова заявка на бетонозмішувач TBC 140\n\n` +
      `👤 Ім'я: ${name}\n` +
      `📞 Телефон: ${phone}\n` +
      `🕐 Час: ${new Date().toLocaleString('uk-UA', { timeZone: 'Europe/Kyiv' })}`;

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: message,
          parse_mode: 'HTML'
        })
      }
    );

    const data = await telegramResponse.json();

    if (data.ok) {
      return new Response(
        JSON.stringify({ success: true, message: 'Message sent successfully' }),
        { 
          status: 200,
          headers: { 
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST',
            'Access-Control-Allow-Headers': 'Content-Type'
          }
        }
      );
    } else {
      console.error('Telegram API error:', data);
      return new Response(
        JSON.stringify({ error: 'Failed to send message', details: data }),
        { 
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }
  } catch (error) {
    console.error('Error sending to Telegram:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error', details: error.message }),
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
}

