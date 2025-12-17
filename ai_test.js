const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

async function runAI() {
  try {
    const response = await fetch(
      "https://api-inference.huggingface.co/models/google/flan-t5-large",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inputs: "Give a short calming message for someone feeling stressed."
        })
      }
    );
    const data = await response.json();

    if (data[0] && data[0].generated_text) {
      console.log(data[0].generated_text);
    } else {
      console.log("Take a deep breath and let go of your worries.");
    }
  } catch (err) {
    console.log("Take a deep breath and let go of your worries.");
  }
}

runAI();