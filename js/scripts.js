/*  Ashkanda Sharma 8989098*/
"use strict";

//we have to add if condition as per page it should work without errors.
$(document).ready(() => {
    // Home Page scripts

    // Initializing bxSlider on HomePage
    if ($('#slider').length) {
        $('#slider').bxSlider({
            auto: true,
            pause: 3000,
            controls: true,
            pager: true,
            mode: 'fade',
            captions: true
        });
    }

    // Animation of hero section 
    if ($('.hero-section').length) {
        $('.hero-section').hide().fadeIn(3000);
    }

    // Initializing jQuery UI Tabs 
    if ($('#tabs').length) {
        $('#tabs').tabs({
            show: { effect: "blind", duration: 800 },
            event: "mouseover"
        });
    }

    // Destination Page scripts
    // Initializing Lightbox 
    if ($('a[data-lightbox]').length) {
        lightbox.option({
            'resizeDuration': 200,
            'wrapAround': true,
            'imageFadeDuration': 600
        });
    }

    // Animate roll-over paragraph
    $(".main-heading").on("mouseenter", (evt) => {
        $(evt.currentTarget).next("p").slideDown(); // show paragraph
    }).on("mouseleave", (evt) => {
        $(evt.currentTarget).next("p").slideUp(); // hide paragraph
    });

    // Contact Page  Scripts

    // Initializing Jquery UI datepicker 
    if ($("#datepicker").length) {
        $("#datepicker").datepicker({
            beforeShowDay: $.datepicker.noWeekends,
            showAnim: "fold",
            showOptions: { direction: "up" },
        });
    }

    // Form Validation 
    if ($("#contactForm").length) {
        // Move focus to first text box
        $("#name").focus();

        // Array of field objects with selector and validation function
        const fields = [
            {
                selector: "#name",
                validate: value => value.trim() !== "",
                errorMessage: "This field is required."
            },
            {
                selector: "#email",
                validate: value => {
                    const emailPattern = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}\b/;
                    return emailPattern.test(value.trim());
                },
                errorMessage: "Must be a valid email address."
            },
            {
                selector: "#phone",
                validate: value => {
                    const phonePattern = /^(\+?\d{1,4}[\s-])?(?!0+\s+$)\d{1,4}[\s-]\d{1,4}[\s-]\d{1,9}$/;
                    return phonePattern.test(value.trim());
                },
                errorMessage: "Must be a valid 10-digit phone number."
            },
            {
                selector: "#message",
                validate: value => value.trim() !== "",
                errorMessage: "This field is required."
            },
            {
                selector: "#datepicker",
                validate: value => value.trim() !== "",
                errorMessage: "This field is required."
            }
        ];

        // Form submit event handler
        $("#contactForm").submit(event => {
            let isValid = true;

            // Loop through each field for validation
            for (const field of fields) {
                const value = $(field.selector).val().trim();
                if (!field.validate(value)) {
                    $(field.selector).next().text(field.errorMessage);
                    isValid = false;
                } else {
                    $(field.selector).next().text("");
                }
                $(field.selector).val(value); // Update the value
            }

            // Prevent form submission if any entries are invalid
            if (!isValid) {
                event.preventDefault();
            } else {
                alert('Form submitted successfully!');
            }
        });
    }
});
