from pathlib import Path
from datetime import datetime
from typing import Optional
from html import escape
from uuid import uuid4
from hmac import compare_digest
from urllib.parse import quote
import json
import os
import urllib.request
import urllib.error

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


# ==========================================
# GRUNDEINSTELLUNGEN
# ==========================================

BASE_DIR = Path(__file__).resolve().parent

load_dotenv(BASE_DIR / ".env")

app = FastAPI(
    title="Morocco Al Hamada Tour API",
    version="1.0.0",
    description="Backend für die Website Morocco Al Hamada Tour"
)


# ==========================================
# CORS - VERBINDUNG ZUR WEBSITE
# ==========================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://goldendesertg.github.io",
        "https://golden-desert-tours.github.io",
        "https://maroccoalhamadatour.github.io",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)


# ==========================================
# DATEISPEICHERUNG
# ==========================================

DATA_FOLDER = BASE_DIR / "data"
ANFRAGEN_DATEI = DATA_FOLDER / "anfragen.jsonl"

DATA_FOLDER.mkdir(parents=True, exist_ok=True)


# ==========================================
# BREVO EINSTELLUNGEN
# ==========================================

BREVO_API_KEY = os.getenv("BREVO_API_KEY", "").strip()

BREVO_SENDER_EMAIL = os.getenv(
    "BREVO_SENDER_EMAIL",
    "mani8klein1@gmail.com"
).strip()

BREVO_SENDER_NAME = os.getenv(
    "BREVO_SENDER_NAME",
    "Morocco Al Hamada Tour"
).strip()

NOTIFICATION_EMAIL = os.getenv(
    "NOTIFICATION_EMAIL",
    "mani8klein1@gmail.com"
).strip()


# ==========================================
# DATENMODELL KONTAKTFORMULAR
# ==========================================

class KontaktAnfrage(BaseModel):

    name: str = Field(min_length=1, max_length=100)

    email: str = Field(min_length=3, max_length=254)

    interest: str = Field(min_length=1, max_length=120)

    date: Optional[str] = None

    message: str = Field(min_length=1, max_length=5000)

    language: str = Field(default="de", min_length=2, max_length=2)


# ==========================================
# BREVO E-MAIL VERSAND
# ==========================================

def sende_brevo_email(anfrage: KontaktAnfrage):

    if not BREVO_API_KEY:
        raise RuntimeError(
            "Der Brevo-API-Schlüssel wurde nicht eingerichtet."
        )

    sprache = (anfrage.language or "de").lower().strip()
    if sprache not in {"de", "en", "fr", "es", "ar"}:
        sprache = "de"
    tabelle = {
      "de": ["Neue Kontaktanfrage - Morocco Al Hamada Tour","KUNDENSERVICE · NEUE ANFRAGE","Eine neue Anfrage ist eingegangen","Ein Besucher deiner Website hat das Kontaktformular ausgefüllt. Hier findest du alle Angaben auf einen Blick.","KONTAKTDATEN","NAME","E-MAIL-ADRESSE","REISEWUNSCH","INTERESSE","WUNSCHTERMIN","Kein Termin angegeben","NACHRICHT DES KUNDEN","Auf Kundenanfrage antworten","Beim Antworten wird die E-Mail-Adresse des Kunden automatisch übernommen.","Diese Nachricht wurde automatisch über das Kontaktformular der Website versendet.","Neue Kontaktanfrage","Kunde","Gewünschte Tour","Wunschtermin","Nachricht","Individuelle Reiseanfrage"],
      "en": ["New enquiry - Morocco Al Hamada Tour","CUSTOMER SERVICE · NEW ENQUIRY","A new enquiry has arrived","A visitor has submitted the website contact form. Here are all the details at a glance.","CONTACT DETAILS","NAME","EMAIL ADDRESS","TRAVEL REQUEST","INTEREST","PREFERRED DATE","No date specified","CUSTOMER MESSAGE","Reply to customer enquiry","The customer's email address will be added automatically when you reply.","This message was automatically sent through the website contact form.","New customer enquiry","Customer","Requested tour","Preferred date","Message","Individual travel enquiry"],
      "fr": ["Nouvelle demande - Morocco Al Hamada Tour","SERVICE CLIENT · NOUVELLE DEMANDE","Vous avez reçu une nouvelle demande","Un visiteur a rempli le formulaire de contact du site. Voici tous les détails.","COORDONNÉES","NOM","ADRESSE E-MAIL","VOYAGE SOUHAITÉ","INTÉRÊT","DATE SOUHAITÉE","Aucune date indiquée","MESSAGE DU CLIENT","Répondre au client","L’adresse e-mail du client sera ajoutée automatiquement.","Ce message a été envoyé automatiquement via le formulaire de contact du site.","Nouvelle demande client","Client","Circuit souhaité","Date souhaitée","Message","Demande de voyage personnalisée"],
      "es": ["Nueva consulta - Morocco Al Hamada Tour","ATENCIÓN AL CLIENTE · NUEVA CONSULTA","Has recibido una nueva consulta","Un visitante ha enviado el formulario de contacto de la web. Aquí tienes todos los datos.","DATOS DE CONTACTO","NOMBRE","CORREO ELECTRÓNICO","SOLICITUD DE VIAJE","INTERÉS","FECHA DESEADA","No se ha indicado ninguna fecha","MENSAJE DEL CLIENTE","Responder al cliente","La dirección de correo del cliente se añadirá automáticamente al responder.","Este mensaje se ha enviado automáticamente mediante el formulario de contacto de la web.","Nueva consulta de cliente","Cliente","Viaje solicitado","Fecha deseada","Mensaje","Solicitud de viaje personalizada"],
      "ar": ["استفسار جديد - Morocco Al Hamada Tour","خدمة العملاء · استفسار جديد","تم استلام استفسار جديد","قام أحد زوار الموقع بإرسال نموذج التواصل. تجد أدناه جميع التفاصيل.","بيانات التواصل","الاسم","البريد الإلكتروني","تفاصيل الرحلة","الاهتمام","التاريخ المفضل","لم يتم تحديد تاريخ","رسالة العميل","الرد على استفسار العميل","سيتم إدراج بريد العميل تلقائياً عند الرد.","تم إرسال هذه الرسالة تلقائياً عبر نموذج التواصل في الموقع.","استفسار جديد من عميل","العميل","الرحلة المطلوبة","التاريخ المفضل","الرسالة","طلب رحلة مخصص"]
    }[sprache]
    richtung = "rtl" if sprache == "ar" else "ltr"
    name = escape(anfrage.name)
    email = escape(anfrage.email)
    interest_roh = tabelle[20] if anfrage.interest.strip() == "Individuelle Reiseanfrage" else anfrage.interest.strip()
    interest = escape(interest_roh)
    date_roh = anfrage.date or tabelle[10]
    date = escape(date_roh)
    message = escape(anfrage.message).replace("\\n", "<br>")
    antwort_betreff = quote(tabelle[0], safe="")
    antwort_link = f"mailto:{email}?subject={antwort_betreff}"
    html_inhalt = f"""
    <!DOCTYPE html>
    <html lang="{sprache}" dir="{richtung}">
    <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="color-scheme" content="light"><title>{tabelle[2]}</title></head>
    <body style="margin:0;padding:0;background-color:#f3f5f2;font-family:Arial,Helvetica,sans-serif;color:#26332d;direction:{richtung};">
      <div style="display:none;font-size:1px;color:#f3f5f2;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">{tabelle[3]}</div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f3f5f2;padding:28px 12px;"><tr><td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background-color:#ffffff;border:1px solid #e4e9e3;border-radius:12px;overflow:hidden;">
          <tr><td style="background-color:#174b3b;padding:26px 30px 22px;border-bottom:4px solid #d7b86b;"><div style="font-size:21px;line-height:1.3;font-weight:bold;letter-spacing:1px;color:#ffffff;">MOROCCO AL HAMADA TOUR</div><div style="padding-top:7px;font-size:11px;letter-spacing:2px;color:#e8d9ad;">{tabelle[1]}</div></td></tr>
          <tr><td style="padding:30px 30px 18px;text-align:{'right' if sprache == 'ar' else 'left'};"><div style="font-size:23px;line-height:1.3;font-weight:bold;color:#174b3b;">{tabelle[2]}</div><p style="margin:10px 0 0;font-size:14px;line-height:1.7;color:#647168;">{tabelle[3]}</p></td></tr>
          <tr><td style="padding:8px 30px 4px;"><div style="font-size:12px;font-weight:bold;letter-spacing:1.2px;color:#8b7650;padding-bottom:10px;border-bottom:1px solid #e8ece7;">{tabelle[4]}</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="padding:13px 0 5px;font-size:12px;color:#7a857d;">{tabelle[5]}</td></tr><tr><td style="padding:0 0 12px;font-size:16px;font-weight:bold;color:#26332d;">{name}</td></tr><tr><td style="padding:10px 0 5px;border-top:1px solid #edf0ec;font-size:12px;color:#7a857d;">{tabelle[6]}</td></tr><tr><td style="padding:0 0 12px;font-size:15px;color:#174b3b;"><a href="mailto:{email}" style="color:#174b3b;text-decoration:underline;">{email}</a></td></tr></table></td></tr>
          <tr><td style="padding:14px 30px 8px;"><div style="font-size:12px;font-weight:bold;letter-spacing:1.2px;color:#8b7650;padding-bottom:10px;border-bottom:1px solid #e8ece7;">{tabelle[7]}</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:12px;background-color:#f6f7f3;border:1px solid #e8ece7;border-radius:8px;"><tr><td style="padding:14px 16px;font-size:12px;color:#778178;">{tabelle[8]}</td><td align="right" style="padding:14px 16px;font-size:14px;font-weight:bold;color:#174b3b;">{interest}</td></tr><tr><td colspan="2" style="padding:0 16px;"><div style="height:1px;background-color:#e3e9e1;"></div></td></tr><tr><td style="padding:14px 16px;font-size:12px;color:#778178;">{tabelle[9]}</td><td align="right" style="padding:14px 16px;font-size:14px;font-weight:bold;color:#26332d;">{date}</td></tr></table></td></tr>
          <tr><td style="padding:20px 30px 8px;"><div style="font-size:12px;font-weight:bold;letter-spacing:1.2px;color:#8b7650;padding-bottom:10px;border-bottom:1px solid #e8ece7;">{tabelle[11]}</div><div style="margin-top:12px;padding:17px;background-color:#fbfaf6;border-left:3px solid #d7b86b;border-radius:4px;font-size:14px;line-height:1.8;color:#354239;">{message}</div></td></tr>
          <tr><td align="center" style="padding:26px 30px 30px;"><a href="{antwort_link}" style="display:inline-block;padding:14px 25px;background-color:#174b3b;border:1px solid #174b3b;border-radius:6px;color:#ffffff;text-decoration:none;font-size:14px;font-weight:bold;">{tabelle[12]}</a><div style="padding-top:12px;font-size:11px;line-height:1.6;color:#7b867d;">{tabelle[13]}</div></td></tr>
          <tr><td style="padding:19px 30px;background-color:#f6f7f3;border-top:1px solid #e6ebe4;text-align:center;"><div style="font-size:12px;font-weight:bold;color:#174b3b;">MOROCCO AL HAMADA TOUR</div><div style="padding-top:6px;font-size:11px;line-height:1.6;color:#7b867d;">{tabelle[14]}</div></td></tr>
        </table>
      </td></tr></table>
    </body></html>
    """
    text_inhalt = f"""
{tabelle[15]} - Morocco Al Hamada Tour

{tabelle[16]}: {anfrage.name}
{tabelle[6]}: {anfrage.email}
{tabelle[17]}: {interest}
{tabelle[18]}: {date_roh}

{tabelle[19]}:
{anfrage.message}
"""

    text_inhalt = f"""
Neue Kontaktanfrage - Morocco Al Hamada Tour

Name: {anfrage.name}
E-Mail: {anfrage.email}
Gewünschte Tour: {interest_anzeige}
Wunschtermin: {anfrage.date or "Kein Termin angegeben"}

Nachricht:
{anfrage.message}
"""

    daten = {
        "sender": {
            "name": BREVO_SENDER_NAME,
            "email": BREVO_SENDER_EMAIL
        },
        "to": [
            {
                "email": NOTIFICATION_EMAIL,
                "name": "Morocco Al Hamada Tour"
            }
        ],
        "replyTo": {
            "email": anfrage.email,
            "name": anfrage.name
        },
        "subject": tabelle[0],
        "htmlContent": html_inhalt,
        "textContent": text_inhalt
    }

    payload = json.dumps(daten).encode("utf-8")

    request = urllib.request.Request(
        "https://api.brevo.com/v3/smtp/email",
        data=payload,
        headers={
            "accept": "application/json",
            "api-key": BREVO_API_KEY,
            "content-type": "application/json"
        },
        method="POST"
    )

    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            return json.loads(response.read().decode("utf-8"))

    except urllib.error.HTTPError as error:
        fehlertext = error.read().decode("utf-8", errors="replace")
        raise RuntimeError(
            f"Brevo-Fehler {error.code}: {fehlertext}"
        )

    except urllib.error.URLError as error:
        raise RuntimeError(
            f"Verbindung zu Brevo fehlgeschlagen: {error.reason}"
        )


# ==========================================
# STARTSEITE
# ==========================================

@app.get("/")
def startseite():

    return {
        "projekt": "Morocco Al Hamada Tour",
        "status": "online",
        "version": "1.0.0"
    }


# ==========================================
# API STATUS
# ==========================================

@app.get("/api/status")
def api_status():

    return {
        "status": "online",
        "projekt": "Morocco Al Hamada Tour",
        "brevo_konfiguriert": bool(BREVO_API_KEY)
    }


# ==========================================
# TOUREN
# ==========================================

@app.get("/api/touren")
def touren():

    return [
        {
            "id": 1,
            "name": "Sahara 4x4 Tour",
            "beschreibung": "Entdecke die Sahara mit einem Geländewagen."
        },
        {
            "id": 2,
            "name": "Kamelritt",
            "beschreibung": "Erlebe die Wüste auf traditionelle Weise."
        },
        {
            "id": 3,
            "name": "Übernachtung im Wüstencamp",
            "beschreibung": "Verbringe eine unvergessliche Nacht in der Wüste."
        },
        {
            "id": 4,
            "name": "Flughafentransfer",
            "beschreibung": "Bequemer Transfer vom und zum Flughafen."
        }
    ]


# ==========================================
# KONTAKTANFRAGE
# ==========================================

@app.post("/api/kontakt")
def kontakt_senden(anfrage: KontaktAnfrage):

    name = anfrage.name.strip()
    email = anfrage.email.strip()
    interest = anfrage.interest.strip()
    message = anfrage.message.strip()

    if not name or not email or not interest or not message:
        raise HTTPException(
            status_code=400,
            detail="Bitte fülle alle Pflichtfelder aus."
        )

    if "@" not in email or "." not in email.split("@")[-1]:
        raise HTTPException(
            status_code=400,
            detail="Bitte gib eine gültige E-Mail-Adresse ein."
        )

    gespeicherte_anfrage = {
        "eingegangen_am": datetime.now().astimezone().isoformat(),
        "name": name,
        "email": email,
        "interest": interest,
        "date": anfrage.date,
        "message": message
    }

    # Anfrage dauerhaft speichern

    try:
        with ANFRAGEN_DATEI.open("a", encoding="utf-8") as datei:
            datei.write(
                json.dumps(
                    gespeicherte_anfrage,
                    ensure_ascii=False
                ) + "\n"
            )

    except OSError as error:
        raise HTTPException(
            status_code=500,
            detail=f"Anfrage konnte nicht gespeichert werden: {error}"
        )

    # E-Mail über Brevo versenden

    try:
        sende_brevo_email(anfrage)

        return {
            "success": True,
            "email_sent": True,
            "message": "Anfrage gespeichert und E-Mail erfolgreich versendet."
        }

    except Exception as error:

        print(f"FEHLER BEIM E-MAIL-VERSAND: {error}")

        return {
            "success": True,
            "email_sent": False,
            "message": "Anfrage wurde gespeichert, aber die E-Mail konnte nicht versendet werden."
        }

# ==========================================
# BEWERTUNGSSYSTEM
# ==========================================

BEWERTUNGEN_DATEI = DATA_FOLDER / "bewertungen.jsonl"
REVIEW_ADMIN_TOKEN = os.getenv("REVIEW_ADMIN_TOKEN", "").strip()
REVIEW_LANGUAGES = {"de", "en", "fr", "es", "ar"}


class NeueBewertung(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    rating: int = Field(ge=1, le=5)
    comment: str = Field(min_length=8, max_length=1200)
    language: str = Field(default="de", min_length=2, max_length=2)


def _bewertungen_laden():
    if not BEWERTUNGEN_DATEI.exists():
        return []
    eintraege = []
    try:
        with BEWERTUNGEN_DATEI.open("r", encoding="utf-8") as datei:
            for zeile in datei:
                if zeile.strip():
                    try:
                        eintraege.append(json.loads(zeile))
                    except json.JSONDecodeError:
                        continue
    except OSError:
        return []
    return eintraege


def _bewertungen_speichern(eintraege):
    temp_datei = BEWERTUNGEN_DATEI.with_suffix(".jsonl.tmp")
    with temp_datei.open("w", encoding="utf-8") as datei:
        for eintrag in eintraege:
            datei.write(json.dumps(eintrag, ensure_ascii=False) + "\n")
    temp_datei.replace(BEWERTUNGEN_DATEI)


def _admin_pruefen(authorization: Optional[str]):
    if not REVIEW_ADMIN_TOKEN:
        raise HTTPException(
            status_code=503,
            detail="Die Admin-Funktion ist noch nicht konfiguriert."
        )
    token = ""
    if authorization and authorization.lower().startswith("bearer "):
        token = authorization[7:].strip()
    if not token or not compare_digest(token, REVIEW_ADMIN_TOKEN):
        raise HTTPException(status_code=401, detail="Nicht autorisiert.")


def _uebersetze(text: str, von: str, nach: str):
    if von == nach:
        return text
    # MyMemory bietet eine kostenlose Übersetzung; bei Nichterreichbarkeit
    # bleibt die Originalfassung erhalten.
    url = (
        "https://api.mymemory.translated.net/get?q="
        + quote(text, safe="")
        + "&langpair="
        + quote(von + "|" + nach, safe="|")
    )
    request = urllib.request.Request(
        url, headers={"User-Agent": "MoroccoAlHamadaTour/1.0"}
    )
    try:
        with urllib.request.urlopen(request, timeout=12) as response:
            daten = json.loads(response.read().decode("utf-8"))
        uebersetzung = daten.get("responseData", {}).get("translatedText", "")
        if daten.get("responseStatus") == 200 and uebersetzung:
            return uebersetzung
    except Exception as error:
        print(f"Übersetzung {von}->{nach} fehlgeschlagen: {error}")
    return text


def _bewertung_uebersetzungen(text: str, sprache: str):
    ergebnis = {sprache: text}
    for ziel in REVIEW_LANGUAGES:
        if ziel != sprache:
            ergebnis[ziel] = _uebersetze(text, sprache, ziel)
    return ergebnis


def _bewertungs_email(bewertung):
    if not BREVO_API_KEY:
        return
    name = escape(bewertung["name"])
    kommentar = escape(bewertung["comment"]).replace("\n", "<br>")
    sprache = escape(bewertung["language"])
    html_inhalt = f"""
    <html><body style="font-family:Arial,sans-serif;color:#333">
      <h2>Neue Bewertung – Morocco Al Hamada Tour</h2>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Sterne:</strong> {"★" * bewertung["rating"]} ({bewertung["rating"]}/5)</p>
      <p><strong>Sprache:</strong> {sprache}</p>
      <p><strong>Bewertung:</strong><br>{kommentar}</p>
      <p>Die Bewertung wartet auf deine Freigabe im Admin-Bereich.</p>
    </body></html>
    """
    daten = {
        "sender": {"name": BREVO_SENDER_NAME, "email": BREVO_SENDER_EMAIL},
        "to": [{"email": NOTIFICATION_EMAIL, "name": "Morocco Al Hamada Tour"}],
        "subject": "Neue Kundenbewertung – Freigabe erforderlich",
        "htmlContent": html_inhalt,
        "textContent": (
            f"Neue Bewertung von {bewertung['name']}\n"
            f"Sterne: {bewertung['rating']}/5\n"
            f"Sprache: {bewertung['language']}\n\n{bewertung['comment']}"
        )
    }
    request = urllib.request.Request(
        "https://api.brevo.com/v3/smtp/email",
        data=json.dumps(daten).encode("utf-8"),
        headers={
            "accept": "application/json",
            "api-key": BREVO_API_KEY,
            "content-type": "application/json"
        },
        method="POST"
    )
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            response.read()
    except Exception as error:
        print(f"Bewertungs-E-Mail konnte nicht versendet werden: {error}")


@app.get("/api/bewertungen")
def oeffentliche_bewertungen(sprache: str = "de"):
    if sprache not in REVIEW_LANGUAGES:
        raise HTTPException(status_code=400, detail="Ungültige Sprache.")
    freigegeben = [
        eintrag for eintrag in _bewertungen_laden()
        if eintrag.get("status") == "approved"
    ]
    freigegeben.sort(key=lambda x: x.get("eingegangen_am", ""), reverse=True)
    ausgabe = []
    for eintrag in freigegeben:
        uebersetzungen = eintrag.get("translations", {})
        ausgabe.append({
            "id": eintrag["id"],
            "name": eintrag["name"],
            "rating": eintrag["rating"],
            "comment": uebersetzungen.get(sprache) or eintrag["comment"],
            "original_comment": eintrag["comment"],
            "original_language": eintrag["language"],
            "eingegangen_am": eintrag["eingegangen_am"]
        })
    return ausgabe


@app.post("/api/bewertungen")
def bewertung_einreichen(bewertung: NeueBewertung):
    name = bewertung.name.strip()
    kommentar = bewertung.comment.strip()
    sprache = bewertung.language.lower().strip()
    if not name or not kommentar:
        raise HTTPException(status_code=400, detail="Bitte fülle alle Felder aus.")
    if sprache not in REVIEW_LANGUAGES:
        raise HTTPException(status_code=400, detail="Ungültige Sprache.")
    if len(kommentar) < 8:
        raise HTTPException(status_code=400, detail="Bitte schreibe mindestens 8 Zeichen.")
    eintrag = {
        "id": str(uuid4()),
        "eingegangen_am": datetime.now().astimezone().isoformat(),
        "name": name,
        "rating": bewertung.rating,
        "comment": kommentar,
        "language": sprache,
        "translations": {},
        "status": "pending"
    }
    try:
        with BEWERTUNGEN_DATEI.open("a", encoding="utf-8") as datei:
            datei.write(json.dumps(eintrag, ensure_ascii=False) + "\n")
    except OSError as error:
        raise HTTPException(status_code=500, detail="Bewertung konnte nicht gespeichert werden.")
    _bewertungs_email(eintrag)
    return {
        "success": True,
        "message": "Vielen Dank! Deine Bewertung wird nach Prüfung veröffentlicht."
    }


@app.get("/api/admin/bewertungen")
def admin_bewertungen(authorization: Optional[str] = Header(default=None)):
    _admin_pruefen(authorization)
    eintraege = _bewertungen_laden()
    eintraege.sort(key=lambda x: x.get("eingegangen_am", ""), reverse=True)
    return eintraege


@app.delete("/api/admin/bewertungen/{bewertung_id}")
def admin_bewertung_loeschen(
    bewertung_id: str,
    authorization: Optional[str] = Header(default=None)
):
    _admin_pruefen(authorization)
    eintraege = _bewertungen_laden()
    neue_eintraege = [
        eintrag for eintrag in eintraege
        if eintrag.get("id") != bewertung_id
    ]
    if len(neue_eintraege) == len(eintraege):
        raise HTTPException(status_code=404, detail="Bewertung nicht gefunden.")
    try:
        _bewertungen_speichern(neue_eintraege)
    except OSError:
        raise HTTPException(status_code=500, detail="Bewertung konnte nicht gelöscht werden.")
    return {"success": True, "message": "Bewertung endgültig gelöscht."}


@app.post("/api/admin/bewertungen/{bewertung_id}/{aktion}")
def admin_bewertung_aktion(
    bewertung_id: str,
    aktion: str,
    authorization: Optional[str] = Header(default=None)
):
    _admin_pruefen(authorization)
    if aktion not in {"freigeben", "ablehnen"}:
        raise HTTPException(status_code=400, detail="Ungültige Aktion.")
    eintraege = _bewertungen_laden()
    gefunden = False
    for eintrag in eintraege:
        if eintrag.get("id") == bewertung_id:
            gefunden = True
            if aktion == "freigeben":
                sprache = eintrag.get("language", "de")
                eintrag["translations"] = _bewertung_uebersetzungen(
                    eintrag["comment"], sprache
                )
                eintrag["status"] = "approved"
            else:
                eintrag["status"] = "rejected"
            break
    if not gefunden:
        raise HTTPException(status_code=404, detail="Bewertung nicht gefunden.")
    try:
        _bewertungen_speichern(eintraege)
    except OSError:
        raise HTTPException(status_code=500, detail="Änderung konnte nicht gespeichert werden.")
    return {"success": True, "status": "approved" if aktion == "freigeben" else "rejected"}
