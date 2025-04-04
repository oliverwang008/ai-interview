'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { analytics, auth, logEvent } from '@/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { getResumeContent, getResumeName } from '@/lib/resumeData';
import Loading from '@/components/Loading';
import { fetchUserPremium } from '@/lib/userData';
import Link from 'next/link';



const resumeTest: React.FC = () => {
    const router = useRouter();
    const [resumeName, setResumeName] = useState('');
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(false);
    const [userPremium, setUserPremium] = useState(false);
    const [resumeError, setResumeError] = useState(false);
    const [enhancedResume, setEnhancedResume] = useState('');

    useEffect(() => {
        if (auth) {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        
        return () => unsubscribe();
        }
    }, []);

    useEffect(() => {
        if (!user) return;
        const fetchResume = async () => {
            try {
                setLoading(true);
                setResumeName(await getResumeName(user.uid));
            } catch (error) {
                console.error('Error fetching QAs:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchResume();
    }, [user]);

    useEffect(() => {
        const setPremium = async () => {
            if(user) {
                setUserPremium(await fetchUserPremium(user.uid));
            }
        }
        setPremium();
       }, [user]);
    

    useEffect(() => {
        if (resumeName == null) {
            router.push('/interview-information');
        }
    }, [resumeName]);

    if (loading || !user) {
        return <Loading message="Loading..." />;
    }

    const anotherResume = () => {
        if (analytics) {
            logEvent(analytics, 'another_resume');
          }
        if (userPremium) {
            router.push('/resume-information');
        } else {
            setResumeError(true);
        }
        
    }

    const showResume = async () => {
        if(user) {
            setEnhancedResume(await getResumeContent(user.uid));
        }
        
    }

    return (
        <div>
            <div dangerouslySetInnerHTML={{ __html: `html <!DOCTYPE html> <html lang="en"> <head> <meta charset="UTF-8"> <meta name="viewport" content="width=device-width, initial-scale=1.0"> <title>Oliver Wang - Resume</title> <style> body { font-family: Arial, sans-serif; line-height: 1.6; margin: 0; padding: 0; background-color: #f4f4f9; color: #333; } .container { width: 80%; margin: 0 auto; padding: 20px; background-color: #fff; } header { text-align: center; padding: 20px 0; border-bottom: 2px solid #333; } header h1 { margin: 0; font-size: 2.5em; } header p { margin: 5px 0; font-size: 1.2em; } section { margin: 20px 0; } section h2 { border-bottom: 2px solid #333; padding-bottom: 10px; font-size: 1.8em; } .contact-info { text-align: center; margin-top: 10px; } .contact-info p { margin: 5px 0; } .job-title { font-weight: bold; font-size: 1.2em; margin-top: 10px; } .company { font-style: italic; font-size: 1.1em; margin-bottom: 5px; } .dates { font-size: 0.9em; color: #555; } ul { list-style-type: square; padding-left: 20px; } </style> </head> <body> <div class="container"> <header> <h1>Oliver Wang</h1> <p>Australian Citizen</p> <div class="contact-info"> <p>Contact Number: +61 408 732 133</p> <p>Email: oliverwang008@gmail.com</p> </div> </header> <section> <h2>Skills & Qualifications</h2> <p><strong>Programming Languages:</strong> AvaloqScript, Java, JavaScript, SQL, Python, InfoBasic</p> <p><strong>Certifications:</strong> Agile Scrum Master (2020), Avaloq Certified Professional (2014)</p> </section> <section> <h2>Work Experience</h2> <div class="job"> <p class="job-title">Business Solution Consultant</p> <p class="company">RESOLVE SOFTWARE GROUP, Melbourne</p> <p class="dates">Nov 2023 – Present</p> <ul> <li>Leading business analyst for software implementation and system enhancement projects.</li> <li>Prepared documentation for business workflow and system solution design based on business requirements.</li> </ul> </div> <div class="job"> <p class="job-title">Principal Consultant in Financial Technology</p> <p class="company">SYNCORDIS CONSULTING, Melbourne, Sydney</p> <p class="dates">Jun 2019 – Sep 2023</p> <ul> <li>Led development team to design and implement Temenos system customizations according to business requirements.</li> <li>Conducted agile project activities, facilitated sprint meetings, reviews, and planning with project manager.</li> <li>Performed business requirement analysis and functional gap identification.</li> <li>Prepared solution design documents such as FSD and TSD.</li> <li>Conducted system testing and end-user training.</li> </ul> </div> <div class="job"> <p class="job-title">Senior Consultant for Avaloq Implementation Projects</p> <p class="company">SYNPULSE CONSULTING, Sydney, Singapore, Hong Kong</p> <p class="dates">Jun 2014 – May 2019</p> <ul> <li>Lead Avaloq functional developer for multiple wealth management system implementation projects.</li> <li>Lead system analyst in various Avaloq projects such as system migration, release upgrade, and financial products rollout.</li> <li>Prepared documentation on business requirements for Avaloq system enhancements.</li> <li>Conducted workshops with business users to define target business operations.</li> <li>Worked with project manager on project activity planning and progress tracking.</li> <li>Conducted end-user training and facilitated user acceptance testing.</li> </ul> </div> </section> <section> <h2>Education</h2> <div class="education"> <p><strong>Singapore Management University</strong></p> <p>Bachelor of Science in Information Systems Management with a second major in Advanced Business Technology</p> <p class="dates">Aug 2010 – May 2014</p> <ul> <li>GPA: 3.45 out of 4.0</li> <li>Recipient of Tanoto Foundation Scholarship</li> </ul> </div> </section> </div> </body> </html>` }} />
        </div>

    );
};

export default resumeTest;
