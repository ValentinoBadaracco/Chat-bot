-- CreateTable
CREATE TABLE "ReadingListItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "bookId" TEXT NOT NULL,
    "bookTitle" TEXT NOT NULL,
    "bookAuthors" TEXT NOT NULL,
    "bookThumbnail" TEXT,
    "priority" TEXT,
    "notes" TEXT,
    "addedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "BookRead" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "bookId" TEXT NOT NULL,
    "bookTitle" TEXT NOT NULL,
    "bookAuthors" TEXT NOT NULL,
    "bookThumbnail" TEXT,
    "rating" INTEGER,
    "review" TEXT,
    "dateFinished" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE INDEX "ReadingListItem_userId_idx" ON "ReadingListItem"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "ReadingListItem_userId_bookId_key" ON "ReadingListItem"("userId", "bookId");

-- CreateIndex
CREATE INDEX "BookRead_userId_idx" ON "BookRead"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "BookRead_userId_bookId_key" ON "BookRead"("userId", "bookId");
