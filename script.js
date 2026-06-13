const platforms = {
  youtube: {
    name: 'YouTube',
    example: 'https://www.youtube.com/watch?v=example',
  },
  instagram: {
    name: 'Instagram',
    example: 'https://www.instagram.com/p/example/',
  },
  twitter: {
    name: 'Twitter',
    example: 'https://twitter.com/example/status/1234567890',
  },
  facebook: {
    name: 'Facebook',
    example: 'https://www.facebook.com/example/videos/1234567890',
  },
};

const form = document.getElementById('download-form');
const urlInput = document.getElementById('video-url');
const messageBox = document.getElementById('message');
const platformButtons = document.querySelectorAll('.platform-option');
let selectedPlatform = 'youtube';

platformButtons.forEach(button => {
  button.addEventListener('click', () => {
    platformButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    selectedPlatform = button.dataset.platform;
    urlInput.placeholder = platforms[selectedPlatform].example;
    showMessage(`${platforms[selectedPlatform].name} selected. Paste a link to begin.`, true);
  });
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  const url = urlInput.value.trim();

  if (!url) {
    return showMessage('कृपया एक वैध URL डालें।', false);
  }

  showMessage('Processing your download request...', true);

  try {
    const response = await fetch('/api/download', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, platform: selectedPlatform }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Server error');
    }

    showMessage(`✅ ${platforms[data.platform].name} डाउनलोड के लिए तैयार है!<br><a href="${data.downloadLink}" target="_blank">Download link</a>`, true);
  } catch (error) {
    showMessage(error.message || 'Request failed. Try again.', false);
  }
});

function showMessage(text, success) {
  if (!messageBox) return;
  messageBox.innerHTML = text;
  messageBox.style.color = success ? '#d7ffcc' : '#ffb3b3';
}

showMessage('YouTube selected. Paste a valid media link and click Download.', true);
