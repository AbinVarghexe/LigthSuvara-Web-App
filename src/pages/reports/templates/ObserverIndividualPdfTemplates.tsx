

const MALAYALAM_FONT = "'Noto Sans Malayalam', 'NotoSansMalayalam', 'Inter', Arial, sans-serif";

const MALAYALAM_MONTHS = [
    "ജനുവരി", "ഫെബ്രുവരി", "മാർച്ച്", "ഏപ്രിൽ", "മേയ്", "ജൂൺ",
    "ജൂലൈ", "ഓഗസ്റ്റ്", "സെപ്റ്റംബർ", "ഒക്ടോബർ", "നവംബർ", "ഡിസംബർ"
];

function getMalayalamExamDates(eventDate: string | null | undefined) {
    const d = eventDate ? new Date(eventDate) : null;
    if (!d || isNaN(d.getTime())) {
        return {
            fullExamDate: "2026 ഫെബ്രുവരി 8-ാം തീയതി",
            examMonthDay: "ഫെബ്രുവരി 8-ാം തീയതി",
            examDayOnly: "8-ാം തീയതി",
            nextMonthDay: "ഫെബ്രുവരി 9-ാം തീയതി",
            nextDayOnly: "9-ാം തീയതി",
        };
    }
    const next = new Date(d);
    next.setDate(d.getDate() + 1);
    const sameMonth = next.getMonth() === d.getMonth();

    return {
        fullExamDate: `${d.getFullYear()} ${MALAYALAM_MONTHS[d.getMonth()]} ${d.getDate()}-ാം തീയതി`,
        examMonthDay: `${MALAYALAM_MONTHS[d.getMonth()]} ${d.getDate()}-ാം തീയതി`,
        examDayOnly: `${d.getDate()}-ാം തീയതി`,
        nextMonthDay: `${MALAYALAM_MONTHS[next.getMonth()]} ${next.getDate()}-ാം തീയതി`,
        nextDayOnly: sameMonth
            ? `${next.getDate()}-ാം തീയതി`
            : `${MALAYALAM_MONTHS[next.getMonth()]} ${next.getDate()}-ാം തീയതി`,
    };
}

function formatShortDate(date: Date = new Date()): string {
    const dd = String(date.getDate()).padStart(2, '0');
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const yyyy = date.getFullYear();
    return `${dd}-${mm}-${yyyy}`;
}

// Official Suvara Malayalam Letterhead (for Invigilator Duty Order & Vicar Letter)
const SuvaraMalayalamHeader = ({ logoBase64 }: { logoBase64?: string }) => (
    <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingBottom: '12px',
        borderBottom: '1.5px solid #1e293b',
        marginBottom: '16px'
    }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
            {logoBase64 && (
                <img
                    src={logoBase64}
                    alt="Suvara Logo"
                    style={{ height: '72px', width: 'auto', objectFit: 'contain' }}
                />
            )}
        </div>
        <div style={{ textAlign: 'right', lineHeight: '1.45' }}>
            <div style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a', letterSpacing: '0.5px' }}>
                സുവാറ
            </div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>
                വിശ്വാസജീവിത പരിശീലന കേന്ദ്രം
            </div>
            <div style={{ fontSize: '11.5px', fontWeight: 600, color: '#334155' }}>
                കാഞ്ഞിരപ്പള്ളി - 686 507
            </div>
            <div style={{ fontSize: '11px', fontWeight: 600, color: '#334155' }}>
                ഫോൺ: 8589985712, 8547547317
            </div>
        </div>
    </div>
);

// Common header for English admin/submission reports
const CommonHeader = ({ logoBase64, title }: { logoBase64?: string, title: string }) => (
    <div style={{
        display: 'flex',
        alignItems: 'center',
        paddingBottom: '24px',
        borderBottom: '2px solid #e2e8f0',
        marginBottom: '32px'
    }}>
        {logoBase64 && (
            <img
                src={logoBase64}
                alt="Suvara Logo"
                style={{ height: '70px', marginRight: '24px', objectFit: 'contain' }}
            />
        )}
        <div>
            <div style={{ fontSize: '28px', fontWeight: 800, color: '#1e3a8a', letterSpacing: '1px', marginBottom: '4px' }}>
                SUVARA
            </div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Centre for Catechisis, Eparchy of Kanjirapally
            </div>
            <div style={{ marginTop: '8px', display: 'inline-block', backgroundColor: '#eff6ff', color: '#1d4ed8', padding: '4px 12px', borderRadius: '4px', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase' }}>
                {title}
            </div>
        </div>
    </div>
);

// Helper to get Malayalam honorifics from teacher gender and name
function getMalayalamHonorifics(gender?: string, name?: string) {
    const trimmedName = (name || "").trim();
    const isSister = /^((rev\.?\s*)?(sr|sister)([\s.,]|$))/i.test(trimmedName);
    if (isSister) {
        return {
            salutation: "പ്രിയ ബഹു. സിസ്റ്റർ,",
            accusative: "സിസ്റ്ററിനെ",
            dative: "സിസ്റ്ററിന്",
        };
    }

    const g = (gender || "").trim().toLowerCase();
    if (g === "male" || g === "sir" || g === "m") {
        return {
            salutation: "പ്രിയ ബഹു. സർ,",
            accusative: "സാറിനെ",
            dative: "സാറിന്",
        };
    }
    if (g === "female" || g === "f") {
        return {
            salutation: "പ്രിയ ബഹു. ടീച്ചർ,",
            accusative: "ടീച്ചറിനെ",
            dative: "ടീച്ചറിന്",
        };
    }
    return {
        salutation: "പ്രിയ ബഹു. സിസ്റ്റർ/ടീച്ചർ/സർ,",
        accusative: "സിസ്റ്ററിനെ/ടീച്ചറിനെ/സാറിനെ",
        dative: "സിസ്റ്ററിന്/സാറിന്/ടീച്ചറിന്",
    };
}

// --- Duty Order Template (For Observer - Invigilator Format) ---
export const ObserverDutyOrderPdfTemplate = ({ assignment, logoBase64, signatureBase64, eventDate }: any) => {
    const todayDate = formatShortDate();
    const dates = getMalayalamExamDates(eventDate);
    const examDateText = dates.fullExamDate;
    const honorific = getMalayalamHonorifics(assignment.teacherGender, assignment.teacherName);

    return (
        <div id="observer-duty-pdf" style={{
            padding: '28px 36px',
            backgroundColor: '#ffffff',
            width: '640px',
            color: '#0f172a',
            fontFamily: MALAYALAM_FONT,
            boxSizing: 'border-box',
            position: 'relative',
            fontSize: '11px',
            lineHeight: '1.7'
        }}>
            <SuvaraMalayalamHeader logoBase64={logoBase64} />

            {/* To Section */}
            <div style={{ marginBottom: '14px', fontSize: '12px', lineHeight: '1.6' }}>
                <div style={{ fontWeight: 600, marginBottom: '2px' }}>To</div>
                <div style={{ paddingLeft: '16px', fontWeight: 700, color: '#0f172a' }}>
                    {assignment.teacherName}
                </div>
            </div>

            <div style={{ marginBottom: '10px', fontWeight: 600 }}>
                {honorific.salutation}
            </div>

            <div style={{ textAlign: 'justify', textIndent: '36px', marginBottom: '10px', lineHeight: '1.75' }}>
                <strong style={{ fontWeight: 700 }}>{examDateText} ഉച്ചകഴിഞ്ഞ് 1.30 മുതൽ 4.00 വരെ</strong>യുള്ള സമയത്ത് നടത്തുന്ന സെന്റ് തോമസ് വിഭാഗത്തിന്റെ വാർഷികപ്പരീക്ഷയുടെയും സെന്റ് ഡൊമിനിക് സാവിയോ, സെന്റ് അൽഫോൻസാ വിഭാഗങ്ങളുടെ മത്സരപ്പരീക്ഷയുടെയും സൂപ്പർവൈസറായി {honorific.accusative}{' '}
                <strong style={{ fontWeight: 700 }}>
                    {assignment.targetSchoolName}
                </strong>{' '}
                സൺഡേ സ്കൂളിലേക്ക് നിയമിച്ചിരിക്കുന്ന വിവരം അറിയിക്കുന്നു.
            </div>

            <div style={{ textAlign: 'justify', textIndent: '36px', marginBottom: '10px', lineHeight: '1.75' }}>
                പരീക്ഷാദിവസം ഉച്ചകഴിഞ്ഞ് 1.00 നെങ്കിലും സ്ഥലത്തെത്തി ബഹു. വികാരിയച്ചനെ (അദ്ദേഹത്തിന്റെ അഭാവത്തിൽ പ്രഥമാദ്ധ്യാപകനെ) ഈ സാക്ഷ്യപത്രം കാണിക്കുകയും പരീക്ഷാമേൽനോട്ടത്തിന് മുഴുവൻ സമയവും ഹാളിൽ ഉണ്ടായിരിക്കുകയും ചെയ്യുമല്ലോ. പരീക്ഷ കഴിഞ്ഞാലുടൻതന്നെ <strong style={{ fontWeight: 700 }}>പത്ത്, പന്ത്രണ്ട് ക്ലാസ്സുകളുടെയും മത്സരപ്പരീക്ഷകളുടെയും ഉത്തരക്കടലാസ്സും രജിസ്ട്രേഷൻ ഫോമുകളും</strong> പ്രത്യേകം കവറുകളിൽ പായ്ക്ക് ചെയ്ത് അന്നുതന്നെ ഫൊറോനാ കേന്ദ്രത്തിലെത്തിക്കുമല്ലോ.
            </div>

            <div style={{ textAlign: 'justify', textIndent: '36px', marginBottom: '10px', lineHeight: '1.75' }}>
                ഏതെങ്കിലും പ്രത്യേക കാരണത്താൽ സൂപ്പർവിഷന് പോകാൻ സാധിക്കുകയില്ലെങ്കിൽ ബഹുമാനപ്പെട്ട വികാരിയച്ചനെ മുൻകൂട്ടി വിവരം അറിയിച്ച്, പരീക്ഷാമേൽനോട്ടത്തിൽ പരിചയമുള്ള മറ്റൊരു അദ്ധ്യാപകനെ/അദ്ധ്യാപികയെ പ്രസ്തുത സ്ഥലത്തേക്ക് അയക്കാൻ വേണ്ട ഏർപ്പാടുകൾ ചെയ്യുമല്ലോ.
            </div>

            {/* App Access Code Box */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: '#f8fafc',
                border: '1.5px dashed #3b82f6',
                borderRadius: '6px',
                padding: '8px 16px',
                margin: '10px 0 12px 0'
            }}>
                <div>
                    <div style={{ fontSize: '10px', fontWeight: 700, color: '#1e40af', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        App Access Code / ആപ്പ് ആക്സസ് കോഡ്
                    </div>
                    <div style={{ fontSize: '10px', color: '#475569' }}>
                        ലൈറ്റ് സുവാറ ആപ്പിൽ റിപ്പോർട്ട് സമർപ്പിക്കാൻ ഈ കോഡ് ഉപയോഗിക്കുക
                    </div>
                </div>
                <div style={{ fontSize: '20px', fontWeight: 800, color: '#1d4ed8', letterSpacing: '3px', fontFamily: 'monospace' }}>
                    {assignment.accessCode}
                </div>
            </div>

            <div style={{ marginBottom: '6px' }}>
                സഹായസഹകരണങ്ങൾക്ക് നന്ദി രേഖപ്പെടുത്തിക്കൊണ്ട്,
            </div>
            <div style={{ textAlign: 'right', paddingRight: '60px', marginBottom: '18px' }}>
                സ്നേഹത്തോടെ,
            </div>

            {/* Footer Place/Date & Director Signature */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px' }}>
                <div style={{ fontSize: '11px', lineHeight: '1.5' }}>
                    <div style={{ fontWeight: 600 }}>കാഞ്ഞിരപ്പള്ളി</div>
                    <div>{todayDate}</div>
                </div>
                <div style={{ textAlign: 'center', fontSize: '11.5px', lineHeight: '1.4' }}>
                    {signatureBase64 ? (
                        <img
                            src={signatureBase64}
                            alt="Director Signature"
                            style={{ height: '38px', width: 'auto', objectFit: 'contain', margin: '0 auto 2px auto', display: 'block' }}
                        />
                    ) : (
                        <div style={{ height: '24px' }}></div>
                    )}
                    <div style={{ fontWeight: 700 }}>ഫാ. തോമസ് വാളന്മനാൽ</div>
                    <div>രൂപതാ ഡയറക്ടർ</div>
                </div>
            </div>

            {/* Numbered Instructions */}
            <div style={{ borderTop: '1px solid #cbd5e1', paddingTop: '10px', fontSize: '10px', lineHeight: '1.55', color: '#1e293b' }}>
                {[
                    "പരീക്ഷയ്ക്ക് 15 മിനിറ്റ് മുമ്പ് കുട്ടികൾക്ക് അവരവരുടെ Facing Sheet-നൽകി പരീക്ഷാഹാളിലേക്ക് പ്രവേശിപ്പിക്കുക.",
                    "ഉത്തരപേപ്പറിൽ ഇടവകയുടെ സീലോ, കുട്ടിയുടെ വ്യക്തിപരമായ വിവരങ്ങളോ ചേർക്കാൻ പാടില്ല.",
                    "രൂപതാ കേന്ദ്രത്തിൽ നിന്നും നല്കിയിരിക്കുന്ന Facing Sheet-കൃത്യമായി പൂരിപ്പിച്ചത് പരീക്ഷയുടെ അവസാനം ഉത്തരപേപ്പറിൽ ശരിയായി കെട്ടിവയ്ക്കാൻ കുട്ടികൾക്ക് നിർദ്ദേശം നൽകുക.",
                    `ഉത്തരക്കടലാസ്സുകൾ സൂപ്പർവൈസർ തന്നെ ${dates.examMonthDay} ഫൊറോനാ കേന്ദ്രത്തിൽ എത്തിച്ചു സഹായിക്കുമല്ലോ. ${dates.nextDayOnly} ഫൊറോനാകേന്ദ്രങ്ങളിൽ നിന്ന് ഉത്തരക്കടലാസുകൾ ഒന്നിച്ചു ശേഖരിക്കുന്നതാണ്.`,
                    `കാഞ്ഞിരപ്പള്ളി ഫൊറോനായിലെ ഉത്തരക്കടലാസുകൾ ${dates.examDayOnly} തന്നെ രൂപതാ കേന്ദ്രത്തിൽ ഏല്പിക്കുവാൻ സൂപ്പർവൈസറായി ശുശ്രൂഷ ചെയ്യുന്നയാൾ പ്രത്യേകം ശ്രദ്ധിക്കുമല്ലോ.`,
                    "മത്സരപ്പരീക്ഷകളുടെ ഉത്തരക്കടലാസ് ക്ലാസ്സടിസ്ഥാനത്തിൽ പായ്ക്ക് ചെയ്യേണ്ടതാണ്.",
                    "ഉത്തരക്കടലാസുകൾ തുടർച്ചയായ രജിസ്റ്റർ നമ്പർ അനുസരിച്ച് പായ്ക്ക് ചെയ്യാൻ അഭ്യർത്ഥിക്കുന്നു."
                ].map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', marginBottom: idx < 6 ? '3px' : '0' }}>
                        <span style={{ minWidth: '18px', fontWeight: 600 }}>{idx + 1}.</span>
                        <span style={{ flex: 1 }}>{item}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- Vicar Letter Template (Incoming & Outgoing Observers for a Parish) ---
export const ObserverVicarPdfTemplate = ({
    parishName,
    incomingAssignment,
    incomingAssignments = [],
    outgoingAssignments = [],
    logoBase64,
    signatureBase64,
    eventDate
}: any) => {
    const todayDate = formatShortDate();
    const dates = getMalayalamExamDates(eventDate);
    const examDateText = dates.fullExamDate;

    const incomingList =
        incomingAssignments && incomingAssignments.length > 0
            ? incomingAssignments
            : incomingAssignment
                ? [incomingAssignment]
                : [];

    const singleIncoming = incomingList[0] || null;
    const incomingHonorific = getMalayalamHonorifics(singleIncoming?.teacherGender, singleIncoming?.teacherName);

    const incomingSchool = singleIncoming?.sourceSchoolName || "................................................";
    const incomingTeacher = singleIncoming?.teacherName || "................................................";

    const hasOutgoing = outgoingAssignments && outgoingAssignments.length > 0;
    const outgoingTargetSchools = hasOutgoing
        ? Array.from(new Set(outgoingAssignments.map((o: any) => o.targetSchoolName).filter(Boolean))).join(", ")
        : "................................................";
    const outgoingTeachers = hasOutgoing
        ? outgoingAssignments.length === 1
            ? `${outgoingAssignments[0].teacherName}ന്`
            : outgoingAssignments.map((o: any) => o.teacherName).join(", ")
        : "................................................";

    return (
        <div id="observer-vicar-pdf" style={{
            padding: '32px 40px',
            backgroundColor: '#ffffff',
            width: '640px',
            color: '#0f172a',
            fontFamily: MALAYALAM_FONT,
            boxSizing: 'border-box',
            position: 'relative',
            fontSize: '11.5px',
            lineHeight: '1.75'
        }}>
            <SuvaraMalayalamHeader logoBase64={logoBase64} />

            {/* To Section */}
            <div style={{ marginBottom: '18px', fontSize: '12.5px', lineHeight: '1.65' }}>
                <div style={{ fontWeight: 600, marginBottom: '2px' }}>To</div>
                <div style={{ paddingLeft: '24px', fontWeight: 700, color: '#0f172a' }}>
                    Rev. Fr. Vicar
                </div>
                <div style={{ paddingLeft: '24px', fontWeight: 700, color: '#1e293b' }}>
                    {parishName}
                </div>
            </div>

            <div style={{ marginBottom: '14px', fontWeight: 600 }}>
                പ്രിയ ബഹുമാനപ്പെട്ട അച്ചാ,
            </div>

            <div style={{ textAlign: 'justify', textIndent: '36px', marginBottom: '14px', lineHeight: '1.8' }}>
                <strong style={{ fontWeight: 700 }}>{examDateText} ഞായറാഴ്ച ഉച്ചകഴിഞ്ഞ് 1.30 മുതൽ 4.00 വരെ</strong> നടക്കുന്ന സെന്റ് തോമസ് വിഭാഗത്തിന്റെ വാർഷികപ്പരീക്ഷയുടെയും സെന്റ് ഡൊമിനിക് സാവിയോ, സെന്റ് അൽഫോൻസാ വിഭാഗങ്ങളുടെ മത്സരപ്പരീക്ഷയുടെയും{' '}
                {incomingList.length > 1 ? (
                    <>
                        സൂപ്പർവൈസർമാരായി{' '}
                        {incomingList.map((inc: any, idx: number) => (
                            <span key={inc.id || idx}>
                                {idx > 0 && ', '}
                                <strong style={{ fontWeight: 700 }}>
                                    {inc.sourceSchoolName || "................................................"}
                                </strong>{' '}
                                സൺഡേ സ്കൂളിലെ{' '}
                                <strong style={{ fontWeight: 700 }}>
                                    {inc.teacherName || "................................................"}
                                </strong>
                            </span>
                        ))}{' '}
                        എന്നിവരെ നിയമിച്ചിരിക്കുന്നു. ഇവർക്ക് ആവശ്യമായ സഹായസഹകരണങ്ങൾ നല്‌കുമല്ലോ.
                    </>
                ) : (
                    <>
                        സൂപ്പർവൈസറായി{' '}
                        <strong style={{ fontWeight: 700 }}>
                            {incomingSchool}
                        </strong>{' '}
                        സൺഡേ സ്കൂളിലെ{' '}
                        <strong style={{ fontWeight: 700 }}>
                            {incomingTeacher}
                        </strong>{' '}
                        നിയമിച്ചിരിക്കുന്നു. {incomingHonorific.dative} ആവശ്യമായ സഹായസഹകരണങ്ങൾ നല്‌കുമല്ലോ.
                    </>
                )}
            </div>

            <div style={{ textAlign: 'justify', textIndent: '36px', marginBottom: '18px', lineHeight: '1.8' }}>
                ആ സൺഡേസ്കൂളിൽ നിന്നും{' '}
                <strong style={{ fontWeight: 700 }}>
                    {outgoingTargetSchools}
                </strong>{' '}
                സൺഡേ സ്കൂളിലേക്ക് സൂപ്പർവൈസറായി നിയമിച്ചിരിക്കുന്ന{' '}
                <strong style={{ fontWeight: 700 }}>
                    {outgoingTeachers}
                </strong>{' '}
                സൂപ്പർവിഷന് പോകാൻ എന്തെങ്കിലും അസൗകര്യമുണ്ടായാൽ ദയവായി പരീക്ഷാമേൽനോട്ടത്തിൽ പരിചയമുള്ള മറ്റൊരു അദ്ധ്യാപകനെ/അദ്ധ്യാപികയെ അവിടെ നിന്ന് മേൽപ്പറഞ്ഞ സ്ഥലത്തേക്ക് അയയ്ക്കണമെന്ന് അഭ്യർത്ഥിക്കുന്നു.
            </div>

            <div style={{ textAlign: 'right', paddingRight: '60px', marginBottom: '24px' }}>
                സ്നേഹത്തോടെ,
            </div>

            {/* Footer Place/Date & Director Signature */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px' }}>
                <div style={{ fontSize: '11.5px', lineHeight: '1.5' }}>
                    <div style={{ fontWeight: 600 }}>കാഞ്ഞിരപ്പള്ളി</div>
                    <div>{todayDate}</div>
                </div>
                <div style={{ textAlign: 'center', fontSize: '12px', lineHeight: '1.4' }}>
                    {signatureBase64 ? (
                        <img
                            src={signatureBase64}
                            alt="Director Signature"
                            style={{ height: '40px', width: 'auto', objectFit: 'contain', margin: '0 auto 2px auto', display: 'block' }}
                        />
                    ) : (
                        <div style={{ height: '28px' }}></div>
                    )}
                    <div style={{ fontWeight: 700 }}>ഫാ. തോമസ് വാളന്മനാൽ</div>
                    <div>രൂപതാ ഡയറക്ടർ</div>
                </div>
            </div>

            {/* Numbered Instructions */}
            <div style={{ borderTop: '1px solid #cbd5e1', paddingTop: '14px', fontSize: '11px', lineHeight: '1.65', color: '#1e293b' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '6px' }}>
                    <span style={{ minWidth: '20px', fontWeight: 600 }}>1.</span>
                    <span style={{ flex: 1 }}><strong style={{ fontWeight: 700 }}>പത്ത്, പന്ത്രണ്ട് ക്ലാസ്സുകളിലെയും മത്സരപ്പരീക്ഷകളുടെയും</strong> ഉത്തരക്കടലാസുകൾ പായ്ക്ക് ചെയ്ത് സൂപ്പർവൈസറായി വരുന്ന അധ്യാപകന്റെ/അധ്യാപികയുടെ പക്കൽ ഫൊറോനാ കേന്ദ്രത്തിലേയ്ക്ക് കൊടുത്തയയ്ക്കുമല്ലോ. അവ {dates.nextMonthDay} ഫൊറോനാ കേന്ദ്രങ്ങളിൽ നിന്ന് ശേഖരിക്കുന്നതാണ്.</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '6px' }}>
                    <span style={{ minWidth: '20px', fontWeight: 600 }}>2.</span>
                    <span style={{ flex: 1 }}>കാഞ്ഞിരപ്പള്ളി ഫൊറോനായിലെ ഉത്തരക്കടലാസ് {dates.examMonthDay} തന്നെ സൂപ്പർവൈസർമാർ രൂപതാ കേന്ദ്രത്തിൽ ഏല്പിക്കേണ്ടതാണ്.</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', fontWeight: 700 }}>
                    <span style={{ minWidth: '20px' }}>3.</span>
                    <span style={{ flex: 1 }}>സൂപ്പർവൈസറായി വരുന്ന ആളിന് യാത്രാചെലവ് കൊടുക്കുന്ന കാര്യം മറക്കില്ലല്ലോ.</span>
                </div>
            </div>
        </div>
    );
};

// --- Admin Report Template (For Office) ---
export const ObserverAdminPdfTemplate = ({ assignment, logoBase64, eventDate }: any) => {
    const todayDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });

    return (
        <div id="observer-admin-pdf" style={{
            padding: '40px 50px',
            backgroundColor: '#ffffff',
            width: '600px',
            color: '#0f172a',
            fontFamily: "'Inter', Arial, sans-serif",
            boxSizing: 'border-box',
            position: 'relative'
        }}>
            <style>
                {`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');`}
            </style>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '6px', background: 'linear-gradient(90deg, #475569, #0f172a)' }}></div>

            <CommonHeader logoBase64={logoBase64} title="Assignment Record (Admin)" />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px' }}>
                <div>
                    <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.5px' }}>Record ID</div>
                    <div style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', fontFamily: 'monospace' }}>{assignment.id}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.5px' }}>Generated On</div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#334155' }}>{todayDate}</div>
                </div>
            </div>

            <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden', marginBottom: '32px' }}>
                <div style={{ backgroundColor: '#f8fafc', padding: '12px 20px', borderBottom: '1px solid #e2e8f0', fontWeight: 700, color: '#1e293b', fontSize: '14px' }}>
                    Assignment Details
                </div>
                <div style={{ padding: '20px' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                        <tbody>
                            <tr>
                                <td style={{ padding: '10px 0', color: '#64748b', width: '140px', borderBottom: '1px dashed #e2e8f0' }}>Observer Name</td>
                                <td style={{ padding: '10px 0', color: '#0f172a', fontWeight: 700, borderBottom: '1px dashed #e2e8f0', fontSize: '15px' }}>{assignment.teacherName}</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '12px 0 10px', color: '#64748b', borderBottom: '1px dashed #e2e8f0' }}>Home Parish/School</td>
                                <td style={{ padding: '12px 0 10px', color: '#334155', fontWeight: 500, borderBottom: '1px dashed #e2e8f0' }}>{assignment.sourceSchoolName}</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '12px 0 10px', color: '#64748b', borderBottom: '1px dashed #e2e8f0' }}>Assigned School</td>
                                <td style={{ padding: '12px 0 10px', color: '#1d4ed8', fontWeight: 700, borderBottom: '1px dashed #e2e8f0', fontSize: '15px' }}>{assignment.targetSchoolName}</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '12px 0 10px', color: '#64748b', borderBottom: '1px dashed #e2e8f0' }}>Academic Year</td>
                                <td style={{ padding: '12px 0 10px', color: '#334155', fontWeight: 600, borderBottom: '1px dashed #e2e8f0' }}>{assignment.academicYear}</td>
                            </tr>
                            {eventDate && (
                                <tr>
                                    <td style={{ padding: '12px 0 10px', color: '#64748b', borderBottom: '1px dashed #e2e8f0' }}>Event Expiration</td>
                                    <td style={{ padding: '12px 0 10px', color: '#334155', fontWeight: 600, borderBottom: '1px dashed #e2e8f0' }}>{new Date(eventDate).toLocaleDateString()}</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '20px' }}>
                <div style={{ flex: 1, border: '1px solid #e2e8f0', borderRadius: '8px', padding: '20px', backgroundColor: '#f8fafc' }}>
                    <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.5px', marginBottom: '8px' }}>Security Code</div>
                    <div style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', letterSpacing: '2px', fontFamily: 'monospace' }}>{assignment.accessCode}</div>
                </div>
                <div style={{ flex: 1, border: '1px solid #e2e8f0', borderRadius: '8px', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.5px', marginBottom: '8px' }}>Status</div>
                    <div style={{ display: 'inline-block', backgroundColor: '#dcfce7', color: '#166534', padding: '4px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: 700, border: '1px solid #bbf7d0', alignSelf: 'flex-start' }}>ACTIVE ASSIGNMENT</div>
                </div>
            </div>

            <div style={{ position: 'absolute', bottom: '30px', left: 0, right: 0, textAlign: 'center', fontSize: '10px', color: '#94a3b8' }}>
                Internal Administrative Document • Not for public distribution
            </div>
        </div>
    );
};

// --- Submission Report Template (For Observer Report Export) ---
export const ObserverSubmissionReportPdfTemplate = ({ assignment, logoBase64 }: any) => {
    const todayDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    const submissionDate = assignment.remarksSubmittedAt
        ? new Date((assignment.remarksSubmittedAt.seconds || assignment.remarksSubmittedAt) * 1000).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
        : 'N/A';

    return (
        <div id="observer-submission-pdf" style={{
            padding: '40px 50px',
            backgroundColor: '#ffffff',
            width: '600px',
            color: '#0f172a',
            fontFamily: "'Inter', Arial, sans-serif",
            boxSizing: 'border-box',
            position: 'relative'
        }}>
            <style>
                {`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');`}
            </style>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '6px', background: 'linear-gradient(90deg, #312e81, #4f46e5)' }}></div>

            <CommonHeader logoBase64={logoBase64} title="Observer Submission Report" />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px' }}>
                <div>
                    <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.5px' }}>Assignment ID</div>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a', fontFamily: 'monospace' }}>{assignment.id}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.5px' }}>Generated On</div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#334155' }}>{todayDate}</div>
                </div>
            </div>

            {/* Section 1: Overview */}
            <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden', marginBottom: '24px' }}>
                <div style={{ backgroundColor: '#f8fafc', padding: '12px 20px', borderBottom: '1px solid #e2e8f0', fontWeight: 700, color: '#1e293b', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    General Information
                </div>
                <div style={{ padding: '16px 20px' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                        <tbody>
                            <tr>
                                <td style={{ padding: '8px 0', color: '#64748b', width: '140px', borderBottom: '1px dashed #e2e8f0' }}>Observer Name</td>
                                <td style={{ padding: '8px 0', color: '#1e1b4b', fontWeight: 700, borderBottom: '1px dashed #e2e8f0', fontSize: '14px' }}>{assignment.teacherName}</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '8px 0', color: '#64748b', borderBottom: '1px dashed #e2e8f0' }}>From (Home School)</td>
                                <td style={{ padding: '8px 0', color: '#334155', fontWeight: 500, borderBottom: '1px dashed #e2e8f0' }}>{assignment.sourceSchoolName}</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '8px 0', color: '#64748b', borderBottom: '1px dashed #e2e8f0' }}>Assigned School</td>
                                <td style={{ padding: '8px 0', color: '#4f46e5', fontWeight: 700, borderBottom: '1px dashed #e2e8f0', fontSize: '14px' }}>{assignment.targetSchoolName}</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '8px 0', color: '#64748b', borderBottom: '1px dashed #e2e8f0' }}>Academic Year</td>
                                <td style={{ padding: '8px 0', color: '#334155', fontWeight: 600, borderBottom: '1px dashed #e2e8f0' }}>{assignment.academicYear}</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '8px 0', color: '#64748b', borderBottom: '1px dashed #e2e8f0' }}>Submitted At</td>
                                <td style={{ padding: '8px 0', color: '#16a34a', fontWeight: 700, borderBottom: '1px dashed #e2e8f0' }}>{submissionDate}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Section 2: Attendance Metrics */}
            <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden', marginBottom: '24px' }}>
                <div style={{ backgroundColor: '#f8fafc', padding: '12px 20px', borderBottom: '1px solid #e2e8f0', fontWeight: 700, color: '#1e293b', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Attendance Metrics
                </div>
                <div style={{ padding: '16px 20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>
                        <span style={{ fontSize: '13px', fontWeight: 600, color: '#475569' }}>Total Attendance</span>
                        <span style={{ fontSize: '18px', fontWeight: 800, color: '#312e81' }}>{assignment.totalAttendance ?? 'N/A'}</span>
                    </div>
                    <div>
                        <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.5px', marginBottom: '6px' }}>Absentees</div>
                        <div style={{ fontSize: '13px', color: '#1e293b', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '10px 14px', minHeight: '36px', whiteSpace: 'pre-line', fontStyle: assignment.absentees ? 'normal' : 'italic' }}>
                            {assignment.absentees || 'None reported'}
                        </div>
                    </div>
                </div>
            </div>

            {/* Section 3: Remarks */}
            <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden', marginBottom: '32px' }}>
                <div style={{ backgroundColor: '#f8fafc', padding: '12px 20px', borderBottom: '1px solid #e2e8f0', fontWeight: 700, color: '#1e293b', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Observer Remarks
                </div>
                <div style={{ padding: '20px', backgroundColor: '#faf5ff' }}>
                    <div style={{ fontSize: '13px', color: '#4c1d95', lineHeight: '1.6', whiteSpace: 'pre-line', fontStyle: assignment.remarks ? 'normal' : 'italic' }}>
                        {assignment.remarks ? `"${assignment.remarks}"` : 'No remarks submitted.'}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div style={{ marginTop: '50px', borderTop: '1px solid #e2e8f0', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <div style={{ fontSize: '10px', color: '#94a3b8' }}>
                        System generated observer report • Eparchy of Kanjirapally
                    </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: '#0f172a' }}>Director</div>
                    <div style={{ fontSize: '10px', color: '#64748b' }}>Centre for Catechisis</div>
                </div>
            </div>
        </div>
    );
};
