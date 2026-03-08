using System.Net;
using System.Net.Mail;
using Microsoft.Extensions.Configuration;

public class EmailService : IEmailService
{
    private readonly IConfiguration _configuration;

    public EmailService(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    public async Task SendOrderDeletedEmail(string toEmail, string customerName, string productName, int productId)
    {
        try
        {
            using (var smtpClient = new SmtpClient(_configuration["EmailSettings:SmtpServer"], int.Parse(_configuration["EmailSettings:Port"])))
            {
                smtpClient.Credentials = new NetworkCredential(
                    _configuration["EmailSettings:SenderEmail"],
                    _configuration["EmailSettings:SenderPassword"]
                );
                smtpClient.EnableSsl = true;

                using (var mail = new MailMessage())
                {
                    mail.From = new MailAddress(
                        _configuration["EmailSettings:SenderEmail"],
                        _configuration["EmailSettings:SenderName"]
                    );

                    mail.To.Add(toEmail);
                    mail.Subject = "Order Submitted Confirmation";

                    // Styled HTML Body
                    mail.Body = $@"
<html>
<head>
<style>
  body {{
      font-family: Arial, sans-serif;
      background-color: #f9f9f9;
      color: #333333;
  }}
  .container {{
      background-color: #ffffff;
      padding: 20px;
      border-radius: 10px;
      border: 1px solid #e0e0e0;
      max-width: 600px;
      margin: auto;
  }}
  .header {{
      font-size: 24px;
      font-weight: bold;
      color: #d4af37; /* golden */
      margin-bottom: 10px;
  }}
  .content {{
      font-size: 16px;
      line-height: 1.5;
      margin-bottom: 20px;
  }}
  .highlight {{
      color: #d4af37;
      font-weight: bold;
  }}
  .footer {{
      font-size: 14px;
      color: #777777;
      border-top: 1px solid #e0e0e0;
      padding-top: 10px;
  }}
</style>
</head>
<body>
  <div class='container'>
    <div class='header'>Hello {customerName}!</div>
    <div class='content'>
      Your order has been successfully submitted.<br><br>
      <strong>Product Name:</strong> <span class='highlight'>{productName}</span><br>
      <strong>Order ID:</strong> <span class='highlight'>{productId}</span>
    </div>
    <div class='footer'>
      Regards,<br>
      <strong>Raazina Essences</strong>
    </div>
  </div>
</body>
</html>";

                    mail.IsBodyHtml = true; // Important for HTML formatting

                    await smtpClient.SendMailAsync(mail);
                }
            }
        }
        catch (Exception ex)
        {
            Console.WriteLine("Email send error: " + ex.ToString());
            throw; // optional: rethrow if you want the 500 to propagate
        }
    }

    // forgot paasworld mail sending work

    public async Task SendForgotPasswordEmail(string toEmail, string resetLink)
    {
        try
        {
            using var smtpClient = new SmtpClient(
                _configuration["EmailSettings:SmtpServer"],
                int.Parse(_configuration["EmailSettings:Port"]));

            smtpClient.Credentials = new NetworkCredential(
                _configuration["EmailSettings:SenderEmail"],
                _configuration["EmailSettings:SenderPassword"]);

            smtpClient.EnableSsl = true;

            using var mail = new MailMessage();
            mail.From = new MailAddress(
                _configuration["EmailSettings:SenderEmail"],
                _configuration["EmailSettings:SenderName"]);

            mail.To.Add(toEmail);
            mail.Subject = "Reset Your Password";
            mail.IsBodyHtml = true;

            // Show the email inside body
            mail.Body = $@"
            <p>Hello,</p>
            <p>You requested a password reset for your account: <strong>{toEmail}</strong></p>
            <p>Click here to reset your password:</p>
            <p><a href='{resetLink}'>Reset Password</a></p>
            <p>If you didn't request this, please ignore this email.</p>
            <br/>
            <p>Raazina Essences</p>";

            await smtpClient.SendMailAsync(mail);
            Console.WriteLine("Forgot password email sent to: " + toEmail);
        }
        catch (Exception ex)
        {
            Console.WriteLine("Email send error: " + ex.ToString());
            throw;
        }
    }




}
