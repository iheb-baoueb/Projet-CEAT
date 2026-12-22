$("#contactForm").validator().on("submit", function (event) {
    if (event.isDefaultPrevented()) {
        // handle the invalid form...
        formError();
        submitMSG(false, "Veuillez remplir le formulaire correctement.");
    } else {
        // everything looks good!
        event.preventDefault();
        submitForm();
    }
});


function submitForm() {
    // Initiate Variables With Form Content
    var name = $("#name").val();
    var company = $("#company").val();
    var email = $("#email").val();
    var phone = $("#phone").val();
    var message = $("#message").val();

    var submitBtn = $("#submit");
    var originalBtnText = submitBtn.text();

    // Disable button and show sending status
    submitBtn.prop("disabled", true).text("Envoi en cours...");

    $.ajax({
        type: "POST",
        url: "php/form-process.php",
        data: {
            name: name,
            company: company,
            email: email,
            phone: phone,
            message: message
        },
        success: function (text) {
            if (text == "success") {
                formSuccess();
            } else {
                formError();
                submitMSG(false, text);
            }
            // Re-enable button
            submitBtn.prop("disabled", false).text(originalBtnText);
        },
        error: function (xhr) {
            formError();
            var errorMessage = xhr.status === 500
                ? "Le serveur ne peut pas envoyer le message. Le service SMTP doit être configuré."
                : (xhr.responseText || "Erreur réseau. Veuillez réessayer.");
            submitMSG(false, errorMessage);
            submitBtn.prop("disabled", false).text(originalBtnText);
        }
    });
}

function formSuccess() {
    $("#contactForm")[0].reset();
    submitMSG(true, "Message envoyé avec succès !");
}

function formError() {
    $("#contactForm").removeClass().addClass('shake animated').one('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend', function () {
        $(this).removeClass();
    });
}

function submitMSG(valid, msg) {
    var msgClasses;
    if (valid) {
        msgClasses = "h4 text-center tada animated text-success mt-3";
    } else {
        msgClasses = "h4 text-center text-danger mt-3";
    }
    // Update content and ensure it's visible by removing 'hidden' if present
    $("#msgSubmit").removeClass().addClass(msgClasses).text(msg).css("display", "block");
}