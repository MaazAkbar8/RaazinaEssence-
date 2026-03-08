public interface IEmailService
{
    Task SendOrderDeletedEmail(string toEmail, string customerName, string productName, int productId);
    Task SendForgotPasswordEmail(string toEmail, string resetLink);
}