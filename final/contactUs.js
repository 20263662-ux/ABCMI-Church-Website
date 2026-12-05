
emailjs.init({
    publicKey: "2JoCognyEHh-8dZeN"
});

emailjs.sendForm(
    "service_fsiwmjil",
    "template_avlgzar",
    contactForm
);

const contactForm = document.getElementById("contact-form");
const sendBtn = document.getElementById("send-btn");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    sendBtn.disabled = true;
    sendBtn.textContent = "SENDING...";

    formStatus.textContent = "";

    document.getElementById("time").value =
        new Date().toLocaleString();

    emailjs.sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        contactForm
    )

    .then(function() {

        formStatus.textContent =
            "Your message has been sent successfully!";

        formStatus.style.color = "green";

        contactForm.reset();

    })

    .catch(function(error) {

        formStatus.textContent =
            "Message not sent. Please try again.";

        formStatus.style.color = "red";

        console.log(error);

    })

    .finally(function() {

        sendBtn.disabled = false;
        sendBtn.textContent = "SEND MESSAGE";

    });

});
