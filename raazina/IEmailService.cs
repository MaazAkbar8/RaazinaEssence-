public interface IEmailService
{
    Task SendOrderDeletedEmail(string toEmail, string customerName, string productName);
}