import { useEffect } from 'react';
import { Breadcrumb } from '@/components/Breadcrumb';
import { usePageScript } from '@/hooks/usePageScript';

const TermsCondition = () => {
    usePageScript('/assets/js/editor.highlighted.min.js');
    usePageScript('/assets/js/editor.quill.js');
    usePageScript('/assets/js/editor.katex.min.js');

    useEffect(() => {
        // Editor Js Start
        const quill = new (window as any).Quill('#editor', {
            modules: {
                syntax: true,
                toolbar: '#toolbar-container',
            },
            placeholder: 'Compose an epic...',
            theme: 'snow',
        });
        // Editor Js End
    }, []);

    return (
        <>
            <Breadcrumb title="Terms & Conditions" subTitle="Terms & Conditions" />

            <div className="card basic-data-table rounded-xl overflow-hidden border-0">
                <div className="card-body p-0">
                    {/* Editor Toolbar Start */}
                    <div id="toolbar-container">
                        <span className="ql-formats">
                            <select className="ql-font"></select>
                            <select className="ql-size"></select>
                        </span>
                        <span className="ql-formats">
                            <button className="ql-bold"></button>
                            <button className="ql-italic"></button>
                            <button className="ql-underline"></button>
                            <button className="ql-strike"></button>
                        </span>
                        <span className="ql-formats">
                            <select className="ql-color"></select>
                            <select className="ql-background"></select>
                        </span>
                        <span className="ql-formats">
                            <button className="ql-script" value="sub"></button>
                            <button className="ql-script" value="super"></button>
                        </span>
                        <span className="ql-formats">
                            <button className="ql-header" value="1"></button>
                            <button className="ql-header" value="2"></button>
                            <button className="ql-blockquote"></button>
                            <button className="ql-code-block"></button>
                        </span>
                        <span className="ql-formats">
                            <button className="ql-list" value="ordered"></button>
                            <button className="ql-list" value="bullet"></button>
                            <button className="ql-indent" value="-1"></button>
                            <button className="ql-indent" value="+1"></button>
                        </span>
                        <span className="ql-formats">
                            <button className="ql-direction" value="rtl"></button>
                            <select className="ql-align"></select>
                        </span>
                        <span className="ql-formats">
                            <button className="ql-link"></button>
                            <button className="ql-image"></button>
                            <button className="ql-video"></button>
                            <button className="ql-formula"></button>
                        </span>
                        <span className="ql-formats">
                            <button className="ql-clean"></button>
                        </span>
                    </div>
                    {/* Editor Toolbar End */}
                    {/* Editor start */}
                    <div id="editor">
                        <p className="">This policy explains how 6amMart website and related applications (the &quot;Site&quot;, &quot;we&quot; or &quot;us&quot;) collects, uses, shares and protects the personal information that we collect through this site or different channels. 6amMart has established the site to link up the users </p>
                        <p><br /></p>

                        <h1>Using ChatGPT</h1>
                        <p className="">This policy explains how 6amMart website and related applications (the &quot;Site&quot;, &quot;we&quot; or &quot;us&quot;) collects, uses, shares and protects the personal information that we collect through this site or different channels. 6amMart has established the site to link up the users who need foods or grocery items to be shipped or </p>
                        <p><br /></p>

                        <h1>Intellectual Property</h1>
                        <p className="">This policy explains how 6amMart website and related applications (the &quot;Site&quot;, &quot;we&quot; or &quot;us&quot;) collects, uses, shares and protects the personal information that we collect through this site or different channels. 6amMart has established the site to link up the users who need foods or grocery items to be shipped or delivered by the riders from the affiliated restaurants or shops to the desired location. This policy also applies to any mobile applications that we develop for use </p>
                        <p><br /></p>

                        <h1>Using ChatGPT</h1>
                        <p className="">This policy explains how 6amMart website and related applications (the &quot;Site&quot;, &quot;we&quot; or &quot;us&quot;) collects, uses, shares and protects the personal information that we collect through this site or different channels. 6amMart has established the site to link up the users who need foods or grocery items to be shipped or delivered by the riders from the affiliated restaurants or shops to the desired location. This policy also applies to any mobile applications that we develop for use with </p>
                        <p><br /></p>
                        <p> our services on the Site, and references to this &quot;Site&quot;, &quot;we&quot; or &quot;us&quot; is intended .  grocery items to be shipped or delivered by the riders from the affiliated restaurants or shops to the desired location. This policy also applies to any mobile applications that we develop for use</p>

                        <p>Some initial <strong>bold</strong> text</p>
                        <p><br /></p>
                    </div>
                    {/* Editor End */}

                </div>

                <div className="card-footer p-6 bg-white dark:bg-neutral-700 border border-b border-neutral-200 dark:border-neutral-600 border-end-0 border-start-0">
                    <div className="flex items-center justify-center gap-3">
                        <button type="button" className="border border-danger-600 bg-hover-danger-200 text-danger-600 text-base px-[50px] py-[11px] rounded-lg">
                            Cancel
                        </button>
                        <button type="button" className="btn btn-primary border border-primary-600 text-base px-7 py-3 rounded-lg">
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TermsCondition;
