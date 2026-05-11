import { useEffect } from 'react';
import { Breadcrumb } from '@/components/Breadcrumb';

const FormValidation = () => {
    useEffect(() => {
        (() => {
            "use strict";

            // Fetch all the forms we want to apply custom Bootstrap validation styles to
            const forms = document.querySelectorAll(".needs-validation");

            // Loop over them and prevent submission
            Array.from(forms).forEach((form) => {
                form.addEventListener("submit", (event) => {
                    if (!(form as HTMLFormElement).checkValidity()) {
                        event.preventDefault();
                        event.stopPropagation();
                    }

                    form.classList.add("was-validated");
                }, false);
            });
        })();
    }, []);

    return (
        <>
            <Breadcrumb title="Form Validation" subTitle="Form Validation" />

            <div className="grid grid-cols-12 gap-5">
                <div className="col-span-12">
                    <div className="card border-0">
                        <div className="card-header">
                            <h5 className="text-lg font-semibold mb-0">Input Custom Styles</h5>
                        </div>
                        <div className="card-body">
                            <form className="grid grid-cols-12 gap-4">
                                <div className="md:col-span-6 col-span-12">
                                    <label className="form-label">Input with Placeholder</label>
                                    <input type="text" name="#0" className="form-control" defaultValue="info@gmail.com" required />
                                </div>
                                <div className="md:col-span-6 col-span-12">
                                    <label className="form-label">Medium Size File Input </label>
                                    <input className="border border-neutral-200 dark:border-neutral-600 w-full rounded-lg" type="file" name="#0" />
                                </div>
                                <div className="md:col-span-6 col-span-12">
                                    <label className="form-label">Input with Icon</label>
                                    <input type="email" name="#0" className="form-control" placeholder="Enter Email" required />
                                </div>
                                <div className="md:col-span-6 col-span-12">
                                    <label className="form-label">Input with Payment </label>
                                    <div className="flex">
                                        <span className="inline-flex items-center px-3 border rounded-e-0 border-e-0 rounded-s-md border-neutral-200 dark:border-neutral-600">
                                            <img src="/assets/images/card/payment-icon.png" alt="image" />
                                        </span>
                                        <input type="text" className="form-control grow rounded-ss-none rounded-es-none" placeholder="Card Number" />
                                    </div>
                                </div>
                                <div className="md:col-span-6 col-span-12">
                                    <label className="form-label">Input with Phone </label>
                                    <div className="flex">
                                        <select className="form-select flex-grow-0 rounded-se-none rounded-ee-none border-e-0 w-auto">
                                            <option>US</option>
                                            <option>US</option>
                                            <option>US</option>
                                            <option>US</option>
                                        </select>
                                        <input type="text" name="#0" className="form-control grow rounded-ss-none rounded-es-none" placeholder="+1 (555) 000-0000" />
                                    </div>
                                </div>
                                <div className="md:col-span-6 col-span-12">
                                    <label className="form-label">Input</label>
                                    <div className="flex">
                                        <input type="text" className="form-control grow rounded-se-none rounded-ee-none" placeholder="www.random.com" />
                                        <button type="button" className="inline-flex items-center px-3 border rounded-s-0 border-s-0 rounded-e-md border-neutral-200 dark:border-neutral-600"><iconify-icon icon="lucide:copy"></iconify-icon>Copy</button>
                                    </div>
                                </div>
                                <div className="col-span-12">
                                    <button className="btn btn-primary-600" type="submit">Submit form</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
                <div className="col-span-12">
                    <div className="card border-0">
                        <div className="card-header">
                            <h5 className="text-lg font-semibold mb-0">Input Status</h5>
                        </div>
                        <div className="card-body">
                            <form className="grid grid-cols-12 gap-4">
                                <div className="md:col-span-6 col-span-12">
                                    <label className="form-label">First Name</label>
                                    <div className="icon-field has-validation">
                                        <span className="icon">
                                            <iconify-icon icon="f7:person"></iconify-icon>
                                        </span>
                                        <input type="text" name="#0" className="form-control" placeholder="Enter First Name" required />
                                    </div>
                                </div>
                                <div className="md:col-span-6 col-span-12">
                                    <label className="form-label">Last Name</label>
                                    <div className="icon-field has-validation">
                                        <span className="icon">
                                            <iconify-icon icon="f7:person"></iconify-icon>
                                        </span>
                                        <input type="text" name="#0" className="form-control" placeholder="Enter Last Name" required />
                                    </div>
                                </div>
                                <div className="md:col-span-6 col-span-12">
                                    <label className="form-label">Email</label>
                                    <div className="icon-field has-validation">
                                        <span className="icon">
                                            <iconify-icon icon="mage:email"></iconify-icon>
                                        </span>
                                        <input type="email" name="#0" className="form-control" placeholder="Enter Email" required />
                                    </div>
                                </div>
                                <div className="md:col-span-6 col-span-12">
                                    <label className="form-label">Phone</label>
                                    <div className="icon-field has-validation">
                                        <span className="icon">
                                            <iconify-icon icon="solar:phone-calling-linear"></iconify-icon>
                                        </span>
                                        <input type="text" name="#0" className="form-control" placeholder="+1 (555) 000-0000" required />
                                    </div>
                                </div>
                                <div className="md:col-span-6 col-span-12">
                                    <label className="form-label">Password</label>
                                    <div className="icon-field has-validation">
                                        <span className="icon">
                                            <iconify-icon icon="solar:lock-password-outline"></iconify-icon>
                                        </span>
                                        <input type="password" name="#0" className="form-control" placeholder="*******" required />
                                    </div>
                                </div>
                                <div className="md:col-span-6 col-span-12">
                                    <label className="form-label">Confirm Password</label>
                                    <div className="icon-field has-validation">
                                        <span className="icon">
                                            <iconify-icon icon="solar:lock-password-outline"></iconify-icon>
                                        </span>
                                        <input type="password" name="#0" className="form-control" placeholder="*******" required />
                                    </div>
                                </div>
                                <div className="col-span-12">
                                    <button className="btn btn-primary-600" type="submit">Submit form</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default FormValidation;
