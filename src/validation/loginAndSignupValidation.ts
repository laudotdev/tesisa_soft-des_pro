function getId< T extends HTMLElement > (id: string) : T {
    return document.getElementById(id) as T;
}

export function initLogin() {
    // vanila ts
    const emailInput = getId<HTMLInputElement>('email');
    const passwordInput = getId<HTMLInputElement>('password');
    const loginBtn = getId<HTMLInputElement>('loginButton');

    loginBtn.addEventListener('click', () => {
        validateLogin(emailInput, passwordInput);
    });
}

export function validateLogin(email: HTMLInputElement, password: HTMLInputElement) {
   
    let valid: boolean = true;

    if(email.value.trim() === "") {
        email.style.border = "red 1px solid";
        valid = false;
    } else {
         email.style.border = "1px solid #E2E8f0";
    }

    if(password.value.trim() === "") {
        password.style.border = "red 1px solid";
        valid = false;
    } else {
        password.style.border = "1px solid #E2E8f0";
    }

    return valid;
}
