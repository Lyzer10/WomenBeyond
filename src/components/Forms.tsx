"use client";

import { FEATURES } from "@/data/features";
import { AGE_GROUPS, whatsappLink } from "@/data/site-config";
import {
  Check,
  EmailForm,
  Field,
  isContact,
  text,
  type FormErrors,
} from "./EmailForm";
import { FormDialog } from "./FormDialog";
import { useLanguage } from "./LanguageProvider";
import { SocialIcon } from "./SocialLinks";

const orNotGiven = (value: string) => value || "Not given";
const yesNo = (data: FormData, name: string) => (data.has(name) ? "Yes" : "No");

/** Application form for the meditation programme only. */
export function MeditationForm() {
  const { content, language } = useLanguage();
  const { form } = content.sisterhood;
  const messages = form.validationErrors;

  const validate = (data: FormData) => {
    const errors: FormErrors = {};
    const contact = text(data, "contact");
    const byEmail = text(data, "method") === "email";
    if (!text(data, "name")) errors.name = messages.fullName;
    if (!text(data, "age")) errors.age = messages.ageGroup;
    if (!text(data, "region")) errors.region = messages.region;
    if (!contact) errors.contact = messages.contactValueRequired;
    else if (!isContact(contact) || contact.includes("@") !== byEmail) {
      errors.contact = byEmail
        ? messages.contactValueEmail
        : messages.contactValuePhone;
    }
    if (!data.has("eligible")) errors.eligible = messages.eligibilityConsent;
    if (!data.has("store")) errors.store = messages.storageConsent;
    return errors;
  };

  return (
    <FormDialog
      buttonLabel={FEATURES[language].meditationOpen}
      headingId="meditation-form-heading"
    >
        <EmailForm
          headingId="meditation-form-heading"
          heading={form.heading}
          intro={form.intro}
          privacy={form.privacyNote}
          submitLabel={form.submitLabel}
          successTitle={form.successTitle}
          successBody={form.successBody}
          subject="Meditation programme application"
          validate={validate}
          answers={(data) => ({
            "Full name": text(data, "name"),
            "Age group": text(data, "age"),
            Region: text(data, "region"),
            "Preferred contact":
              text(data, "method") === "email" ? "Email" : "Phone / WhatsApp",
            Contact: text(data, "contact"),
            "Aged 18 or above, will respect privacy": "Yes",
            "Agrees to be contacted about the programme": "Yes",
          })}
        >
          {(errors) => (
            <>
              <div className="form-grid">
                <Field id="med-name" name="name" label={form.fullNameLabel} error={errors.name} autoComplete="name" required />
                <Field
                  id="med-age"
                  name="age"
                  label={form.ageGroupLabel}
                  error={errors.age}
                  required
                  options={[
                    ["", form.ageGroupPlaceholder],
                    ...AGE_GROUPS.map((group): [string, string] => [group, group]),
                  ]}
                />
                <Field id="med-region" name="region" label={form.regionLabel} error={errors.region} autoComplete="address-level1" required />
                <Field
                  id="med-method"
                  name="method"
                  label={form.contactMethodLabel}
                  options={[
                    ["phone", form.contactMethodOptions[0]],
                    ["email", form.contactMethodOptions[1]],
                  ]}
                />
                <Field id="med-contact" name="contact" label={form.contactValueLabel} error={errors.contact} required />
              </div>
              <div className="consent-group">
                <Check id="med-eligible" name="eligible" label={form.eligibilityConsent} error={errors.eligible} required />
                <Check id="med-store" name="store" label={form.storageConsent} error={errors.store} required />
              </div>
            </>
          )}
        </EmailForm>
    </FormDialog>
  );
}

/** Small window for opinions, questions and general contact. */
export function OpinionForm() {
  const { language } = useLanguage();
  const labels = FEATURES[language];
  const { opinion } = labels;

  const validate = (data: FormData) => {
    const errors: FormErrors = {};
    const contact = text(data, "contact");
    if (contact && !isContact(contact)) errors.contact = labels.form.badContact;
    if (!text(data, "message")) errors.message = opinion.messageError;
    return errors;
  };

  return (
    <FormDialog
      buttonLabel={opinion.open}
      headingId="opinion-form-heading"
      narrow
    >
        <EmailForm
          headingId="opinion-form-heading"
          heading={opinion.heading}
          intro={opinion.intro}
          privacy={opinion.privacy}
          submitLabel={opinion.submit}
          successTitle={opinion.successTitle}
          successBody={opinion.successBody}
          subject="Opinion or message from the website"
          validate={validate}
          answers={(data) => ({
            About: text(data, "topic"),
            Name: orNotGiven(text(data, "name")),
            Contact: orNotGiven(text(data, "contact")),
            Message: text(data, "message"),
          })}
        >
          {(errors) => (
            <div className="form-grid is-two">
              <Field
                id="op-topic"
                name="topic"
                label={opinion.topicLabel}
                options={opinion.topics.map((topic, index): [string, string] => [
                  FEATURES.en.opinion.topics[index],
                  topic,
                ])}
              />
              <Field id="op-name" name="name" label={opinion.nameLabel} autoComplete="name" />
              <Field id="op-message" name="message" label={opinion.messageLabel} error={errors.message} rows={4} wide required />
              <Field id="op-contact" name="contact" label={opinion.contactLabel} error={errors.contact} wide />
            </div>
          )}
        </EmailForm>
    </FormDialog>
  );
}

/** Story or testimony form for Peace from Broken Pieces. */
export function StoryForm() {
  const { language } = useLanguage();
  const labels = FEATURES[language];
  const { story } = labels;

  const validate = (data: FormData) => {
    const errors: FormErrors = {};
    const contact = text(data, "contact");
    if (contact && !isContact(contact)) errors.contact = labels.form.badContact;
    if (!contact && data.has("record")) errors.contact = story.errors.contact;
    if (!text(data, "title")) errors.title = story.errors.title;
    if (!text(data, "story")) errors.story = story.errors.story;
    if (!data.has("adult")) errors.adult = story.errors.adult;
    return errors;
  };

  return (
    <FormDialog
      buttonLabel={story.open}
      buttonClass="btn btn-white membership-open"
      headingId="story-form-heading"
      narrow
    >
        <EmailForm
          headingId="story-form-heading"
          heading={story.heading}
          intro={story.intro}
          privacy={story.privacy}
          submitLabel={story.submit}
          successTitle={story.successTitle}
          successBody={story.successBody}
          subject="Story for Peace from Broken Pieces"
          validate={validate}
          answers={(data) => ({
            "MAY PUBLISH": yesNo(data, "publish"),
            "MAY CONTACT ABOUT RECORDING": yesNo(data, "record"),
            "KEEP ANONYMOUS":
              data.has("anonymous") || !text(data, "name") ? "Yes" : "No",
            Name: orNotGiven(text(data, "name")),
            Contact: orNotGiven(text(data, "contact")),
            "Story title": text(data, "title"),
            Story: text(data, "story"),
            "18 or older and own story": "Yes",
          })}
        >
          {(errors) => (
            <>
              <a
                className="speak-instead"
                href={whatsappLink(labels.whatsapp.storyGreeting)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <SocialIcon name="whatsapp" />
                <span>
                  <strong>{labels.whatsapp.storyTitle}</strong>
                  {labels.whatsapp.storyLink}
                </span>
              </a>
              <div className="form-grid is-two">
                <Field id="st-title" name="title" label={story.titleLabel} error={errors.title} wide required />
                <Field id="st-story" name="story" label={story.storyLabel} error={errors.story} rows={6} wide required />
                <Field id="st-name" name="name" label={story.nameLabel} autoComplete="name" />
                <Field id="st-contact" name="contact" label={story.contactLabel} error={errors.contact} />
              </div>
              <div className="story-checks">
                <Check id="st-anonymous" name="anonymous" label={story.anonymous} />
                <fieldset>
                  <legend>{story.permissionTitle}</legend>
                  <Check id="st-publish" name="publish" label={story.publish} />
                  <Check id="st-record" name="record" label={story.record} />
                </fieldset>
                <Check id="st-adult" name="adult" label={story.adult} error={errors.adult} required />
              </div>
              <p className="form-safety">{story.safety}</p>
            </>
          )}
        </EmailForm>
    </FormDialog>
  );
}
