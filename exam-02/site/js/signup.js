form.onsubmit = async (e) => {
  e.preventDefault();

  if (!fio.value.trim() || !phone.value.trim() || !email.value.trim() || !course.value) {
    msg.textContent = 'Заполните все поля';
    return;
  }

  if (!agree.checked) {
    msg.textContent = 'Нужно поставить согласие';
    return;
  }

  try {
    const res = await fetch('../server/save.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fio: fio.value.trim(),
        phone: phone.value.trim(),
        email: email.value.trim(),
        course: course.value,
        agree: agree.checked
      })
    });

    const text = await res.text();
    let result;
    try {
      result = JSON.parse(text);
    } catch {
      msg.textContent = `Сервер вернул не JSON (HTTP ${res.status}): ${text.slice(0, 200)}`;
      return;
    }

    msg.textContent = result.message || result.error || 'Неизвестный ответ сервера';
    if (result.ok) {
      form.reset();
    }
  } catch (err) {
    msg.textContent = 'Не удалось подключиться к серверу: ' + err.message;
  }
};