using System.Net;
using System.Net.Mail;

public class EmailService : IEmailService
{
    private readonly IConfiguration _configuration;

    public EmailService(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    public async Task SendOrderDeletedEmail(string toEmail, string customerName, string productName)
    {
        var smtpClient = new SmtpClient(_configuration["EmailSettings:SmtpServer"])
        {
            Port = int.Parse(_configuration["EmailSettings:Port"]),
            Credentials = new NetworkCredential(
                _configuration["EmailSettings:SenderEmail"],
                _configuration["EmailSettings:SenderPassword"]
            ),
            EnableSsl = true
        };

        var mail = new MailMessage
        {
            From = new MailAddress(
                _configuration["EmailSettings:SenderEmail"],
                _configuration["EmailSettings:SenderName"]
            ),
            Subject = "Order Deletion Confirmation",
            Body = $"Dear {customerName},\n\nYour order for {productName} has been deleted.\n\nRegards,\nRaazina Essences",
            IsBodyHtml = false
        };

        mail.To.Add(toEmail);

        await smtpClient.SendMailAsync(mail);
    }
}
