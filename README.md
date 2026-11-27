# Code Snakers — primeira versão

Site responsivo em HTML, CSS e JavaScript. Abra `index.html` no navegador para visualizar.

## Configuração
Edite `config.js`:
- `whatsappNumber`: já configurado para +55 51 99368-4561.
- `calendarBookingUrl`: cole o link público da sua Agenda de horários do Google Calendar.
- `youtubeUrl`: cole o link do seu canal ou playlist do YouTube.

## Google Calendar
Na conta Google usada para administrar as aulas:
1. Abra o Google Calendar em um navegador.
2. Crie uma **Agenda de horários** (Appointment schedule).
3. Defina duração, disponibilidade, intervalos e perguntas de reserva.
4. Copie o link público da página de agendamento.
5. Cole o link em `calendarBookingUrl` no arquivo `config.js`.

O site exibirá a agenda incorporada. Se o Google não permitir a incorporação em algum navegador, use o botão para abrir a página de agendamento em outra aba. A reserva e a confirmação são administradas pelo Google Calendar. Não é necessário compartilhar senha ou credenciais.

## YouTube e cursos
Cole o link do canal ou playlist em `youtubeUrl`. Os cartões de cursos permanecem como "Em breve", como solicitado.

## Publicação
Envie a pasta completa para uma hospedagem estática, mantendo `assets/` e os arquivos juntos. Pode usar GitHub Pages, Netlify ou Vercel.
