/// <reference types="node" />

import { EventEmitter } from 'events';
import { Readable } from 'stream';
import { Socket } from 'net';
import { TlsOptions } from 'tls';

export type LoggerLevel = 'trace' | 'debug' | 'info' | 'warn' | 'error' | 'fatal';

export interface Logger {
    level?: LoggerLevel;
    trace(...params: unknown[]): void;
    debug(...params: unknown[]): void;
    info(...params: unknown[]): void;
    warn(...params: unknown[]): void;
    error(...params: unknown[]): void;
    fatal(...params: unknown[]): void;
}

export interface TransportPlugin {
    (mail: MailMessage, callback: (err?: Error | null) => void): void;
}

export interface AttachmentLike {
    /** filename to report */
    filename?: string | false | undefined;
    /** optional content id for using inline images */
    cid?: string | undefined;
    /** If set and content is string, then encodes the content to a Buffer using the specified encoding */
    encoding?: string | undefined;
    /** optional content type */
    contentType?: string | undefined;
    /** optional transfer encoding */
    contentTransferEncoding?: '7bit' | 'base64' | 'quoted-printable' | false | undefined;
    /** optional content disposition */
    contentDisposition?: 'attachment' | 'inline' | undefined;
    /** an optional value that overrides entire node content in the mime tree */
    raw?: string | Buffer | Readable | { content: string | Buffer | Readable } | undefined;
}

export interface Attachment extends AttachmentLike {
    /** String, Buffer or a Stream contents for the attachment */
    content?: string | Buffer | Readable | undefined;
    /** path to a file or an URL */
    path?: string | undefined;
    /** optional HTTP headers to pass on with the request */
    httpHeaders?: { [key: string]: string } | Array<{ key: string; value: string }> | undefined;
    /** optional content encoding */
    contentEncoding?: string | undefined;
    /** optional content location */
    href?: string | undefined;
}

export interface AmpAttachment extends AttachmentLike {
    href: string;
}

export interface IcalAttachment extends AttachmentLike {
    method?: string | undefined;
    filename?: string | false | undefined;
    content?: string | Buffer | Readable | undefined;
    path?: string | undefined;
    href?: string | undefined;
}

export interface Alternatives {
    contentType?: string | undefined;
    content: string | Buffer | Readable;
}

export interface Address {
    name: string;
    address: string;
}

export interface Envelope {
    from: string;
    to: string[];
}

export interface AttachmentEncoding {
    content: string | Buffer;
    encoding: string;
}

export interface ListHeaders {
    [key: string]: string | string[] | { prepared: boolean; value: string };
}

export interface Headers {
    [key: string]: string | string[] | { prepared: boolean; value: string };
}

export interface ListHeader {
    [key: string]: string | string[];
}

export interface TextEncoding {
    [key: string]: string | string[];
}

export interface MailOptions {
    /** The e-mail address of the sender. */
    from?: string | Address | undefined;
    /** An e-mail address that will appear on the Sender: field */
    sender?: string | Address | undefined;
    /** Comma separated list or an array of recipients e-mail addresses. */
    to?: string | Address | Array<string | Address> | undefined;
    /** Comma separated list or an array of recipients e-mail addresses. */
    cc?: string | Address | Array<string | Address> | undefined;
    /** Comma separated list or an array of recipients e-mail addresses. */
    bcc?: string | Address | Array<string | Address> | undefined;
    /** Comma separated list or an array of e-mail addresses. */
    replyTo?: string | Address | Array<string | Address> | undefined;
    /** The subject of the e-mail */
    subject?: string | undefined;
    /** The plaintext version of the message */
    text?: string | Buffer | Readable | AttachmentLike | undefined;
    /** The HTML version of the message */
    html?: string | Buffer | Readable | AttachmentLike | undefined;
    /** AMP4EMAIL specific HTML version */
    amp?: string | Buffer | Readable | AmpAttachment | undefined;
    /** iCalendar event */
    icalEvent?: string | Buffer | Readable | IcalAttachment | undefined;
    /** An array of attachment objects */
    attachments?: Attachment[] | undefined;
    /** An array of alternative text contents */
    alternatives?: Alternatives[] | undefined;
    /** optional Message-Id value */
    messageId?: string | undefined;
    /** optional Date value */
    date?: Date | string | undefined;
    /** optional transfer encoding */
    encoding?: string | undefined;
    /** if set to true then converts data: images in the HTML content */
    attachDataUrls?: boolean | undefined;
    /** optional DKIM signature */
    dkim?: DKIM.Options | undefined;
    /** method to normalize header keys */
    normalizeHeaderKey?(key: string): string;
    /** optional priority */
    priority?: 'high' | 'normal' | 'low' | undefined;
    /** optional List-* headers */
    list?: ListHeader | undefined;
    /** optional custom headers */
    headers?: Headers | undefined;
    /** optional envelope */
    envelope?: Envelope | MimeNode.Envelope | undefined;
    /** optional Message-ID header */
    inReplyTo?: string | undefined;
    /** optional References header */
    references?: string | string[] | undefined;
    /** optional X-Mailer header */
    xMailer?: string | false | undefined;
    /** if set to false then removes X-Mailer header */
    disableFileAccess?: boolean | undefined;
    disableUrlAccess?: boolean | undefined;
    /** optional watchHtml */
    watchHtml?: string | Buffer | Readable | AttachmentLike | undefined;
}

export interface SentMessageInfo {
    /** an envelope object {from: 'address', to: ['address']} */
    envelope: MimeNode.Envelope;
    /** the Message-ID header value */
    messageId: string;
    /** SMTP response from the server */
    response: string;
    /** if accepted is an array, then the message was sent successfully */
    accepted?: string[] | undefined;
    /** if rejected is an array, then the message was not sent */
    rejected?: string[] | undefined;
    /** if pending is an array, then the message is still pending */
    pending?: string[] | undefined;
}

export interface TestAccount {
    user: string;
    pass: string;
    smtp: { host: string; port: number; secure: boolean };
    imap: { host: string; port: number; secure: boolean };
    pop3: { host: string; port: number; secure: boolean };
    web: string;
}

export interface Transport<T = SentMessageInfo, O = TransportOptions> extends EventEmitter {
    mailer?: Transporter<T, O> | undefined;
    name: string;
    version: string;
    send(mail: MailMessage, callback: (err: Error | null, info: T) => void): void;
    verify?(callback: (err: Error | null, success: true) => void): void;
    verify?(): Promise<true>;
    close?(): void;
    isIdle?(): boolean;
}

export interface TransportOptions {
    component?: string | undefined;
    logger?: boolean | Logger | undefined;
    debug?: boolean | undefined;
}

export interface MimeNodeInstance {
    messageId(): string;
}

export interface JSONTransportOptions extends TransportOptions {
    jsonTransport: true;
    skipEncoding?: boolean | undefined;
}

export interface SendmailTransportOptions extends TransportOptions {
    sendmail: true;
    path?: string | undefined;
    newline?: string | undefined;
    args?: string[] | null | undefined;
}

export interface StreamTransportOptions extends TransportOptions {
    streamTransport: true;
    buffer?: boolean | undefined;
    newline?: string | undefined;
}

export interface SESTransport {
    send(
        mail: MailMessage,
        callback: (err: Error | null, info: SentMessageInfo) => void
    ): void;
}

export interface SESTransportOptions extends TransportOptions {
    SES: {
        sesClient: {
            config: { region: () => Promise<string> };
            send: (command: unknown) => { promise: () => Promise<unknown> };
        };
        SendEmailCommand: new (input: unknown) => unknown;
    };
    sendingRate?: number | undefined;
    maxConnections?: number | undefined;
}

export type SmtpConnectionAuthenticationType = 'LOGIN' | 'PLAIN' | 'CRAM-MD5' | 'XOAUTH2' | 'CUSTOM';

export interface AuthenticationTypeLogin {
    type?: 'LOGIN' | undefined;
    user: string;
    pass: string;
    method?: string | undefined;
}

export interface AuthenticationTypeOAuth2 {
    type: 'OAUTH2';
    user: string;
    clientId?: string | undefined;
    clientSecret?: string | undefined;
    refreshToken?: string | undefined;
    accessToken?: string | undefined;
    expires?: number | undefined;
    accessUrl?: string | undefined;
    serviceClient?: string | undefined;
    privateKey?: string | { key: string; passphrase: string } | undefined;
    timeout?: number | undefined;
    customHeaders?: { [key: string]: string } | undefined;
    customParams?: { [key: string]: string } | undefined;
}

export interface AuthenticationTypeCustom {
    type: 'CUSTOM';
    user: string;
    method: string;
}

export type AuthenticationType =
    | AuthenticationTypeLogin
    | AuthenticationTypeOAuth2
    | AuthenticationTypeCustom
    | OAuth2;

export interface CustomAuthenticationResponse {
    user: string;
    credentials: { user: string; pass?: string; options?: unknown };
    data?: { [key: string]: string | undefined };
}

export interface CustomAuthentication {
  (
    ctx: { method: string },
    callback: (err: Error | null, data?: CustomAuthenticationResponse) => void
  ): void;
}

export interface OAuth2 {
    type?: 'OAUTH2' | undefined;
    user?: string | undefined;
    clientId?: string | undefined;
    clientSecret?: string | undefined;
    refreshToken?: string | undefined;
    accessToken?: string | undefined;
    expires?: number | undefined;
    accessUrl?: string | undefined;
    serviceClient?: string | undefined;
    privateKey?: string | { key: string; passphrase: string } | undefined;
    timeout?: number | undefined;
    customHeaders?: { [key: string]: string } | undefined;
    customParams?: { [key: string]: string } | undefined;
}

export interface SmtpOptions extends TransportOptions, TlsOptions {
    /** hostname or IP address */
    host?: string | undefined;
    /** port to connect to */
    port?: number | undefined;
    /** if true the connection will use TLS */
    secure?: boolean | undefined;
    /** if true, uses STARTTLS */
    requireTLS?: boolean | undefined;
    /** if true, ignores STARTTLS */
    ignoreTLS?: boolean | undefined;
    /** optional hostname of the client */
    name?: string | undefined;
    /** the local interface to bind to */
    localAddress?: string | undefined;
    /** how many milliseconds to wait for the connection */
    connectionTimeout?: number | undefined;
    /** how many milliseconds to wait for greeting */
    greetingTimeout?: number | undefined;
    /** how many milliseconds to wait for the socket */
    socketTimeout?: number | undefined;
    /** if true, logs SMTP traffic */
    debug?: boolean | undefined;
    /** defines preferred authentication method */
    authMethod?: string | undefined;
    /** authentication data */
    auth?: AuthenticationType | undefined;
    /** defines if authentication may be attempted */
    authRequired?: boolean | undefined;
    /** defines preferred TLS ciphers */
    tls?: TlsOptions | undefined;
    /** if true, uses LMTP */
    lmtp?: boolean | undefined;
    /** if true, disables file access */
    disableFileAccess?: boolean | undefined;
    /** if true, disables URL access */
    disableUrlAccess?: boolean | undefined;
    /** optional proxy URL */
    proxy?: string | undefined;
    /** optional custom socket */
    getSocket?(options: unknown, callback: (err: Error | null, socket: Socket) => void): void;
    /** optional custom auth handlers */
    customAuth?: { [method: string]: CustomAuthentication } | undefined;
    /** well-known service name */
    service?: string | undefined;
    /** connection URL */
    url?: string | undefined;
}

export interface SmtpPoolOptions extends SmtpOptions {
    /** if true, uses connection pooling */
    pool: true;
    /** how many messages to send through a single connection */
    maxMessages?: number | undefined;
    /** max concurrent connections */
    maxConnections?: number | undefined;
    /** rate limit in messages/second */
    rateDelta?: number | undefined;
    rateLimit?: number | undefined;
}

export type TransportType =
    | SmtpOptions
    | SmtpPoolOptions
    | SendmailTransportOptions
    | StreamTransportOptions
    | JSONTransportOptions
    | SESTransportOptions
    | Transport<SentMessageInfo, TransportOptions>
    | string;

export interface Transporter<T = SentMessageInfo, O = TransportOptions> extends EventEmitter {
    transporter: Transport<T, O>;
    options: O;
    dkim: DKIMOptions | false;
    logger: Logger;

    /** Sends an email */
    sendMail(mailOptions: MailOptions): Promise<T>;
    sendMail(mailOptions: MailOptions, callback: (err: Error | null, info: T) => void): void;

    /** Verifies SMTP connection */
    verify(): Promise<true>;
    verify(callback: (error: Error | null, success: true) => void): void;

    /** Closes all connections in the pool */
    close(): void;

    /** Returns true if there are no messages in the queue */
    isIdle(): boolean;

    /** Sets a meta value */
    set(key: 'oauth2_provision_cb', value: OAuth2.Options['provisionCallback']): Transporter<T, O>;
    set(key: string, value: unknown): Transporter<T, O>;

    /** Gets a meta value */
    get(key: string): unknown;

    /** Registers a plugin */
    use(step: 'compile' | 'stream', plugin: TransportPlugin): Transporter<T, O>;
}

export interface MailMessage {
    data: MailOptions;
    message: MimeNodeInstance;
    resolveAll(callback: (err?: Error | null) => void): void;
    normalize(callback: (err?: Error | null) => void): void;
}

export namespace DKIM {
    interface Options {
        domainName: string;
        keySelector: string;
        privateKey: string | { key: string; passphrase: string };
        headerFieldNames?: string | undefined;
        skipFields?: string | undefined;
        cacheDir?: string | false | undefined;
        cacheTreshold?: number | undefined;
    }
}

export type DKIMOptions = DKIM.Options;

export namespace MimeNode {
    interface Envelope {
        from: string;
        to: string[];
    }
}

export namespace OAuth2 {
    interface Options {
        user?: string | undefined;
        clientId?: string | undefined;
        clientSecret?: string | undefined;
        refreshToken?: string | undefined;
        accessToken?: string | undefined;
        expires?: number | undefined;
        accessUrl?: string | undefined;
        serviceClient?: string | undefined;
        privateKey?: string | { key: string; passphrase: string } | undefined;
        timeout?: number | undefined;
        customHeaders?: { [key: string]: string } | undefined;
        customParams?: { [key: string]: string } | undefined;
        provisionCallback?(
            user: string,
            renew: boolean,
            callback: (err: Error | null, accessToken?: string, expires?: number) => void
        ): void;
    }
}

export function createTransport<T = SentMessageInfo, O = TransportOptions>(
    transport: TransportType,
    defaults?: MailOptions
): Transporter<T, O>;

export function createTestAccount(apiUrl: string): Promise<TestAccount>;
export function createTestAccount(
    apiUrl: string,
    callback: (err: Error | null, account: TestAccount) => void
): void;
export function createTestAccount(callback: (err: Error | null, account: TestAccount) => void): void;
export function createTestAccount(): Promise<TestAccount>;

export function getTestMessageUrl(info: SentMessageInfo): string | false;

export as namespace emailer;

declare const emailer: {
    createTransport: typeof createTransport;
    createTestAccount: typeof createTestAccount;
    getTestMessageUrl: typeof getTestMessageUrl;
};

export default emailer;
