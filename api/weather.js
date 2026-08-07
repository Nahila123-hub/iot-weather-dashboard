export default async function handler(req, res) {

  const CHANNEL_ID =
    process.env.THINGSPEAK_CHANNEL_ID;

  const READ_API_KEY =
    process.env.THINGSPEAK_READ_KEY;


  if (!CHANNEL_ID) {

    return res.status(500).json({
      error: "ThingSpeak Channel ID is missing"
    });

  }


  let url =
    `https://api.thingspeak.com/channels/${CHANNEL_ID}/feeds.json?results=20`;


  // Only add API key when provided
  if (READ_API_KEY) {

    url +=
      `&api_key=${encodeURIComponent(READ_API_KEY)}`;

  }


  try {

    const response =
      await fetch(url);


    if (!response.ok) {

      return res.status(response.status).json({

        error:
          "ThingSpeak request failed"

      });

    }


    const data =
      await response.json();


    return res.status(200).json(data);

  }


  catch (error) {

    console.error(error);


    return res.status(500).json({

      error:
        "Unable to fetch ThingSpeak data"

    });

  }

}